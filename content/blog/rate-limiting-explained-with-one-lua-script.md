---
title: "Rate Limiting Explained with One 43-Line Lua Script"
description: "How a token bucket rate limiter works, shown with the 43-line Redis Lua script at the centre of a rate limiter I built, with real output and a race condition you can reproduce."
date: "2026-12-27"
tags: ["redis", "backend", "systemdesign", "beginners"]
cover: "/images/blog/rate-limiting-explained.png"
coverAlt: "Rate limiting explained simply: a request is allowed if there is a token in the bucket, otherwise it gets a 429"
---

Every public API eventually meets a client that sends too many requests. Sometimes it is a bug in a retry loop. Sometimes it is a scraper. Sometimes it is someone guessing passwords.

A rate limiter is the part that looks at each request and answers one question: **allow or deny?**

This post explains the most common way to answer it, the token bucket, using the 43-line script that makes that decision in a rate limiter I built.

---

## The idea: a bucket of tokens

Picture a bucket that holds a fixed number of tokens.

- Every request takes one token out.
- Tokens are added back at a steady rate.
- If the bucket is empty, the request is denied.

![A token bucket: tokens refill at a steady rate, each request takes one, and a request is denied with a 429 when the bucket is empty](/images/blog/token-bucket.svg)

Two numbers describe the whole limit:

- **Bucket size** is how big a burst you accept. A bucket of 5 lets a client send 5 requests at once.
- **Refill rate** is the speed you accept over time. One token per second means one request per second in the long run.

That split is why the token bucket is popular. Real clients are bursty: a page loads and fires six API calls together. A bucket allows that burst and still caps the long-run rate.

---

## Why not just count requests per minute?

The first idea most people have is a counter: allow 100 requests per minute, and reset the counter when the minute ends. This is called a fixed window, and it has a hole.

A client can send 100 requests at 11:59:59 and 100 more at 12:00:00. Both minutes are within the limit, but your server just took 200 requests in two seconds.

| Approach | What it stores | Weak spot |
| --- | --- | --- |
| Fixed window | One counter per window | Double the limit at the window edge |
| Sliding window log | A timestamp for every request | Memory grows with traffic |
| Token bucket | Two numbers per client | Allows bursts up to the bucket size, by design |

The token bucket stores only two numbers per client: how many tokens are left, and when they were last refilled.

---

## The implementation: my rate limiter

The code in this post comes from [my rate-limiter repo](https://github.com/PrasanBora/rate-limiter). It is a rate limiting service built with NestJS, Redis and PostgreSQL.

Your API sends it one request, `POST /v1/limit/check`, with the route, the HTTP method, and the client's IP or user id. It answers `allow` or `deny`. The limits are rules you define per project, and each rule has three numbers: `max_tokens`, `refill_rate` and `refill_interval_ms`.

Everything around that is plumbing. The decision itself is made by [one Lua script](https://github.com/PrasanBora/rate-limiter/blob/54338db2ebb6ff31f17e13fc250508be75b69a1e/src/limit-check/lua/token-bucket.lua) that runs inside Redis. It has four parts.

### Part 1: read the bucket

```lua
local bucket = redis.call('HMGET', key, 't', 'ts')
local tokens = tonumber(bucket[1])
local last_refill = tonumber(bucket[2])

-- Initialize on first request
if tokens == nil or last_refill == nil then
    tokens = max_tokens
    last_refill = now
end
```

Each client has one Redis hash with two fields: `t` for tokens and `ts` for the time of the last refill. A client the limiter has never seen starts with a full bucket.

### Part 2: refill

```lua
local elapsed = now - last_refill
if elapsed > 0 and refill_interval > 0 then
    local intervals_passed = math.floor(elapsed / refill_interval)
    if intervals_passed > 0 then
        tokens = math.min(max_tokens, tokens + (intervals_passed * refill_rate))
        last_refill = last_refill + (intervals_passed * refill_interval)
    end
end
```

Nothing runs in the background to add tokens. The script works out how many are owed at the moment a request arrives. That is what makes the algorithm cheap: a client that sends nothing costs nothing.

Two details are easy to miss:

- **`math.min(max_tokens, ...)`** is the top of the bucket. A client that stays quiet for an hour does not save up an hour of tokens.
- **`last_refill` moves forward by whole intervals**, not to `now`. If 2.5 intervals have passed, the client gets 2 tokens and keeps the half interval as credit towards the next one.

### Part 3: allow or deny

```lua
if tokens >= 1 then
    tokens = tokens - 1
    -- save, then:
    return {1, math.floor(tokens), 0}
else
    -- save, then:
    local elapsed_in_current = now - last_refill
    local retry_after = refill_interval - elapsed_in_current
    if retry_after < 0 then retry_after = 0 end
    return {0, 0, math.ceil(retry_after)}
end
```

The script returns three numbers: allowed or not, tokens left, and how many milliseconds until the next token. The last one lets you tell the client exactly when to try again.

### Part 4: clean up

```lua
redis.call('HMSET', key, 't', tostring(tokens), 'ts', tostring(last_refill))
redis.call('PEXPIRE', key, ttl_ms)
```

Every call resets an expiry on the key. The service sets it to twice the time a bucket needs to refill from empty. A client that goes away is deleted by Redis on its own, and by then its bucket would have been full again anyway, so nothing is lost.

---

## Watching it run

I loaded the script into a local Redis and called it by hand with a bucket of 5 and a refill of 1 token per second. This is the real output:

| Time | Request | Result | Tokens left | Retry after |
| --- | --- | --- | --- | --- |
| 0 ms | 1 to 5 | allowed | 4, 3, 2, 1, 0 | |
| 0 ms | 6 | denied | 0 | 1000 ms |
| 400 ms | 7 | denied | 0 | 600 ms |
| 1000 ms | 8 | allowed | 0 | |
| 1000 ms | 9 | denied | 0 | 1000 ms |
| 3500 ms | 10 | allowed | 1 | |
| 3500 ms | 11 | allowed | 0 | |
| 3500 ms | 12 | denied | 0 | 500 ms |
| 60000 ms | 13 | allowed | 4 | |

Three rows are worth a second look:

- **Requests 1 to 5** all pass at the same instant. That is the burst.
- **Request 12** is told to wait 500 ms, not 1000. Between 1000 ms and 3500 ms, 2.5 intervals passed, and the half interval was kept as credit.
- **Request 13** arrives almost a minute later and finds 5 tokens, not 56. The bucket filled up and stopped.

---

## Why the script runs inside Redis

You could write the same logic in your application: read the token count from Redis, subtract one, write it back. It is easier to read. It is also wrong.

```js
const tokens = await redis.get(key);     // 60 requests all read "10"
if (tokens > 0) {
  await redis.set(key, tokens - 1);      // 60 requests all write "9"
  return "allowed";
}
```

Between the read and the write, other requests read the same old number. I tested this read-then-write logic against the Lua script, with a limit of 10 and 60 requests sent at the same moment, three times each:

| Version | Allowed, out of 60 | Limit |
| --- | --- | --- |
| Read, then write, from the client | 60, 60, 60 | 10 |
| Lua script inside Redis | 10, 10, 10 | 10 |

The read-then-write version let every request through, every time. A rate limiter that fails when requests arrive together fails exactly when you need it.

Redis runs a Lua script as a single step. No other command runs between its read and its write, so two requests can never see the same token.

---

## Three decisions around the script

The script is the core. These choices in the service around it matter just as much.

### 1. If Redis is slow, let the request through

The service gives Redis 50 ms to answer. If Redis is slow or down, the request is allowed. This is called failing open.

The reasoning: a rate limiter protects your API, and it should not be able to take it down. The trade-off is that your limits disappear during a Redis outage. For most routes that is the right call. For a login route, you may prefer to fail closed and deny.

### 2. Tell the client what happened

A denied request should not be a mystery. The service returns ready-made headers:

- `X-RateLimit-Limit`: the size of the bucket
- `X-RateLimit-Remaining`: tokens left
- `X-RateLimit-Reset`: when to expect more
- `Retry-After`: seconds to wait, sent only on a denial

Your API passes these on with a `429 Too Many Requests` status. A well-behaved client reads `Retry-After` and waits, which is better for both sides than blind retries.

### 3. Decide who "a client" is

Every bucket lives under a key shaped like `rl:{project}:{rule}:{identifier}`. The identifier is the real decision. A rule can limit by IP address, by user id, by both together, or use one global bucket for everyone.

- **By IP** works without a login, but a whole office behind one address shares a single bucket.
- **By user id** is fair, but only works after login.
- **By both** gives every pair of user and address its own bucket.

---

## What I would change

Going back through the code for this post, I found three things I would fix.

### 1. A denied request still spends tokens

When several rules match a request, the service checks them all in one round trip and allows the request only if every rule allows it. But each check takes its own token before it knows what the others said.

I tested a strict rule of 1 request per 10 seconds next to a loose rule of 100 per minute, and sent 50 requests. One was allowed, which is correct. But the loose bucket had dropped from 100 to 50. The 49 denied requests were charged anyway.

The fix is one script that checks all the buckets first and takes tokens only if every bucket has one.

### 2. The clock comes from the application

The script receives `now` from the server that calls it. With several application servers, their clocks can disagree by a few milliseconds, and so can their idea of how many tokens are owed.

The fix is to use Redis's own clock, the `TIME` command, inside the script, so there is one clock for everyone.

### 3. The script has no tests

The table in "Watching it run" is exactly what a test should check, and I worked it out by hand. That table should be a test file in the repo.

---

## Key takeaways

- A token bucket is two numbers per client: tokens left, and the time of the last refill.
- Bucket size controls the burst. Refill rate controls the long-run speed.
- Refill when a request arrives. Nothing needs to run in the background.
- Do the read and the write in one atomic step, or the limit will not hold when requests arrive together.
- Decide what happens when the limiter itself fails, and tell clients when to retry.

---

## References

- [The rate-limiter repo](https://github.com/PrasanBora/rate-limiter) and [the Lua script](https://github.com/PrasanBora/rate-limiter/blob/54338db2ebb6ff31f17e13fc250508be75b69a1e/src/limit-check/lua/token-bucket.lua)
- [Redis: introduction to Lua scripting](https://redis.io/docs/latest/develop/programmability/eval-intro/)
- [Stripe: scaling your API with rate limiters](https://stripe.com/blog/rate-limiters)
- [MDN: 429 Too Many Requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
- [IETF draft: RateLimit header fields for HTTP](https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/)
