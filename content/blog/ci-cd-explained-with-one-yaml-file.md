---
title: "CI/CD Explained Simply, with One 22-Line YAML File"
description: "What CI and CD actually mean, shown with the real pipeline behind this blog: a 22-line GitHub Actions file that checks every change, and a Vercel setup that ships it in about a minute."
date: "2026-12-27"
tags: ["cicd", "devops", "githubactions", "beginners"]
cover: "/images/blog/ci-cd-explained.png"
coverAlt: "CI/CD explained simply: git push, install, type-check, build, deploy"
---

This post reached you through a CI/CD pipeline. I wrote it as a markdown file and pushed it to GitHub. A machine checked that the site still builds. I merged it, and about a minute later it was live. I did not log in to a server or upload a single file.

That is all CI/CD is: **the steps between "I wrote the code" and "users have it", done by a machine instead of by you.**

The rest of this post shows the exact setup. It is one 22-line file plus a hosting setting.

---

## The problem it solves

Without a pipeline, shipping a change is a checklist you keep in your head:

1. Pull the latest code
2. Install the dependencies
3. Check that it still builds
4. Run the tests
5. Copy the result to the server
6. Restart the app and hope

No step is hard. The trouble is that you do them by hand, every time, and people skip steps when they are in a hurry. "It works on my machine" is what a skipped step sounds like.

CI/CD turns that checklist into a script that runs on every change, the same way every time.

---

## CI and CD in one sentence each

- **CI (Continuous Integration):** every time someone pushes code, a machine installs it, checks it, and builds it.
- **CD (Continuous Delivery or Deployment):** every change that passes those checks gets shipped.

![A CI/CD pipeline: git push, then CI installs, type-checks and builds; if a check fails the pipeline stops, otherwise the change is merged and CD deploys it](/images/blog/ci-cd-pipeline.svg)

The "D" has two meanings, and people mix them up:

- **Continuous delivery:** every passing change is ready to release, and a person presses the button.
- **Continuous deployment:** there is no button. Passing changes go live on their own.

This blog uses the second one. Merging to `main` is the release.

---

## The CI half: the whole file

This site is a Next.js app hosted on GitHub. Its CI is this file, saved as `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 10
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec tsc --noEmit
      - run: pnpm build
```

GitHub runs any workflow file it finds in that folder. There is nothing to install and no server to set up. Here is what each part does:

- **`on:`** says when to run. Here: on every pull request, and on every push to `main`.
- **`runs-on: ubuntu-latest`** asks GitHub for a brand-new Linux machine for each run. New is the point. It has none of the leftovers on my laptop that can make broken code look like it works.
- **`actions/checkout`** copies the repository onto that machine.
- **`pnpm/action-setup` and `actions/setup-node`** install the tools the project needs. `cache: pnpm` keeps downloaded packages between runs, so later runs are faster.
- **`pnpm install --frozen-lockfile`** installs exactly the versions recorded in the lockfile, and fails if the lockfile and `package.json` disagree.
- **`pnpm exec tsc --noEmit`** type-checks the code without producing any output files.
- **`pnpm build`** makes the production build, the same one that gets deployed.

If any step fails, the run stops and the pull request gets a red X. If they all pass, it gets a green check.

Two honest notes about this file:

**There is no test step.** This site has no tests yet. When it does, that is one more line: `- run: pnpm test`. A pipeline only checks what you tell it to check.

**A red X is only a warning by default.** GitHub will still let you merge. To turn it into a rule, protect the branch: in the repository settings, add a rule for `main` that requires status checks to pass before merging.

---

## The CD half: no file at all

The deploy side of this site has no YAML. The hosting platform, Vercel, is connected to the GitHub repository and does two things:

- **Every pull request gets its own preview URL.** It is the whole site, built from that branch, so I can click through a change before it is public.
- **Every merge to `main` is built and published to the real site.**

When I merged the pull request that added this blog section, the new pages were live about a minute later.

You do not need Vercel for this. The same thing can be a `deploy` job in the workflow file above, pushing to AWS, a VPS, or anywhere else. Hosting platforms just give you that job ready-made.

---

## Four things that go wrong

All four are from my own repositories.

### 1. The first run of this file failed, and it was right

The pull request that added this post was the first thing the workflow ever checked. It got a red X.

The type-check step could not find the type definitions for `three`, the 3D library behind the animated background on the home page. On my laptop the same command passed.

The difference: the project never listed those type definitions as its own dependency. They were on my laptop only because another package had pulled them in, and my local install happened to make them visible. The clean machine in CI installs more strictly, so the project could not see them.

The fix was one line in `package.json`. After that the whole run, from install to build, passed in 44 seconds.

**Lesson:** this is "it works on my machine", caught before it mattered. It is the reason CI runs on a clean machine.

### 2. A check that is always red teaches you nothing

One of my other projects, an [LLM gateway written in Go](https://github.com/PrasanBora/llm-inference-gateway), has a bigger pipeline with three jobs: build and test, lint, and a scan for committed credentials.

From July 30 to December 27, 2026, the lint job failed on every push to `main`. That was 10 runs in a row, and the tests passed in nearly all of them. The cause was not my code. The lint action was installing a linter version that refused to run against the Go version the project uses.

For those five months the pipeline was red no matter what I pushed, which means it told me nothing. A real problem would have looked exactly the same. The fix was to upgrade the lint action and pin the linter version, so a new release cannot break it again.

**Lesson:** fix or remove a failing check the day it breaks.

### 3. A green build may not mean what you think

This site's Next.js config has `ignoreBuildErrors: true`. With that setting, `pnpm build` succeeds even when the TypeScript has type errors.

If my CI only ran the build, it would show a green check on code that does not type-check. That is why the workflow runs `tsc --noEmit` as its own step.

**Lesson:** know what each check really covers.

### 4. "latest" is not a version

This project's `package.json` asks for the `latest` version of a few packages. While adding this blog I regenerated the lockfile, and one of them moved from 58.1.4 to 58.1.5 without my asking.

It was harmless this time. It is also the reason for `--frozen-lockfile` in the workflow: CI installs exactly what is committed, and never whatever was published this morning.

**Lesson:** commit the lockfile, and make CI install from it.

---

## Start with this

You do not need the full setup on day one. In this order:

1. Put the project on GitHub.
2. Add a workflow file that installs and builds it.
3. Add one real check: types, lint, or a single test.
4. Connect a host that deploys when you merge.
5. Require the check to pass before merging.

Each step is useful on its own, and step 2 is a single file.

---

## Key takeaways

- CI checks every change automatically. CD ships every change that passes.
- A pipeline is a checklist turned into a script. It is only as good as the checks you put in it.
- Keep it green. A pipeline that is always red is the same as no pipeline.
- Start small. One workflow file and one check is already CI.

---

## References

- [The workflow file from this post](https://github.com/PrasanBora/portfolio3.0/blob/main/.github/workflows/ci.yml)
- [GitHub Actions quickstart](https://docs.github.com/en/actions/get-started/quickstart)
- [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [Vercel: deploying a Git repository](https://vercel.com/docs/git)
