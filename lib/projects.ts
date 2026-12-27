export type Project = {
  id: string
  title: string
  date: string
  description: string
  features: string[]
  stats: { value: string; label: string }[]
  tech: string[]
  tags: string[]
  demo?: string
  repo?: string
  image?: string
  imageAlt?: string
  // SPDX id of the repo's LICENSE file. Set it only when the repo has one:
  // it is what the "Open Source" label on the card claims.
  license?: string
}

// Single source of truth for the Projects page. Rendered on the server so the
// content is in the HTML crawlers receive.
export const projects: Project[] = [
  {
    id: "llm-inference-gateway",
    title: "LLM Inference Gateway",
    date: "Jul 2026 - Aug 2026",
    description:
      "A provider-agnostic control plane for LLM inference, written in Go. Applications talk to one gateway, which owns routing, failover, caching, token-aware rate limiting and cost accounting so every team doesn't rebuild them.",
    features: [
      "Policy Routing Engine",
      "Retry, Circuit Breaking & Failover",
      "Two-tier Response Cache",
      "Token-aware Limits & Cost Metering",
    ],
    stats: [
      { value: "Go, race-detector clean", label: "Stack" },
      { value: "Conformance-tested adapters", label: "Providers" },
      { value: "Chaos suite", label: "Resilience" },
    ],
    tech: ["Go", "LLM APIs", "Caching", "Rate Limiting", "Observability"],
    tags: ["AI", "Infrastructure", "Backend"],
    demo: "",
    repo: "https://github.com/PrasanBora/llm-inference-gateway",
    license: "MIT",
    image: "/images/projects/llm-inference-gateway.svg",
    imageAlt: "LLM Inference Gateway — apps, a gateway handling routing, caching and limits, and LLM providers",
  },
  {
    id: "reelframe",
    title: "ReelFrame",
    date: "Jun 2026",
    description:
      "Extract image frames from a time range of a public Instagram Reel. Paste a URL, pick a start and end time, choose how to sample, and get a gallery you can preview, copy, or download as a ZIP. Long-running ffmpeg jobs run on a queue-backed worker, not serverless.",
    features: [
      "Start / End Time Range",
      "Every-N-seconds or N-frames Sampling",
      "PNG / JPG Output & ZIP Download",
      "Rate Limits & Auto-cleanup",
    ],
    stats: [
      { value: "Queue-backed worker", label: "Architecture" },
      { value: "Fully Dockerized", label: "Deploy" },
      { value: "Presigned S3 URLs", label: "Delivery" },
    ],
    tech: ["Next.js", "TypeScript", "BullMQ", "PostgreSQL", "Redis", "ffmpeg", "S3"],
    tags: ["Full-Stack", "Media", "Tools"],
    demo: "",
    repo: "https://github.com/PrasanBora/reelframe",
    license: "MIT",
    image: "/images/projects/reelframe.svg",
    imageAlt: "ReelFrame — a Reel URL, a time range selector and a gallery of extracted frames",
  },
  {
    id: "video-caption-tool",
    title: "Video Caption Tool",
    date: "Feb 2026",
    description:
      "A web-based tool that extracts timestamped captions from video files using OpenAI Whisper. Runs locally with no API costs and supports Hindi, English, and auto language detection.",
    features: [
      "Whisper Transcription",
      "Hindi & English Support",
      "SRT / VTT / JSON Output",
      "Drag-and-drop Upload",
    ],
    stats: [
      { value: "Local processing", label: "Privacy" },
      { value: "Multi-format export", label: "Output" },
      { value: "Tiny → large-v3", label: "Models" },
    ],
    tech: ["Python", "Streamlit", "Whisper", "FFmpeg"],
    tags: ["AI", "Tools"],
    demo: "",
    repo: "https://github.com/PrasanBora/video-caption-tool",
    image: "/images/projects/video2caption.png",
    imageAlt: "Video Caption Tool — Streamlit interface for Whisper transcription",
  },
  {
    id: "linkedin-clone",
    title: "LinkedIn Clone",
    date: "Oct 2024 - Nov 2024",
    description:
      "A full-stack social platform built with the MERN stack: user authentication, connection requests, post interactions (likes and comments), user search, and email notifications.",
    features: [
      "Likes & Comments",
      "Connection Requests",
      "User Search",
      "Email Notifications",
    ],
    stats: [
      { value: "Full MERN stack", label: "Architecture" },
      { value: "JWT auth", label: "Security" },
      { value: "Email notifications", label: "Engagement" },
    ],
    tech: ["MongoDB", "Express", "React", "Node.js"],
    tags: ["Web", "Full-Stack", "Social"],
    demo: "https://linkedin-clone-x4of.onrender.com/",
    repo: "https://github.com/PrasanBora/Linkedin_clone",
    image: "/images/projects/linkedIn.png",
    imageAlt: "LinkedIn Clone project preview",
  },
  {
    id: "chatpod",
    title: "Chatpod",
    date: "Aug 2024 - Sep 2024",
    description:
      "A real-time chat application using Node.js and Socket.io. Supports group chat with multi-client updates and instant message delivery across connected users.",
    features: [
      "Real-time Messaging",
      "Group Chat Rooms",
      "Multi-client Sync",
      "Socket.io Integration",
    ],
    stats: [
      { value: "Instant delivery", label: "Performance" },
      { value: "Multi-room support", label: "Features" },
      { value: "Live updates", label: "Experience" },
    ],
    tech: ["Node.js", "Socket.io", "React", "JavaScript"],
    tags: ["Realtime", "Web"],
    demo: "",
    repo: "https://github.com/PrasanBora/Chatpod",
    image: "/images/projects/chatpod.jpg",
    imageAlt: "Chatpod chat application",
  },
  {
    id: "frontend-design",
    title: "Magma Clone",
    date: "Apr 2024",
    description:
      "A pixel-faithful clone of thisismagma.com built to explore advanced web animation. Uses GSAP for sequenced motion, Locomotive Scroll for inertia, and Canvas for 3D-style scroll effects.",
    features: [
      "GSAP Animations",
      "Locomotive Scroll",
      "Canvas 3D Effects",
      "Responsive Layout",
    ],
    stats: [
      { value: "Pixel-faithful clone", label: "Approach" },
      { value: "Smooth scroll", label: "UX" },
      { value: "Pure JS", label: "Stack" },
    ],
    tech: ["HTML", "CSS", "JavaScript", "GSAP", "Locomotive Scroll"],
    tags: ["Web", "Animation"],
    demo: "https://prasanbora.github.io/frontend_design/",
    repo: "https://github.com/PrasanBora/frontend_design",
    image: "/images/projects/frontend_design.png",
    imageAlt: "Magma clone — animated landing page with 3D canvas effects",
  },
  {
    id: "portfolio-2",
    title: "Portfolio v2",
    date: "Mar 2024",
    description:
      "The previous iteration of my personal portfolio. A vanilla HTML/CSS/JS site focused on hand-tuned animations and layout — the predecessor to this Next.js rebuild.",
    features: [
      "Custom Animations",
      "Responsive Design",
      "Hand-written CSS",
      "Vercel Deploy",
    ],
    stats: [
      { value: "No frameworks", label: "Stack" },
      { value: "Static hosting", label: "Deploy" },
      { value: "From scratch", label: "Approach" },
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    tags: ["Web", "Portfolio"],
    demo: "https://prasan-bora-portfolio.vercel.app/",
    repo: "https://github.com/PrasanBora/Portfolio2.O",
    image: "/images/projects/portfolio.png",
    imageAlt: "Portfolio v2 — previous personal portfolio site",
  },
  {
    id: "pomodoro-extension",
    title: "Pomodoro Extension",
    date: "Apr 2024 - May 2024",
    description:
      "A Chrome browser extension implementing the Pomodoro technique with customizable session durations, short and long breaks to boost productivity.",
    features: [
      "Custom Session Lengths",
      "Short & Long Breaks",
      "Browser Notifications",
      "Minimal Interface",
    ],
    stats: [
      { value: "Chrome Extension", label: "Platform" },
      { value: "Custom timers", label: "Features" },
      { value: "Productivity boost", label: "Impact" },
    ],
    tech: ["JavaScript", "Chrome Extension"],
    tags: ["Extension", "Productivity"],
    demo: "",
    repo: "https://github.com/PrasanBora/Pomorodo_extension",
    image: "/images/projects/pomodoro.jpg",
    imageAlt: "Pomodoro extension preview",
  },
  {
    id: "movie-plus",
    title: "Movie Plus",
    date: "July 2024 - Aug 2024",
    description:
      "A movie searching web app built with React using the OMDB API. Browse movies with banners, release years, and detailed information all in a clean interface.",
    features: [
      "Movie Search",
      "OMDB API Integration",
      "Dynamic Banners",
      "Responsive Layout",
    ],
    stats: [
      { value: "Fast search", label: "Performance" },
      { value: "Rich movie data", label: "Content" },
      { value: "Clean UI", label: "Design" },
    ],
    tech: ["React", "OMDB API", "JavaScript"],
    tags: ["Web", "API"],
    demo: "https://prasanbora.github.io/React-Movie_Plus/",
    repo: "https://github.com/PrasanBora/React-Movie_Plus",
    image: "/images/projects/movie_plus.jpg",
    imageAlt: "Movie_Plus app preview",
  },
  {
    id: "weather-app",
    title: "Weather App",
    date: "June 2024 - July 2024",
    description:
      "A weather application that shows real-time weather data for any location using OpenWeatherAPI. Supports city search, geolocation, and displays detailed weather metrics.",
    features: [
      "City Search",
      "Geolocation Support",
      "Weather Metrics",
      "Responsive Design",
    ],
    stats: [
      { value: "Live weather data", label: "Data Source" },
      { value: "Geolocation API", label: "Features" },
      { value: "Clean interface", label: "Design" },
    ],
    tech: ["JavaScript", "OpenWeatherAPI", "HTML", "CSS"],
    tags: ["Web", "API"],
    demo: "https://prasanbora.github.io/Weather_App/",
    repo: "https://github.com/PrasanBora/Weather_App",
    image: "/images/projects/webapp.jpg",
    imageAlt: "Weather app interface",
  },
  {
    id: "2048",
    title: "2048 Game",
    date: "May 2024 - June 2024",
    description:
      "A faithful clone of the popular 2048 puzzle game built with vanilla JavaScript and DOM manipulation. Slide numbered tiles on a grid to combine them and reach the 2048 tile.",
    features: [
      "Keyboard Controls",
      "Score Tracking",
      "Smooth Animations",
      "Game State Management",
    ],
    stats: [
      { value: "Pure JavaScript", label: "Tech" },
      { value: "DOM manipulation", label: "Approach" },
      { value: "Addictive gameplay", label: "Experience" },
    ],
    tech: ["JavaScript", "HTML", "CSS"],
    tags: ["Game", "Web"],
    demo: "https://prasanbora.github.io/2048/",
    repo: "https://github.com/PrasanBora/2048",
    image: "/images/projects/2048.jpg",
    imageAlt: "2048 game screenshot",
  },
]
