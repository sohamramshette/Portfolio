"use client"

import { use, useEffect, useState } from "react"
import { AuroraBackground } from "@/components/ui/AuroraBackground"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { CustomCursor } from "@/components/ui/CustomCursor"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, ExternalLink, FileText, ImageIcon, CheckCircle2, Target, Zap, LayoutTemplate, Play } from "lucide-react"
import { FaGithub as Github } from "react-icons/fa"

const projectDB: Record<string, any> = {
  "smartslice": {
    title: "SmartSlice",
    tagline: "A zero-LLM, SSRF-hardened web extraction API and dashboard that cuts agent page-reading tokens by 75.9% on average through structured Find → Inspect → Open retrieval.",
    overview: "SmartSlice is an npm-workspaces monorepo (backend + frontend) built for the Hack the Flame 2.0 hackathon with zero Python, no database, no browser automation, and no LLM/embedding API dependencies. It implements the agent-search/1 specification via three endpoints: POST /find discovers and ranks up to 10 candidate sources, POST /inspect extracts, segments, and ranks page outlines within <= 64 KiB, and POST /open returns the exact requested slice (<= 256 KiB) with SHA-256 slice IDs and exact js-tiktoken (cl100k_base) token parity.\n\nAcross 29 commits up through Phase 13.8, the engine grew well beyond a baseline scraper into an empirically benchmarked retrieval pipeline. It adds DNS-pinned SSRF protection, primary-citation discovery (SEC EDGAR, Cornell LII, RFC, PEP), account.cookie authenticated forwarding, Wikipedia chrome stripping, lossless table compaction, non-English wiki and social/video demotion, opt-in bounded PDF extraction (unpdf), opt-in JSONL benchmark tracing with failure classification, and an interactive React 19 dashboard for exploring token savings live.",
    problem: [
      "Passing full raw webpages into AI agents wastes thousands of context tokens on navigation, boilerplate, and irrelevant sections.",
      "Naive text chunking splits tables, drops column headers/units, and causes token counts reported during inspection to drift from returned content.",
      "Fetching arbitrary URLs exposes servers to SSRF attacks, private-IP redirects, oversized/decompressed payloads, and stalled connections.",
      "Third-party search results frequently place PDFs, social/video pages, non-English mirrors, or HTTP 403/timeout hosts in the top 3 slots, starving agent inspection budgets.",
      "Tuning retrieval heuristics purely on intuition risks silent regressions without deterministic ablations and real-page benchmarks."
    ],
    solution: [
      "Implemented the agent-search/1 Find → Inspect → Open workflow with Zod validation, bounded payload budgets (64 KiB / 256 KiB), and exact cl100k_base token counts matching /open byte-for-byte.",
      "Hardened outbound fetching (fetchPage.js + validateUrl.js) with ipaddr.js unicast-only validation, DNS pinning, redirect re-validation, 4 MiB byte caps, timeouts, transient 503 retry, and optional account.cookie forwarding.",
      "Built a structured extraction pipeline (parsePage → cleanHtml → Readability/DOM fallback → extractBlocks → segmentContent) with Wikipedia chrome stripping, lossless table compaction, header-preserving oversized table splitting, and UTF-8-safe truncation.",
      "Combined source-level and slice-level BM25 ranking with usability-tier preflight checks, role-aware query enrichment, primary-citation providers (SEC EDGAR, Cornell LII, RFC, PEP), and social/non-English wiki demotion.",
      "Added an in-memory LRU (100 entries) + 5 min TTL page cache with in-flight request deduplication and structuredClone isolation shared across /inspect and /open.",
      "Instrumented opt-in JSONL trace logging, failure classification, offline evaluation corpora, and controlled practice benchmarks—preserving only verified wins (and gating unpdf PDF extraction behind SMARTSLICE_ENABLE_PDF=true)."
    ],
    techStack: [
      "Node.js 24 LTS",
      "Express 5",
      "React 19",
      "Vite 6",
      "Cheerio & JSDOM",
      "@mozilla/readability",
      "js-tiktoken (cl100k_base)",
      "Zod 4 & ipaddr.js",
      "unpdf",
      "Tavily Search API (optional)"
    ],
    features: [
      "Official agent-search/1 HTTP API (POST /find, POST /inspect, POST /open) plus /api/health and an interactive React 19 + Vite 6 dashboard displaying live outlines, previews, and outline-relative token stats.",
      "Multi-provider discovery prioritizing benchmark search_url, direct URLs in queries, primary-citation resolvers (SEC EDGAR, Cornell LII, RFC, PEP), and optional Tavily advanced search with preflight accessibility filtering.",
      "SSRF-safe fetcher supporting DNS pinning, unicast IP checks, redirect validation, 4 MiB streaming/decompression limits, optional account.cookie auth forwarding, and opt-in bounded PDF extraction (unpdf).",
      "Weighted BM25 ranking preserving compound technical identifiers (v2.4.1, CVE-2025-12345), exact entity-year alignment, body-coverage signals, table/banner/caption awareness, and deterministic tie-breaking.",
      "In-memory LRU + TTL page cache with concurrent in-flight deduplication, immutable slice_id hashing (SHA-256), and consistent cl100k_base token budgeting.",
      "Full observability and evaluation harness including opt-in redacted trace logging, automated failure classification, ablation scripts, and 30 registered offline backend test suites."
    ],
    workflow: [
      "An AI agent or the React dashboard sends POST /find with a query, optional role, freshness limit, and search metadata.",
      "discoveryService resolves candidates from search_url, embedded URLs, primary-citation providers, or Tavily, runs bounded preflight usability probes, and ranks sources via rankSources (usability tier, BM25, authority, freshness, trust).",
      "On POST /inspect, the backend checks pageCache (LRU + TTL + in-flight dedup) before fetching the target page through SSRF-hardened fetchPage (with optional account.cookie forwarding or opt-in PDF extraction).",
      "pagePipeline cleans HTML, strips chrome, runs script-disabled JSDOM + Mozilla Readability (falling back to DOM roots when structured sections/tables would be lost), extracts semantic blocks, and compacts/segments content into heading-aware slices.",
      "Weighted BM25 ranks slices against the query while js-tiktoken (cl100k_base) counts exact tokens for the bounded content string and returns the compact outline (<= 64 KiB).",
      "On POST /open, the server returns the exact cached slice matching slice_id with UTF-8-safe truncation (<= 256 KiB), optionally writing redacted trace events for post-run benchmark analysis."
    ],
    stats: [
      "75.9% Avg Token Reduction",
      "95.0% Top-3 Answer Coverage",
      "16/55 Peak Practice Score",
      "5.22ms Avg /open Latency"
    ],
    github: "https://github.com/sohamramshette/Flame-2.0",
    demo: "",
    theme: "from-amber-600/30 to-orange-600/30",
    accent: "text-amber-500"
  },
  "ecovision-ai": {
    title: "EcoVision AI",
    tagline: "A multi-model AI waste detection and PostGIS hotspot-mapping platform connecting citizen reporting portals with municipal monitoring dashboards.",
    overview: "EcoVision AI evolved from a single-model litter detector into an end-to-end civic monitoring platform split across a citizen portal (/public/*) and a municipal operations dashboard (/officials/*). Citizens upload waste photos or attach optional GPS coordinates via browser geolocation, receive structured waste classifications (organic, recyclable, residual) with AI-generated disposal advice, view nearby reported points on interactive MapLibre GL JS / OpenStreetMap maps, and earn pilot community points for reports and self-reported cleanups. Officials gain overview analytics, live WebSocket camera scanning, report history, configurable PostGIS hotspot clustering, and 0–100 priority severity scoring.\n\nOn the AI and data-engineering side, the latest evs2 build adds a deterministic multi-model fusion engine reconciling local YOLO11m detections (paired with a YOLO11n person-guard filter) against Groq Vision and Gemini Vision observations, tracking consensus, disagreements, and missed-object warnings. It also includes a fully audited Phase 2B dataset pipeline merging CC BY 4.0 datasets (TACO + keremberke/garbage-object-detection) into 11,296 deduplicated images and 76,017 bounding boxes, a Phase 2C baseline + SAHI 2×2 tiled evaluation, and ongoing Phase 3 two-stage YOLO11m transfer-learning experiments (exp_a_baseline reached 0.552 val mAP50 after 6 unfrozen epochs; exp_b_balanced is mid-run).",
    problem: [
      "Manual civic waste reporting rarely includes consistent material classification, spatial context, or cleanup prioritization.",
      "A single lightweight waste detector trained on broad classes can produce false positives on people or miss distant/small street litter.",
      "Public upload and inference endpoints are vulnerable to oversized files, spoofed extensions, bursts, and CPU saturation without strict request guards.",
      "Merging public waste datasets naively introduces license conflicts, duplicate/flipped images across train/test splits, and severe class imbalance (residual at 2.81%).",
      "Raw citizen reports without PostGIS spatial clustering make it hard for municipal teams to separate isolated litter from recurring hotspots."
    ],
    solution: [
      "Built a FastAPI backend with least-privilege Supabase PostgreSQL/PostGIS runtime credentials, Alembic migrations, rollback-tested persistence, and optional user-consented POINT(lon lat) SRID 4326 storage.",
      "Implemented a 3-model fusion pipeline (fusion_service.py) combining local YOLO11m (+ YOLO11n person detector) with Groq Vision (qwen/qwen3.8-27b) and Gemini Vision (gemini-3.5-flash-lite) via spatial IoU/IoS and semantic synonym matching.",
      "Added deterministic report and hotspot severity scoring (0–100, low/medium/high/critical) and configurable PostGIS radius/min-report hotspot queries (GET /api/reports/hotspots).",
      "Hardened citizen uploads and live WebSocket scanning with process-local body-size (10 MB), image-dimension, MIME/extension, rate, and bounded inference-queue protections (400/413/415/422/429/503).",
      "Delivered separate /public (7 routes) and /officials (9 routes) React interfaces with interactive MapLibre maps, analytics, live camera snapshots, and Groq-powered waste-sorting Q&A.",
      "Built an audited dataset preparation pipeline enforcing CC BY 4.0 licensing, D4 perceptual-hash deduplication (0 cross-split leaks), SAHI 2×2 benchmarking, and isolated two-stage YOLO11m fine-tuning runs."
    ],
    techStack: [
      "Python 3.12",
      "FastAPI",
      "Ultralytics YOLO11m",
      "Groq Vision / Llama 3.3",
      "Google Gemini Vision",
      "Supabase PostgreSQL + PostGIS",
      "React 19 + TypeScript",
      "Tailwind CSS 4",
      "MapLibre GL JS",
      "Three.js / GSAP"
    ],
    features: [
      "Three-model waste verification fusing local YOLO11m bounding boxes with Groq Vision and Gemini Vision to surface confirmed detections, disagreements, and missed-object warnings.",
      "Dual-portal React/TypeScript interface with dedicated citizen routes (report, history, nearby map, collections, awareness, profile) and officials dashboard (overview, live monitoring, AI results, complaints, hotspots, analytics, reports, users, settings).",
      "Real-time webcam scanning over WebSocket (/api/live-detect) with frame throttling, zero automatic retention of live frames, and explicit snapshot persistence.",
      "Supabase PostGIS spatial storage, paginated/filterable report APIs, MapLibre GL JS hotspot maps, and deterministic 0–100 operational severity badges.",
      "Groq-backed waste explanation and disposal Q&A assistant alongside a pilot community points leaderboard and idempotent cleanup claim endpoint.",
      "Audited ML lifecycle covering dataset curation (TACO + keremberke_god), Phase 2C baseline + SAHI evaluation, and Phase 3 transfer-learning experiment scripts and 17 backend test modules."
    ],
    workflow: [
      "A citizen or official uploads an image (with optional browser GPS and display name) or streams downscaled webcam frames from the React/Vite app to FastAPI.",
      "Request-protection middleware checks size, MIME/content match, image dimensions, per-IP rate limits, and bounded inference-queue capacity before parsing or inference.",
      "The backend runs local YOLO11m waste detection (plus YOLO11n person filtering) alongside optional Groq Vision and Gemini Vision calls in worker threads.",
      "fusion_service reconciles spatial overlap and semantic labels into consensus, disputed, and missed-object results, while severity_service assigns a 0–100 triage priority score.",
      "Verified analyses persist atomically into Supabase PostgreSQL/PostGIS (detection_reports + detections) with temporary uploads deleted immediately afterward.",
      "Dashboard and hotspot APIs aggregate stored records via PostGIS geography queries to drive MapLibre maps, analytics views, cleanup tracking, and community leaderboards, feeding back into Phase 2B/2C/3 model audits and fine-tuning."
    ],
    stats: [
      "11,296 Prepared Images",
      "76,017 Annotated Objects",
      "3 Vision Models",
      "0.552 Val mAP50"
    ],
    github: "https://github.com/dhruvwadyalkar-svg/EcoVision-AI",
    demo: "",
    theme: "from-green-600/30 to-emerald-600/30",
    accent: "text-green-500"
  },
  "privacy-tracker": {
    title: "Privacy Tracker",
    tagline: "An ethical-hacking lab platform demonstrating real-time GPS, browser fingerprinting, and camera-permission risks behind realistic web interfaces—secured with production-grade backend hardening.",
    overview: "Privacy Tracker (Live Location Tracker & Live Photo Capture, by AutoGraph) is a cybersecurity demonstration and ethical-hacking workshop suite illustrating what modern browsers reveal once a user grants location or camera permissions on an unfamiliar link. It pairs plausible demo frontends—a weather app (/weather), a package delivery tracker (/delivery), and RAM/storage game-compatibility checkers (/camera, /game2)—with a live diagnostics collector (diagnostics.js) that gathers OS architecture, device model via High-Entropy Client Hints, network metrics, battery state, and GPS coordinates. On the camera demo pages, a consent-gated session workflow (5s/10s/30s intervals) shows how continuous browser capture feeds remote storage once camera access is granted.\n\nBehind the awareness demos sits a hardened operator console designed to avoid exposing workshop data: an authenticated Socket.IO dashboard (/), live Leaflet map (/map), and private verification gallery (/admin/gallery) with single, batch, and delete-all controls. The server enforces cryptographic 32-byte sessions, timingSafeEqual credential checks, per-session HMAC-SHA256 CSRF tokens, JPEG/PNG/WebP magic-byte checks, atomic writes with rollback, sliding-window rate limits, disk quotas, strict CSP headers, and Cloudflare HTTP/2 tunneling for HTTPS access.",
    problem: [
      "Users routinely click \"Allow\" on location and camera prompts inside everyday-looking links (weather, delivery, game checks) without realizing how much live telemetry and imagery gets exposed.",
      "Static slides fail to teach social-engineering and browser-permission hygiene as effectively as a live, interactive workshop demonstration.",
      "Browsers block Geolocation and getUserMedia camera APIs on insecure remote HTTP origins, making controlled mobile lab demos difficult over plain LANs.",
      "Even security-demo servers become attack surfaces if they rely on static cookies, unvalidated base64 uploads, public photo folders, or unprotected admin deletion routes.",
      "WebSocket dashboards that broadcast filenames, paths, or raw image buffers risk leaking sensitive lab artifacts to unauthorized listeners."
    ],
    solution: [
      "Built realistic, isolated awareness-demo frontends (/weather, /delivery, /camera, /game2) demonstrating browser GPS, High-Entropy Client Hints fingerprinting, battery/network profiling, and timed camera capture—backed by explicit pre-session consent modals and start/stop controls.",
      "Added automated Cloudflare HTTP/2 quick-tunneling (--protocol http2 over TCP 443) so mobile and desktop browsers can test HTTPS-only Geolocation and Camera APIs even when QUIC/UDP 7844 is restricted.",
      "Implemented timingSafeEqual login verification, rotating 32-byte server-side sessions (HttpOnly, SameSite=Lax, Secure), TTL cleanup, and strict startup validation blocking default credentials in production.",
      "Isolated uploaded captures inside ./storage/uploads (outside /public) with JPEG/PNG/WebP magic-byte checks, random UUID filenames, two-phase atomic batch writes with rollback, 500MB quotas (HTTP 507), and 15 req/min IP rate limits (HTTP 429).",
      "Required per-session HMAC-SHA256 CSRF tokens for single, batch, and bulk deletion in /admin/gallery, plus automatic boot-time catalog reconciliation (syncCatalogWithDisk()).",
      "Enforced strict CSP, Permissions-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, header stripping, and sanitized count-only Socket.IO events."
    ],
    techStack: [
      "Node.js 18+",
      "Express 4",
      "Socket.IO 4",
      "Leaflet.js / OpenStreetMap",
      "Tarkine Templates",
      "Cloudflared (HTTP/2 Tunnel)",
      "MediaDevices (getUserMedia) API",
      "Geolocation / Client Hints / Battery APIs",
      "Node.js Crypto (HMAC-SHA256)",
      "node:test"
    ],
    features: [
      "Realistic social-engineering awareness demo views—Weather (/weather), Delivery Tracker (/delivery), and RAM/Storage Game Checkers (/camera, /game2)—built for controlled ethical-hacking labs.",
      "Consent-gated live camera capture supporting 5s/10s/30s intervals, batch uploads (up to 10 photos / 5 MB each), active-session status indicators, and instant session termination.",
      "Real-time GPS tracking and interactive Leaflet/OpenStreetMap visualization (/map) paired with diagnostics.js device fingerprinting (High-Entropy Client Hints, network RTT/downlink, battery status).",
      "Private CSRF-protected admin gallery (/admin/gallery) supporting newest-first browsing, authenticated image streaming, single delete, batch delete, and delete-all cleanup.",
      "Defense-in-depth Express backend with server-side sessions, magic-byte validation, atomic rollback, disk quotas, rate limiting, strict CSP, unauthenticated /health check, and graceful shutdown.",
      "Six node:test verification suites covering auth/session security, automatic camera capture, batch deletion, session UX, visual redesign, and production readiness."
    ],
    workflow: [
      "The server validates secrets via config.validateConfig(), reconciles ./storage/uploads into memory (syncCatalogWithDisk()), applies CSP/security headers, and opens an optional Cloudflare HTTP/2 HTTPS tunnel.",
      "Workshop participants visit a demo page (/weather, /delivery, /camera, or /game2), triggering standard browser permission requests (and a pre-session consent modal for camera capture).",
      "On location-demo pages, diagnostics.js gathers client hardware, network, battery, and GPS metrics, validating [-90, 90] / [-180, 180] bounds before storing them in TARGETS and pushing live Socket.IO updates.",
      "On camera-demo pages, timed 5s/10s/30s captures upload batches that pass rate limits, format/size checks, JPEG/PNG/WebP magic-byte verification, and storage quotas before atomic disk writes under UUID filenames.",
      "Instructors authenticate through /login (timingSafeEqual + rotating HttpOnly session cookie) to demonstrate live exposure on the / dashboard and /map Leaflet tracker via sanitized Socket.IO events.",
      "After the demo, operators review captured samples in /admin/gallery and purge individual, selected, or all stored files via HMAC-SHA256 CSRF-protected endpoints."
    ],
    stats: [
      "8 Interactive Views",
      "6 Test Suites",
      "56 Automated Tests",
      "500MB Storage Quota"
    ],
    github: "https://github.com/sohamramshette/live-location",
    demo: "",
    theme: "from-blue-600/30 to-cyan-500/30",
    accent: "text-cyan-500"
  },
  "slimora": {
    title: "SLIMORA",
    tagline: "An editorial 3D product storefront bringing handmade, borax-free slime to life with scroll-linked GLSL fluid morphing, an interactive packaging studio, and zero-dependency ASMR sound synthesis.",
    overview: "SLIMORA is the web showcase created for a handmade, borax-free slime product line (repo: chemical), designed to turn a tactile physical craft into an engaging browser experience. Rather than static product cards, a single transparent WebGL canvas floats persistently across all six editorial sections (Hero, The Slime, Play, Everyday Uses, Our Story, and Order), guiding a living 3D slime mesh through 16 scroll-driven keyframes—pouring into an optical 3D jar, morphing into ribbons and hollow rings, and settling inside dedicated negative-space stages so text stays clear and readable.\n\nBeneath the visuals, custom GLSL simplex-noise vertex shaders handle raycast poke indentations, concentric fluid ripples, and volume-preserving squash-and-stretch physics, complemented by a 2D HTML5 Canvas viscous cursor trail and a pure Web Audio API synthesizer for squish, bubble-pop, stretch, and click SFX. Visitors can test four preset formulas (Sage Glaze, Soft Lavender, Ivory Butter, Forest Glaze), adjust fluid viscosity live, explore everyday uses, and assemble single or 6-pack orders exported directly as pre-filled WhatsApp confirmation messages.",
    problem: [
      "Handmade sensory products like slime rely on stretch, sheen, and sound that flat photos alone struggle to convey online.",
      "Heavy external HDRI environment maps, 3D model files, and audio clips slow page loads and add fragile asset dependencies.",
      "Placing interactive 3D visuals behind scrollable copy often causes readability clashes or blocks clicks on buttons and form inputs.",
      "Small-batch student/indie makers need a fast, zero-backend ordering flow that calculates bundle pricing and hands clean details straight to chat."
    ],
    solution: [
      "Built a persistent, full-viewport Three.js scene (PersistentSlimeScene) anchored to 16 GSAP ScrollTrigger waypoints that steer the slime into open negative-space stages across every section.",
      "Injected custom GLSL simplex noise into MeshPhysicalMaterial via onBeforeCompile for raycasted poke dents, concentric ripples, torus/ribbon morphs, and volume-preserving squash-and-stretch.",
      "Generated studio softbox reflections, curved jar labels, fluid cursor puddles, and all four ASMR sound effects procedurally on the client using Canvas 2D and the Web Audio API (no external HDRs or MP3s required).",
      "Layered the WebGL canvas with pointer-events-none and eventSource delegation while keeping UI controls at higher z-index so text stays crisp and both the slime and page controls stay responsive.",
      "Implemented a client-side OrderSection supporting single jars (Rs. 30) and 6-packs (Rs. 150, Save Rs. 30), assorted mixes, form validation, confetti feedback, generated SLM-XXXX order IDs, and pre-formatted WhatsApp checkout links."
    ],
    techStack: [
      "React 19",
      "Vite 8",
      "Tailwind CSS 4",
      "Three.js",
      "React Three Fiber",
      "@react-three/drei",
      "GSAP (ScrollTrigger)",
      "Custom GLSL Shaders",
      "Web Audio API",
      "canvas-confetti"
    ],
    features: [
      "Scroll-choreographed persistent 3D slime mesh traveling smoothly across 6 editorial sections while morphing between droplet, hollow \"O\" ring, and stretched ribbon geometries.",
      "Interactive 3D Packaging Studio (StudioGlassJar) featuring a refractive glass jar, procedurally painted curved paper label, drag-to-rotate control, and toggleable aero-seal lid.",
      "Real-time texture lab (PlaySection) with 4 formula presets (Sage Glaze, Soft Lavender, Ivory Butter, Forest Glaze), live viscosity slider (10%–80%), shape morph selector, and squish impulse trigger.",
      "Layered 2D HTML5 Canvas background (SlimeBackground) simulating a sticky viscous cursor head with 4 trailing spring-physics droplets tinted to the active formula.",
      "Zero-dependency procedural Web Audio ASMR engine generating wet squish, bubble-pop, slow stretch, and subtle click sounds with a header mute toggle.",
      "Client-side order builder with live bundle savings math, validation, order reference generation, confetti confirmation, and one-tap WhatsApp order message export."
    ],
    workflow: [
      "SlimeProvider initializes shared React Context state for active formula presets, material parameters, shape morph mode, jar lid/rotation state, scroll metrics, and squish impulses.",
      "useSlimeScrollTimeline attaches a GSAP ScrollTrigger listener to document.body, interpolating scroll progress across 16 waypoints while firing squish impulses on fast stops or direction reversals.",
      "PersistentSlimeScene renders a fixed, alpha-transparent React Three Fiber Canvas over the page so TravelingSlimeMesh and StudioGlassJar respond to pointer events without blocking underlying DOM controls.",
      "TravelingSlimeMesh updates damped harmonic physics, volume-preserving squash/stretch scaling, and custom GLSL shader uniforms each frame while syncing with the sticky 2D SlimeBackground fluid canvas.",
      "User interactions—poking the mesh, dragging to stretch, toggling the jar lid, switching formulas, or dragging the viscosity slider—mutate context state and trigger procedural Web Audio API sound effects.",
      "OrderSection validates customer details, computes single vs. 6-pack totals, fires a canvas-confetti celebration, generates an SLM-XXXX reference, and opens a URL-encoded WhatsApp confirmation message."
    ],
    stats: [
      "4 Slime Formulas",
      "3 3D Morph Shapes",
      "16 Scroll Keyframes",
      "4 Procedural SFX"
    ],
    github: "https://github.com/sohamramshette/chemical",
    demo: "https://slimora11.netlify.app/",
    video: "https://www.youtube.com/shorts/-8VuFCX2Mgo",
    theme: "from-emerald-600/30 to-teal-600/30",
    accent: "text-emerald-500"
  },
  "airstrike": {
    title: "AIRSTRIKE",
    tagline: "A dual-client 2D space shooter and standalone four-subject computer science suite verifying 19 course outcomes across OOP, data structures, assembly, graphics, and real-time multiplayer.",
    overview: "AIRSTRIKE pairs a playable 2D space combat game with an autonomous academic demonstration platform covering all 19 Course Outcomes across four core CS subjects: PSOOP (Java Swing/AWT), Programming Laboratory (C++17), Computer Organization & Architecture (32-bit 80386 Assembly with added 64-bit simulation modules), and Computer Graphics Laboratory (C++17 with OpenGL/GLUT). A strict autonomy rule keeps each native module independently compilable and executable without JNI, sockets, or cross-language pipes, all coordinated through unified Windows launcher, build, and test scripts.\n\nTo widen access beyond the Java desktop build, AIRSTRIKE also ships an HTML5 Canvas + TypeScript web client configured for static deployment via Wrangler. Both clients connect to the same Supabase PostgreSQL backend with Row-Level Security (RLS) for pilot auth, match logs, and leaderboards, and add a 1v1 Score Attack mode using deterministic Mulberry32 PRNG wave seeding, ~10 Hz Realtime telemetry broadcasts, 20 CO-mapped Chaos Protocol anomalies, and a 292-line Hinglish/Bollywood reactive announcer.",
    problem: [
      "Core CS coursework across OOP, data structures, computer architecture, and graphics is typically scattered across disconnected, hard-to-demo toy programs.",
      "Cross-language bindings (such as JNI or IPC bridges) create fragile setups where a failure in one module breaks evaluation of unrelated subjects.",
      "Standard desktop-only Java apps limit accessibility for students on browsers and mobile/tablet touch devices.",
      "Serverless multiplayer score-attack games lack a headless physics server, making naive client-submitted rankings vulnerable to premature submission and score inflation.",
      "Unseeded enemy spawning and repetitive combat audio degrade fairness and replayability across competing players."
    ],
    solution: [
      "Built four fully autonomous subject modules—PSOOP (Java), PL (manual C++17), COA (32-bit 80386 GAS assembly), and CGL (OpenGL/GLUT)—with zero JNI or IPC coupling and separate build/test runners.",
      "Added a unified master launcher (airstrike.bat / airstrike.ps1) and test matrix covering all 19 Course Outcomes and 20 enemy archetypes.",
      "Engineered a responsive HTML5 Canvas + TypeScript web client with desktop keyboard/mouse and mobile virtual touch controls sharing the same Supabase backend as the Java desktop client.",
      "Synchronized 1v1 Score Attack matches via a shared Mulberry32 PRNG seed (exact 32-bit bitwise parity across TypeScript and Java) and Phoenix Channels WebSocket telemetry with monotonic sequence filtering.",
      "Hardened serverless multiplayer settlement with SECURITY DEFINER RPCs, wall-clock elapsed validation, score-rate bounds (duration × 450) + 2000, and segregated provisional rankings so verified MMR stays frozen without an authoritative game server.",
      "Integrated shared JSON-driven Chaos Protocol anomalies and a ring-buffered announcer engine across both desktop and web clients to prevent drift."
    ],
    techStack: [
      "Java SE 26 (Swing / AWT)",
      "C++17 (MinGW g++)",
      "32-bit Intel 80386 Assembly (GAS)",
      "OpenGL / GLU / GLUT",
      "TypeScript 5.6",
      "HTML5 Canvas",
      "Vite 5.4",
      "Supabase (PostgreSQL, PostgREST, Auth & Realtime)",
      "Cloudflare Workers Assets (Wrangler)",
      "Puppeteer Core / tsx"
    ],
    features: [
      "Four standalone academic modules implementing custom data structures (no STL shortcuts), Booth's multiplication, restoring division, a 5-stage pipeline simulator, Bresenham/midpoint rasterization, clipping, and Phong lighting with local BMP textures.",
      "Cross-platform 1v1 Score Attack multiplayer lifecycle (WAITING → READY → COUNTDOWN → ACTIVE → COMPLETED) supporting Browser vs Browser, Java vs Java, and Java vs Browser pairings.",
      "Shared Supabase PostgreSQL cloud backend with GoTrue pilot auth, PostgREST match history, global single-player and provisional 1v1 leaderboards, RLS isolation, and seamless offline Guest Pilot fallback.",
      "Chaos Protocol featuring 20 CO-mapped dynamic gameplay anomalies with compatibility rules, three-phase lifecycles, and synchronized dual-event convergences.",
      "Context-aware Hinglish and Bollywood tactical announcer powered by 292 unique lines, 24 combat triggers, cooldown multipliers, and a 20-entry FIFO anti-repetition buffer.",
      "Unified launcher, build, and automated regression suites covering Java, C++17, 80386 Assembly, OpenGL, and TypeScript clients."
    ],
    workflow: [
      "The user launches airstrike.bat / airstrike.ps1 (or runs the Vite web client) to enter the Java game, browser edition, or any standalone PL, COA, or CGL module.",
      "Each academic module compiles and executes independently in its own toolchain (javac, MinGW g++, gcc -m32/GAS, OpenGL/GLUT) with no runtime cross-language bridges.",
      "During solo or multiplayer play, the game engines run local fixed-timestep loops over 20 CO-mapped enemy archetypes, boss encounters, Chaos Protocol events, and reactive announcer triggers.",
      "Authenticated clients call Supabase Auth and PostgreSQL SECURITY DEFINER RPCs to create/join 6-character rooms, confirm readiness, and receive the authoritative match_seed and started_at timestamp.",
      "Both 1v1 clients generate identical waves and chaos timings from Mulberry32, stream ~10 Hz vital telemetry (throttled dynamically at load) over Supabase Realtime WebSockets, and monitor peer presence with a 3-second watchdog.",
      "At match conclusion, clients submit final scores through atomic finalization RPCs that check wall-clock elapsed time and rate bounds before writing provisional match history and updating segregated leaderboard views."
    ],
    stats: [
      "19/19 Course Outcomes Verified",
      "508/508 Academic Assertions Passed",
      "104/104 Web Tests Passed",
      "20/20 Enemy Archetypes Verified"
    ],
    github: "https://github.com/sohamramshette/AIRSTRIKE",
    demo: "https://airstrike.sohamramshette2007.workers.dev/",
    theme: "from-blue-600/30 to-cyan-500/30",
    accent: "text-cyan-500"
  },
  "urban-environmental-digital-twin": {
    title: "Urban Environmental Digital Twin",
    tagline: "A Pune & PCMC Urban Environmental Modeling & Digital Twin Platform for Next-Hour PM2.5 Forecasting and Policy Counterfactual Simulations.",
    overview: "The Urban Environmental Digital Twin is an advanced modeling and digital twin platform developed for the Pune Metropolitan Area (PMC & PCMC), Maharashtra. Urban environments generate high-volume, heterogeneous data streams across air quality networks, numerical meteorological simulations, road infrastructure, and diurnal human mobility proxies.\n\nThis platform unifies continuous regulatory CAAQMS monitoring across 6 stations, ECMWF ERA5-Land meteorological covariates, OpenStreetMap road topology, and spatial activity density into an integrated 84,096 station-hour analytical grid. Leveraging regularized regression and gradient-boosted tree ensembles (HistGradientBoosting, Random Forest), it accurately forecasts ambient PM2.5 concentrations at t+1 hour and provides an in-memory counterfactual What-If simulation engine to evaluate the environmental impact of targeted traffic and industrial curbs.",
    problem: [
      "Environmental, weather, and urban mobility data streams are fragmented across siloed systems.",
      "Municipalities lack forward-looking, high-resolution PM2.5 forecasting tools.",
      "Traditional air quality management relies on reactive reporting rather than predictive intelligence.",
      "Policy makers cannot simulate the environmental impact of urban interventions before deployment.",
      "Data sparsity and inconsistent reporting compromise scientific integrity."
    ],
    solution: [
      "Unified multi-source analytical grid covering 6 core Pune & PCMC monitoring stations.",
      "Integrated 14,016 contiguous hours of ECMWF ERA5-Land weather reanalysis with zero missing values.",
      "Trained and benchmarked tree ensembles achieving Test MAE 4.05-4.10 µg/m³ with zero data leakage.",
      "Engineered an in-memory production What-If counterfactual policy simulation engine.",
      "High-performance FastAPI REST API with zero-disk-I/O in-memory model serving.",
      "Interactive React 18 / TypeScript geospatial diagnostic dashboard with Leaflet and Recharts."
    ],
    techStack: ["Python", "FastAPI", "React 18", "TypeScript", "PostgreSQL", "SQLAlchemy", "Scikit-Learn", "Leaflet", "Recharts", "Docker"],
    features: [
      "Multi-Source Environmental Data Grid (84,096 station-hours, 118 engineered features)",
      "Next-Hour PM2.5 Machine Learning Forecasting (Random Forest & HistGradientBoosting)",
      "What-If Counterfactual Policy Simulator (evaluate traffic & industrial curb impacts)",
      "Interactive Geospatial Diagnostic Maps with 1.5km buffer overlays using Leaflet",
      "High-Performance FastAPI Backend with 50/50 test verification and OpenAPI docs",
      "Strict Epistemological Data Classification (Observed vs Reanalysis vs Proxies)"
    ],
    workflow: [
      "Continuous ingestion from 6 Pune CAAQMS stations and ECMWF ERA5-Land reanalysis.",
      "Feature engineering pipeline extracts 118 past-looking atmospheric & spatial covariates.",
      "In-memory singleton model server executes next-hour PM2.5 inference at t+1 hour.",
      "User executes hypothetical traffic/industrial policy curbs via counterfactual API.",
      "What-If simulation engine computes delta impact without altering raw historical records.",
      "React dashboard visualizes forecast trajectories, spatial buffers, and policy comparisons."
    ],
    stats: [
      "84,096 Station-Hours",
      "4.05 µg/m³ Test MAE",
      "118 Features",
      "50/50 Tests Passed"
    ],
    github: "https://github.com/sohamramshette/PCCOE",
    demo: "https://pccoe-75ji.onrender.com",
    theme: "from-emerald-600/30 to-teal-600/30",
    accent: "text-emerald-500"
  },
  "aicte-fdr-management-portal": {
    title: "AICTE FDR Management Portal",
    tagline: "A multi-tenant FDR verification and fraud-risk portal combining private document forensics, hash-chained audit trails, live integrity monitoring, and bank-confirmation workflows.",
    overview: "Built as a full-stack prototype for managing AICTE-style Security Deposits and Fixed Deposit Receipts (FDRs), this portal streamlines the lifecycle from institution registration and private PDF/image submission through OCR field extraction, forensic verification, reviewer determination, maturity reminders, and release requests. Authentication uses short-lived JWT Bearer tokens stored strictly in memory (never localStorage), paired with strict tenant isolation ensuring Institution B cannot access Institution A's records or documents, and dedicated roles for institutions, reviewers, and AICTE administrators.\n\nLater iterations (LEVEL UP and ALMOST DONE on Oct 30, 2026) expanded the backend to 19 domain services and 59 API endpoints, adding four major security and trust capabilities: a genesis-linked, SHA-256 hash-chained tamper-evident AuditLog with CSV-injection-safe export, a live document integrity monitor verifying stored files against recorded checksums, an explainable 0–100 rule-based FDR risk & trust scoring engine (flagging identifier collisions, amount/date mismatches, invalid IFSC codes, and unexplained version edits), and a state-machined Bank Confirmation Tracker with automated deadline monitoring jobs.",
    problem: [
      "Higher-education security deposit (FDR) scrutiny relies on manual checking of bank receipts, amounts, maturity dates, and IFSC codes across thousands of institutions.",
      "Duplicate FDR identifiers, altered deposit figures, or silent post-upload file tampering are difficult to detect without automated checksum monitoring and cross-record checks.",
      "Unprotected document folders or persistent browser localStorage tokens expose confidential financial instruments to cross-tenant access and token theft.",
      "Standard mutable database logs cannot prove whether review histories or approval decisions were altered after the fact.",
      "Manual follow-up with issuing banks lacks structured state transitions, discrepancy tracking, and deadline alerts."
    ],
    solution: [
      "Enforced strict multi-tenant RBAC with memory-only short-lived JWTs (15m default), bcryptjs hashing, 12-character password minimums, rate limiting, Helmet headers, and Zod 4 validation—verified via cross-tenant browser E2E checks.",
      "Isolated uploads in private server storage (server/private/uploads/fdr) with file-type signature validation, random storage keys, size caps (10 MiB default), SHA-256 checksums, and authorized-only streaming downloads.",
      "Built a 19-service verification pipeline integrating Sarvam Document AI OCR, pdf-lib/pngjs/jpeg-js/jsQR document forensics, duplicate identifier detection, and an explainable 0–100 risk scoring engine (Low/Medium/High/Critical).",
      "Added live stored-document integrity verification (document-integrity.service.js + integrity-monitor.job.js) recording mismatch alerts and version checksum history directly on each FDR.",
      "Implemented a tamper-evident, hash-chained AuditLog (GENESIS_HASH + canonical SHA-256 chaining) with official-only access and formula-injection-safe CSV export.",
      "Delivered a full Bank Confirmation Tracker (BankConfirmationRequest state machine + deadline job) alongside Recharts dashboards, notifications, maturity reminders, and release-request workflows."
    ],
    techStack: [
      "React 19",
      "Vite 6",
      "React Router 7",
      "Recharts 3",
      "Express 5",
      "MongoDB Atlas & Mongoose 9",
      "Sarvam AI SDK (OCR)",
      "JWT / bcryptjs / Helmet / Zod 4",
      "pdf-lib / pngjs / jpeg-js / jsQR",
      "Vitest / Playwright / node:test"
    ],
    features: [
      "Multi-tenant institution registration, admin approval, reviewer queues, release-request handling, and notification feeds with memory-only JWT auth and strict tenant isolation.",
      "Private FDR document vault with signature checks, SHA-256 checksums, authorized streaming, and automated/manual live integrity monitoring (integrity-monitor.job.js).",
      "Sarvam AI OCR extraction, PDF/image/QR forensics (pdf-lib, pngjs, jpeg-js, jsQR), duplicate collision detection, and structured findings storage (ForensicAnalysis).",
      "Explainable 0–100 FDR risk scoring (duplicate IDs, amount/maturity mismatches, impossible dates, invalid IFSC, low OCR confidence, version diffs) paired with trust scoring.",
      "End-to-end Bank Confirmation Tracker enforcing valid state transitions (draft → pending_submission → submitted_to_bank → awaiting_bank_response → confirmed/discrepancy_found/closed) with automated deadline checks.",
      "Tamper-evident hash-chained audit ledger with CSV-injection-safe exports, plus Playwright browser E2E, real-HTTP Phase 11 E2E, Vitest, and node:test suites."
    ],
    workflow: [
      "An institution registers and logs in (memory-only JWT), receives AICTE admin approval, and submits an FDR record with a private PDF or image upload.",
      "document-storage.service validates file signatures and size limits, stores the artifact outside any public root under a random key, and records its SHA-256 checksum and version.",
      "The verification pipeline runs Sarvam OCR extraction (with a local test-only provider for CI), document-forensics image/QR checks, duplicate-ID collision scanning, and explainable 0–100 risk and trust scoring.",
      "Background jobs periodically re-verify stored document checksums (integrity-monitor.job), track bank confirmation deadlines (bank-confirmation-deadline.job), and check maturities (maturity-reminder.job, opt-in).",
      "Reviewers and admins manage queues, open BankConfirmationRequest workflows, record permitted decisions, and inspect analytics and notifications in the React 19 + Recharts frontend.",
      "Every mutation appends a canonically serialized, SHA-256 hash-chained entry to AuditLog, exportable safely to CSV by authorized officials."
    ],
    stats: [
      "59 API Endpoints",
      "19 Backend Services",
      "8 Mongoose Models",
      "139 Automated Tests"
    ],
    github: "https://github.com/dhruvwadyalkar-svg/SiH_Ps_2",
    demo: "https://si-h-ps-2.vercel.app/",
    video: "https://www.youtube.com/watch?v=V8AJ4CsVWl4&feature=youtu.be",
    theme: "from-violet-600/30 to-purple-600/30",
    accent: "text-violet-500"
  },
  "aicte-verifyai": {
    title: "AICTE VerifyAI",
    tagline: "A four-role institutional compliance and AI document-forensics platform for SIH 26261 featuring OCR extraction, visual tamper localization, and auditable regulatory workflows.",
    overview: "Built for Smart India Hackathon Problem Statement ID 26261, AICTE VerifyAI addresses manual bottlenecks in reviewing institutional applications for Extension of Approval, new courses, and intake variations. The React 19 frontend provides an Indian government portal interface (#102D52 navy, emerald, amber, slate) spanning a public status-search landing page and four role-specific portals: College Representative, Verification Officer, Senior Regional Director, and System Admin—complete with a 6-step filing wizard, document upload checklist, clarification threads, escalation workflows, CSV compliance exports, and a global ErrorBoundary.\n\nOn the server side, a FastAPI + SQLAlchemy 2 + PostgreSQL backend exposes 35 REST endpoints backed by 8 ORM models, JWT/bcrypt authentication, RBAC permissions, and PyMuPDF page rendering. Its forensics orchestrator combines a Sarvam Document AI client (extracting structured parameters for the \"Golden 5\" statutory dossier types) with three OpenCV/Pillow image-analysis adapters—Error Level Analysis (ViT-ELA, JPEG Q=90), Laplacian/Sobel local noise-variance clustering (DocTamper-DTD), and QR/ink-stamp/signature/letterhead detection (yolov8-doc-statutory)—rendering interactive red dashed tamper bounding boxes and side-by-side OCR jump-to-box review.",
    problem: [
      "Regulatory teams manually scrutinize hundreds of scanned PDF dossiers—land deeds, building plans, Fire NOCs, faculty rosters, and affiliation letters—causing approval bottlenecks.",
      "Tampered text, altered dates/numbers, expired NOCs, or forged stamps and signatures can slip past routine visual checks.",
      "Duplicate or \"ghost\" faculty listed across multiple colleges distorts Student-to-Faculty Ratio compliance declarations.",
      "Lack of clear separation between automated AI suggestions and human officer remarks weakens accountability in statutory decisions.",
      "Limited audit traceability makes it hard to track why applications were queried, escalated, returned, approved, or rejected across regional directorates."
    ],
    solution: [
      "Built a four-role portal (College, Verification Officer, Senior Regional Director, System Admin) covering filing, document upload, scrutiny queues, clarification requests, escalation, directorate determination, and compliance reporting.",
      "Integrated Sarvam Document AI (api.sarvam.ai) with typed JSON schemas for Golden 5 dossiers (Land Deed, Fire Safety NOC, Faculty Roster, Building Plan, Affiliation Letter) plus PyMuPDF PDF processing.",
      "Implemented a FastAPI ForensicsOrchestrator running Error Level Analysis (JPEG Q=90), Laplacian/Sobel noise-variance tamper localization, and QR/stamp/signature/letterhead detection, saving overlays, masks, and crops per page.",
      "Added a multi-mode document forensics viewer with toggleable red dashed bounding boxes, floating alert labels, and \"Locate Red Box\" jump links from the OCR extraction table.",
      "Designed neutral preliminary check statuses, explicit visual separation between AI extractions and human officer scrutiny remarks, and chronological audit trails (AUD-xxxx) with dynamic CSV export.",
      "Included synthetic genuine and tampered PDF sample dossiers (generate_sample_dossiers.py) and 9 pytest backend test modules for repeatable end-to-end validation."
    ],
    techStack: [
      "React 19",
      "Vite 8",
      "Tailwind CSS 4",
      "React Router 7",
      "FastAPI",
      "SQLAlchemy 2 & Alembic",
      "PostgreSQL (psycopg)",
      "OpenCV / Pillow / PyMuPDF",
      "Sarvam Document AI API",
      "JWT / bcrypt & pytest"
    ],
    features: [
      "Four role-based dashboards (College, Verification Officer, Senior Regional Director, System Admin) with protected routing, ErrorBoundary resilience, and a public landing/status-search page.",
      "Six-step institutional application wizard, 10 MB PDF/PNG/JPG upload checklist, formal clarification query modal, and directorate escalation/decision workflows.",
      "Multi-mode document forensics viewer pinning suspected text/seal alterations with toggleable red dashed bounding boxes, floating risk labels, and \"Locate Red Box\" OCR row linking.",
      "Sarvam Document AI OCR extraction client targeting Golden 5 regulatory schemas (land contiguity, Fire NOC validity, cadre ratios, building approvals, affiliation details) with PyMuPDF fallback.",
      "FastAPI + PostgreSQL backend with 35 API endpoints, 8 SQLAlchemy ORM models, Alembic migrations, JWT/bcrypt auth, RBAC enforcement, and object-storage asset persistence.",
      "Compliance analytics, officer performance views, chronological audit ledger, dynamic CSV exports, and synthetic genuine vs. tampered PDF sample dossiers."
    ],
    workflow: [
      "An institution signs into /college, completes the 6-step application wizard, and uploads statutory PDFs/images validated by type and size.",
      "The FastAPI backend authenticates requests via JWT/bcrypt RBAC, stores dossiers, renders PDF pages via PyMuPDF, and kicks off the document analysis pipeline.",
      "sarvam_client extracts structured dossier fields against Golden 5 JSON schemas while ForensicsOrchestrator executes ELA (JPEG Q=90), Laplacian/Sobel noise-variance localization, and QR/stamp/signature/letterhead detection.",
      "Generated masks, overlays, crops, TamperAnalysis, YOLODetection, and synthesized Finding records persist in PostgreSQL alongside updated document check statuses.",
      "Verification Officers review documents side-by-side in /verification with red-box overlays and OCR jump links, record neutral preliminary checks, issue clarification queries, or escalate suspect cases.",
      "Senior Regional Directors review escalated dossiers in /senior-officer (with clear AI vs. human remark separation), record statutory decisions into the audit trail, and export compliance reports as CSV."
    ],
    stats: [
      "4 Role-Based Portals",
      "35 API Endpoints",
      "46 Backend Tests",
      "8 ORM Models"
    ],
    github: "https://github.com/sohamramshette/SIH11",
    demo: "https://verifyai-phi.vercel.app/",
    video: "https://youtu.be/j0GSbc8im7E?si=ntv2kmBeqJcqApj-",
    theme: "from-indigo-600/30 to-blue-600/30",
    accent: "text-blue-500"
  },
  "placeiq": {
    title: "PlaceIQ",
    tagline: "A multi-stakeholder AI placement and talent-intelligence ecosystem uniting 89 Next.js pages, live WebRTC coding interviews, document verification, and adaptive zero-trust auth.",
    overview: "PlaceIQ (KRU_SKH) is an end-to-end campus placement and career-intelligence platform serving three stakeholder portals—Students (/student), Companies/Recruiters (/company), and Institutions/Colleges (/institution). Students analyze resumes for ATS readiness, detect skill gaps, follow personalized 4-week AI roadmaps, take LMS courses/quizzes/assignments, practice voice mock interviews via Vapi AI, and store verified academic marksheets in an encrypted vault. Recruiters access candidate matching, department/branch Talent Intelligence dashboards, drive management, and real-time Monaco + WebRTC technical interview rooms with in-session scoring.\n\nInstitution admins monitor placement analytics, audit uploaded academic documents through a companion Python FastAPI microservice (docling-service powered by Docling, PyMuPDF, RapidOCR ONNX, imagehash, and OpenCV), manage trainers and certifications, and operate an inter-college resource-sharing marketplace. Security runs through an Intelligent Login Shield (loginRiskEngine.ts, clientDevice.ts) combining browser/OS fingerprinting, impossible-travel heuristics, 6-digit SHA-256 OTP emails via Resend, 7-day trusted-device cookies, and automatic 12-round bcrypt upgrades.",
    problem: [
      "Campus placement workflows fragment resumes, skill training, coding tests, interview feedback, and academic verification across disconnected tools.",
      "Traditional mock interviews and static job boards give students little personalized ATS, behavioral, or skill-gap feedback before drives.",
      "Technical recruiting lacks integrated rooms pairing synchronized live code editing, P2P video/audio, and rubric scoring directly linked to candidate records.",
      "Colleges struggle to detect duplicate, altered, or low-quality academic marksheets and efficiently share labs, halls, and trainers across departments or partner campuses.",
      "Shared student/admin accounts face credential stuffing and unfamiliar-device access risks without adaptive step-up verification."
    ],
    solution: [
      "Architected a unified Next.js 16 + custom Socket.IO server (server/server.js) backed by 79 Prisma/PostgreSQL models (Supabase with PgBouncer pooling) serving 89 App Router pages and 185 API route handlers.",
      "Built Student AI tools powered by Groq (Llama 3.3 70B), pdf-parse, tesseract.js, and Vapi AI for ATS scoring, semantic skill-gap detection, 4-week roadmaps, LMS assistance, and live voice mock interviews with PDF reports.",
      "Engineered collaborative recruiter interview rooms synchronizing @monaco-editor/react over Socket.IO rooms with embedded WebRTC P2P video/audio (simple-peer / Daily.co) and 100-point scoring rubrics.",
      "Added a Python FastAPI docling-service alongside Node verification libraries (qr, sharp, pdf-lib) for OCR extraction, perceptual duplicate matching, quality scoring, and tamper-signal auditing.",
      "Implemented an adaptive Login Shield evaluating device fingerprints, IP velocity, and failed-attempt lockouts—triggering Resend SHA-256 OTP challenges with optional 7-day trusted-device cookies and transparent bcrypt auto-upgrades.",
      "Built single-college department/branch Talent Intelligence comparisons, LMS course/quiz/certificate modules, and an inter-college resource-booking marketplace."
    ],
    techStack: [
      "Next.js 16 (App Router)",
      "React 19 & TypeScript 5",
      "PostgreSQL (Supabase) & Prisma 5",
      "Socket.IO 4.8 & WebRTC",
      "Groq AI (Llama 3.3 70B)",
      "Vapi AI Voice Agent",
      "Monaco Editor",
      "FastAPI Docling Service (PyMuPDF / RapidOCR / OpenCV)",
      "Resend Email & jose JWT / bcryptjs",
      "Recharts / Tesseract.js"
    ],
    features: [
      "Three-portal ecosystem (Student, Company, Institution) spanning 89 App Router pages, LMS courses/assignments/quizzes/certificates, placement drives, and department-level Talent Intelligence analytics.",
      "AI career suite offering PDF/image ATS resume scoring, skill-gap analysis, 4-week learning roadmaps, dream-company prep mode, behavioral webcam analysis, and Vapi AI voice mock interviews.",
      "Real-time collaborative Coding Judge combining Monaco Editor, Socket.IO room synchronization, shareable room IDs, embedded WebRTC audio/video, and structured candidate scoring out of 100.",
      "Document Verification Vault with encrypted storage (Supabase + AES-256), Python docling-service (Docling, PyMuPDF, RapidOCR, imagehash, OpenCV), QR checks, and institutional audit queues.",
      "Adaptive Login Shield combining client browser/OS detection, risk scoring (loginRiskEngine.ts), failed-attempt lockouts, Resend 6-digit SHA-256 OTPs, 7-day trusted devices, and bcrypt password auto-upgrades.",
      "Inter-college resource-sharing marketplace managing shared labs, equipment, trainers, booking requests, and sharing agreements backed by PostgreSQL/Prisma."
    ],
    workflow: [
      "Users authenticate through role-specific routes where clientDevice.ts and loginRiskEngine.ts evaluate device history, IP velocity, and failed attempts before issuing a signed HTTP-only JWT cookie or triggering a Resend OTP challenge.",
      "Next.js 16 App Router pages call 185 typed API route handlers interacting with Supabase PostgreSQL via a centralized Prisma 5 singleton (src/lib/prisma.ts) spanning 79 relational models.",
      "Career and LMS workflows dispatch resume parsing, ATS/skill-gap analysis, and study-plan requests to Groq (Llama 3.3 70B), while mock interviews stream live voice directly through the Vapi AI Web SDK.",
      "Academic marksheets and certificates flow through Node storage/encryption helpers and the FastAPI docling-service (PyMuPDF, Docling, RapidOCR, OpenCV, imagehash) to populate OCR results, QR checks, duplicate matches, and tamper records.",
      "Recruiters and students join collaborative Coding Judge rooms via shareable IDs; server/server.js (unified Next.js + Socket.IO) relays Monaco editor sync and WebRTC signaling for P2P video interviews.",
      "Evaluated interview scores, LMS progress, resource bookings, and placement drive applications update live across Student, Company, and Institution dashboards."
    ],
    stats: [
      "89 App Router Pages",
      "185 API Route Handlers",
      "79 Prisma Data Models",
      "33 Core Library Modules"
    ],
    github: "https://github.com/dhruvwadyalkar-svg/KRU_SKH",
    demo: "https://www.placeiq.site",
    theme: "from-emerald-600/30 to-teal-600/30",
    accent: "text-emerald-500"
  },
  "jarvis": {
    title: "JARVIS",
    tagline: "A provider-agnostic, 37,000-line Python AI assistant built on Dependency Inversion across 19 subpackages for voice, vision, memory, web research, and safe autonomous desktop control.",
    overview: "JARVIS is a personal AI assistant core framework structured around Clean Architecture and Dependency Inversion. Every capability—reasoning, speech-to-text, text-to-speech, wake-word detection, memory, vision, browser control, tools, and system telemetry—sits behind 13 abstract interface contracts wired through an IoC ServiceContainer and an asynchronous publish/subscribe event bus. Pluggable adapters span OpenAI, Anthropic Claude, Google Gemini, IBM Watsonx/Granite, local Ollama/vLLM, OpenAI Whisper, Deepgram, Edge TTS, ElevenLabs, Playwright, and deterministic mock providers for offline testing.\n\nAcross Phases 1–10 (plus later additions including screen recording, teaching/knowledge intelligence, and Windows quick-launchers hey_jarvis.cmd / jarvis.cmd), JARVIS combines continuous hands-free voice interaction (AdaptiveEnergyVAD, ring-buffered pre-capture, barge-in interruption) with a unified context engine, intent classifier, proactive clarification gating, DAG-based task planning, secret-scrubbed JSONL audit logs, and sandboxed desktop/web execution.",
    problem: [
      "Most personal assistant prototypes hard-code a single LLM, STT, or TTS vendor, making them brittle, expensive, and hard to test offline.",
      "Giving an AI agent access to desktop apps, files, and browsers introduces prompt-injection, directory-traversal, credential-leakage, and destructive-action risks.",
      "Multi-step voice commands often fail silently when tools error, screen state shifts, or initial wake syllables get clipped.",
      "Unbounded chat histories bloat token budgets and lose long-term user preferences and facts across restarts.",
      "Mixing unverified web or OCR text directly into prompts exposes users to hidden instruction hijacking and unsafe actions."
    ],
    solution: [
      "Designed 13 abstract interfaces (jarvis/interfaces/) with an IoC ServiceContainer, async event bus, typed pydantic-settings config (SecretStr), and FallbackReasoningEngine failover across cloud and local LLMs.",
      "Built a hands-free voice pipeline using sounddevice 16 kHz capture, a 5-second AudioRingBuffer (0.5s pre-buffer), AdaptiveEnergyVAD, offline OpenWakeWord (hey_jarvis_v0.1.onnx), neural TTS streaming, and barge-in cancellation.",
      "Implemented hybrid persistent memory combining SQLite FTS5 full-text search, local TF-IDF/n-gram vector similarity, recency/importance ranking, and background fact extraction.",
      "Planned compound requests as validated DAGs (TaskGraphPlanner) executed via an Observe → Think → Confirm → Act → Verify → Replan loop with DOM-to-vision fallback and instant voice/text abort.",
      "Enforced strict security layers: sandboxed path validation, approved app allowlists, permission/confirmation gates, credential redaction in logs and prompts, and untrusted-content boundary markers.",
      "Added deep extensibility including knowledge/teaching/math/code-intel modules, screen recording, web research ranking, reminders/workflows, and 153 automated pytest files with deterministic mock providers."
    ],
    techStack: [
      "Python 3.10+",
      "Pydantic v2 & pydantic-settings",
      "OpenWakeWord (ONNX Runtime)",
      "SoundDevice / SoundFile / Miniaudio",
      "Edge TTS / ElevenLabs / OpenAI TTS",
      "Whisper / Deepgram STT",
      "SQLite FTS5 & Local Vector Store",
      "Playwright",
      "OpenAI / Anthropic / Gemini / Watsonx / Ollama",
      "pytest / pytest-asyncio"
    ],
    features: [
      "Hands-free real-time voice loop with offline \"Hey JARVIS\" wake-word detection, adaptive energy VAD, ring-buffered pre-capture, dual keyboard/voice activation, neural TTS queue, and barge-in interruption.",
      "Multi-provider AI engine with automatic fallback across OpenAI, Anthropic, Gemini, IBM Watsonx/Granite, local Ollama/vLLM, and mock providers—paired with pluggable Whisper/Deepgram/local STT and Edge/OpenAI/ElevenLabs TTS.",
      "Dependency-aware DAG task planner and autonomous executor with cycle checks, --explain-plan / --dry-run CLI modes, visual verification, failure recovery, and instant stop/cancel interruption.",
      "Hybrid persistent memory (SQLiteMemoryStore with FTS5 + LocalVectorMemoryStore) plus working, semantic, episodic, and visual memory with automatic post-turn fact extraction.",
      "Security-first tool framework (ToolDispatcher) covering allowlisted app launching, sandboxed filesystem operations, Playwright/HTTP browsing, screen capture/recording, process/network controls, and secret-scrubbed JSONL audit logging.",
      "Rich CLI and assistant ecosystem (jarvis/cli.py) spanning reminders, scheduling, proactive notifications, multi-source web research, knowledge/teaching engine, diagnostics, and 20+ mock-backed subsystems."
    ],
    workflow: [
      "Audio capture streams 16 kHz mono PCM through a sliding AudioRingBuffer into AdaptiveEnergyVAD and offline OpenWakeWord (or accepts direct keyboard/CLI text input), then transcribes speech via the configured STT provider.",
      "ContextManager assembles a token-budgeted snapshot from bounded chat history, hybrid SQLite FTS5 + vector memories, active window/screen vision state, browser session info, and recent observations—redacting secrets and isolating untrusted content.",
      "IntentClassifier (fast heuristics + LLM fallback) extracts structured intent and confidence while gating ambiguous or destructive requests through proactive clarification.",
      "TaskGraphPlanner builds and validates a cycle-free DAG of TaskNodes with prerequisite checks, tool validation, and budget limits.",
      "AutonomousTaskExecutor runs each node through permission/confirmation checks, dispatches tools via ToolDispatcher, verifies outcomes (including visual checks), adapts or replans on failure, and emits secret-scrubbed audit logs.",
      "ResponseGenerator formats outcome-aware speech (SUCCESS, PARTIAL, BLOCKED), streams it through the TTS queue to speaker playback, and evaluates turns asynchronously to persist new long-term memories."
    ],
    stats: [
      "211 Python Source Files",
      "37,230 Lines of Code",
      "19 Core Subpackages",
      "153 Test Files"
    ],
    github: "",
    demo: "",
    theme: "from-blue-600/30 to-cyan-500/30",
    accent: "text-cyan-500"
  },
  "quizzpulse": {
    title: "QuizzPulse",
    tagline: "Live Interactive Quiz Web Application with Real-Time Analytics and Anti-Tampering Sync.",
    overview: "QuizzPulse is a real-time full-stack quiz platform featuring dual Admin and Student roles, JWT authentication, server-synchronized countdown timers, Socket.io real-time updates, automated leaderboard ranking, and CSV results export.",
    problem: [
      "Traditional quiz apps suffer from local device time manipulation.",
      "Lack of real-time monitoring for administrators during live tests.",
      "Manual grading and leaderboard ranking is time-consuming.",
      "Absence of instant feedback for students post-submission."
    ],
    solution: [
      "Implemented a server-synchronized countdown clock unaffected by local device changes.",
      "Created a Live Control Room Dashboard using Socket.io for real-time monitoring.",
      "Automated leaderboard ranking with score and time-based tie-breakers.",
      "Provided instant question-by-question correctness audit with celebratory UI."
    ],
    techStack: ["React", "Vite", "Tailwind CSS", "Socket.io", "Node.js", "Express", "MongoDB"],
    features: [
      "Secure Dual-Role Authentication (Admin/Student)",
      "Quiz Creator Wizard with Time Overrides",
      "Live Control Room Dashboard & Waiting Lobby",
      "Anti-Tampering Timed Test Engine",
      "Real-time Leaderboard & CSV Report Export",
      "Auto Join Codes & Shareable Links"
    ],
    workflow: [
      "Admin creates a quiz and generates a unique join code.",
      "Students enter the waiting lobby using the code or link.",
      "Admin launches the quiz, broadcasting synchronized start times.",
      "Students take the anti-tamper timed test.",
      "Scores are auto-calculated and broadcasted to the live leaderboard."
    ],
    stats: [
      "Real-Time Sync",
      "Anti-Tampering",
      "CSV Exports",
      "Dual Roles"
    ],
    github: "https://github.com/sohamramshette/QuizzPulse",
    demo: "https://quize-phi-two.vercel.app/",
    theme: "from-pink-600/30 to-rose-600/30",
    accent: "text-pink-500"
  },
  "scamshield": {
    title: "ScamShield AI",
    tagline: "An AI-powered cybersecurity platform designed to protect users from common digital frauds by analyzing suspicious websites, QR codes, and UPI IDs.",
    overview: "ScamShield AI is an AI-powered cybersecurity platform designed to protect users from common digital frauds by analyzing suspicious websites, QR codes, and UPI IDs before users interact with them. The platform combines AI-generated explanations, threat intelligence, and risk scoring to help users understand potential cyber threats in a simple and actionable way.\n\nBuilt with a modern full-stack architecture, ScamShield AI focuses on making cybersecurity accessible to everyone through an intuitive interface and evidence-based threat analysis.",
    problem: [
      "Cyber fraud is becoming more sophisticated and frequent.",
      "Users are targeted via phishing, fake QR codes, and fraudulent UPI IDs.",
      "Existing security tools focus on single threats or generate technical reports.",
      "Non-technical users struggle to understand complex security alerts.",
      "Lack of a unified platform to analyze multiple fraud vectors."
    ],
    solution: [
      "Provides a unified platform for multi-layer cyber fraud detection.",
      "Analyzes websites, QR codes, and UPI IDs for threats.",
      "Uses IBM Granite AI to generate human-readable threat explanations.",
      "Calculates an overall security/risk score.",
      "Generates downloadable PDF security reports.",
      "Maintains user scan history for tracking."
    ],
    techStack: ["React", "FastAPI", "PostgreSQL", "IBM Granite AI", "Docker", "Tailwind CSS"],
    features: [
      "Website Security Scanner & Phishing Detection",
      "QR Code Security Analysis & Redirection Check",
      "UPI Risk Detection & Behavioral Pattern Analysis",
      "AI-Powered Threat Explanations (IBM Watsonx)",
      "Centralized Security Dashboard with Risk Scores",
      "PDF Security Report Generation"
    ],
    workflow: [
      "User submits a URL, QR code, or UPI ID.",
      "FastAPI backend routes request to Threat Intelligence Engine.",
      "Risk Scoring Algorithm calculates threat levels.",
      "IBM Granite AI generates a simple, actionable explanation.",
      "Results are securely saved to PostgreSQL.",
      "User views analysis and downloads PDF report."
    ],
    stats: [
      "3 Analysis Vectors",
      "AI Explanations",
      "Full-Stack Platform",
      "Docker Deployed"
    ],
    github: "https://github.com/sohamramshette/ScamShield/",
    demo: "https://scamshield-sr11.vercel.app/",
    theme: "from-blue-600/30 to-purple-600/30",
    accent: "text-blue-500"
  },
  "admissionmate-ai": {
    title: "AdmissionMate AI",
    tagline: "Helping students make smarter college admission decisions using IBM Watsonx AI, Granite Models, LangFlow, and Retrieval-Augmented Generation (RAG).",
    overview: "AdmissionMate AI is an intelligent college admission assistant designed to simplify the Maharashtra engineering admission process. Instead of manually searching multiple websites for cutoffs, fees, placements, and CAP counselling details, students receive personalized college recommendations in seconds.\n\nThe application uses IBM watsonx.ai, IBM Granite Models, LangFlow, RAG, and FAISS Vector Database to understand user requirements, retrieve verified admission information, and generate accurate recommendations based on MHT-CET percentile, category, preferred branch, and location.",
    problem: [
      "Admission data is scattered across multiple websites.",
      "Difficult to compare colleges, branches, fees, and placements.",
      "No personalized recommendation system.",
      "CAP preference list creation is confusing.",
      "Manual research consumes hours.",
      "Students struggle to identify Dream, Moderate, and Safe colleges."
    ],
    solution: [
      "Understands student profiles to retrieve verified admission information.",
      "Generates personalized college recommendations instantly.",
      "Predicts Dream, Moderate, and Safe colleges.",
      "Creates AI-powered CAP Preference Lists.",
      "Compares colleges instantly.",
      "Answers admission-related questions using AI."
    ],
    techStack: ["IBM Watsonx.ai", "IBM Granite", "LangFlow", "RAG", "FAISS", "Python", "Flask", "React"],
    features: [
      "Personalized College Recommendation System",
      "Dream, Moderate & Safe College Prediction",
      "AI Admission Chatbot powered by IBM Granite",
      "College Comparison (Cutoffs, Fees, Placements)",
      "AI CAP Preference List Generator",
      "Real-time guidance using verified RAG dataset"
    ],
    workflow: [
      "User provides CET percentile, category, branch, and city.",
      "LangFlow creates an optimized prompt.",
      "IBM Granite understands the query.",
      "RAG retrieves relevant admission information.",
      "FAISS performs semantic search.",
      "Student receives personalized colleges."
    ],
    stats: [
      "500+ Colleges",
      "50,000+ Students",
      "98% Accuracy",
      "<2s Response"
    ],
    github: "https://github.com/sohamramshette/AdmissionMate-AI",
    demo: "https://admissionmate-ai.onrender.com/",
    pdf: "/AdmissionMate-AI.pdf",
    theme: "from-blue-600/30 to-cyan-500/30",
    accent: "text-blue-500"
  },
  "traffic-light-controller": {
    title: "Traffic Light Controller",
    tagline: "A low-cost hardware-based digital traffic signal controller built using sequential logic without any microcontroller.",
    overview: "The Traffic Light Controller is a Digital Electronics project developed to demonstrate sequential logic using the CD4017 Decade Counter IC. The circuit automatically controls Red, Yellow, and Green LEDs in a cyclic sequence, simulating a real-world traffic signal system.\n\nUnlike modern traffic systems that rely on microcontrollers, this project is entirely hardware-based and uses only digital ICs, LEDs, resistors, diodes, a push button, and a battery. It provides an excellent understanding of sequential circuits, digital counters, clock pulses, and logic design.",
    problem: [
      "Design a low-cost Traffic Light Controller using CD4017 Decade Counter IC.",
      "Hardware-only implementation with no software programming.",
      "Automatic cyclic operation (Red → Yellow → Green).",
      "Low-cost design (under ₹150).",
      "Suitable for educational purposes."
    ],
    solution: [
      "Mounted CD4017 Decade Counter on breadboard.",
      "Connected push button to Clock Pin to generate pulses.",
      "Wired Q1 to Red, Q2 to Yellow, Q3 to Green LEDs.",
      "Connected Q4 to Reset pin for automatic cyclic looping.",
      "Successfully achieved stable digital logic sequence."
    ],
    techStack: ["Digital Electronics", "CD4017", "Breadboard", "Tinkercad", "Boolean Algebra"],
    features: [
      "Automatic Signal Sequencing (Red → Yellow → Green)",
      "100% Hardware Only (No Microcontrollers)",
      "Low Cost Components (Under ₹150)",
      "Educational Project (Sequential Logic)",
      "Stable Digital Logic Operation"
    ],
    workflow: [
      "Power is supplied to the CD4017 IC.",
      "Push button press generates one clock pulse.",
      "CD4017 advances its output.",
      "Q1 → Red LED ON, Q2 → Yellow LED ON, Q3 → Green LED ON",
      "Q4 resets the counter.",
      "Cycle repeats continuously."
    ],
    stats: [
      "100% Hardware",
      "0 Lines of Code",
      "<₹150 Cost",
      "3-Step Sequence"
    ],
    github: "",
    demo: "",
    pdf: "/Traffic-Light-Controller.pdf",
    poster: "/Traffic-Light-Controller-Poster.png",
    team: [
      { name: "Soham Ramshette", role: "Circuit Design & Assembly" },
      { name: "Siddhi Dhokale", role: "Wiring & Presentation" },
      { name: "Dr. Vrushali Waghmare", role: "Guide" }
    ],
    theme: "from-emerald-500/30 to-teal-500/30",
    accent: "text-emerald-500"
  },
  "blockchain-e-voting-system": {
    title: "Blockchain E-Voting System",
    tagline: "A Secure, Transparent and Tamper-Detectable Electronic Voting Platform Powered by Blockchain Technology.",
    overview: "The Blockchain E-Voting System is a web-based voting application designed to demonstrate secure, transparent, and tamper-detectable electronic voting using blockchain principles.\n\nThe system enables voter registration, voter authentication, secure vote casting, blockchain-based vote storage, live result visualization, blockchain explorer, and security validation.\n\nEach vote is stored as a separate blockchain block linked using SHA-256 hashing and Previous Hash Linking. Every block is mined using a lightweight Proof-of-Work algorithm before being added to the blockchain, making vote tampering immediately detectable.",
    problem: [
      "Centralized databases can be modified.",
      "Vote tampering is difficult to detect.",
      "Duplicate voting can occur.",
      "Lack of transparency and limited auditability.",
      "Trust issues during elections."
    ],
    solution: [
      "Registers eligible voters and authenticates them securely.",
      "Stores every vote inside an immutable blockchain block.",
      "Prevents duplicate voting.",
      "Uses SHA-256 hashing and Proof of Work mining.",
      "Maintains Previous Hash Linking to detect any tampering.",
      "Displays transparent election results."
    ],
    techStack: ["Python", "Flask", "HTML/CSS/JS", "SHA-256", "Proof of Work", "REST APIs"],
    features: [
      "Secure Voter Registration & Authentication",
      "Blockchain Vote Storage (Immutable Blocks)",
      "SHA-256 Encryption & Proof of Work Mining",
      "Double Vote Prevention",
      "Live Result Dashboard",
      "Instant Tamper Detection"
    ],
    workflow: [
      "User Registration & Authentication",
      "Voting Phase & Candidate Selection",
      "Create Vote Block",
      "SHA-256 Hash Generation",
      "Proof of Work Mining",
      "Append Block to Blockchain",
      "Update Results & Validate"
    ],
    stats: [
      "100% Secure",
      "Tamper-Proof",
      "SHA-256 Hash",
      "PoW Mining"
    ],
    github: "https://github.com/sohamramshette/Blockchain-E-Voting-System",
    demo: "https://blockchain-e-voting-system-ryuz.onrender.com/",
    pdf: "/Blockchain-E-Voting-System.pdf",
    team: [
      { name: "Kunal Patil", role: "Team Member" },
      { name: "Anuj Kadlag", role: "Team Member" },
      { name: "Soham Ramshette", role: "Team Member" },
      { name: "Prashant Girhe", role: "Team Member" },
      { name: "Pratik Wahule", role: "Team Member" },
      { name: "Prof. Pragati Deole", role: "Guide" }
    ],
    theme: "from-indigo-600/30 to-purple-600/30",
    accent: "text-indigo-400"
  }
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const project = projectDB[resolvedParams.slug]
  const [mounted, setMounted] = useState(false)
  const { scrollYProgress } = useScroll()
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const headerY = useTransform(scrollYProgress, [0, 0.2], [0, -50])
  
  // Fallback for projects not fully populated yet
  const title = project?.title || resolvedParams.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  const defaultTheme = "from-primary/20 to-secondary/20"

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      <CustomCursor />
      <AuroraBackground>
        <Navbar />
        
        <main className="relative z-10 w-full min-h-screen pt-32 pb-24">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Link href="/#projects" className="inline-flex items-center space-x-2 text-foreground/60 hover:text-foreground transition-colors mb-12 focus-visible:ring-2 focus-visible:ring-primary outline-none group rounded-full px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-md">
                <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                <span className="font-bold tracking-wide text-sm">Back to Projects</span>
              </Link>
            </motion.div>

            <motion.div
              style={{ opacity: headerOpacity, y: headerY }}
              className="mb-16"
            >
              <span className={`inline-block font-bold tracking-[0.2em] uppercase text-xs mb-6 px-3 py-1 rounded-full border border-current ${project?.accent || 'text-primary'}`}>Case Study</span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.1]">{title}</h1>
              
              {project?.tagline && (
                <p className="text-xl md:text-3xl text-foreground/70 font-medium leading-relaxed max-w-4xl">
                  {project.tagline}
                </p>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* Cinematic Hero Graphic */}
              <div className={`w-full h-[400px] md:h-[600px] rounded-[3rem] glass-panel relative overflow-hidden mb-24 flex flex-col items-center justify-center bg-gradient-to-br ${project?.theme || defaultTheme} border border-white/20 dark:border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.4)]`}>
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:40px_40px]"></div>
                
                {/* Floating Orbs */}
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/20 dark:bg-white/10 backdrop-blur-[100px] rounded-full rotate-45 blur-[80px] animate-[spin_20s_linear_infinite]"></div>
                <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-black/10 dark:bg-black/40 backdrop-blur-[100px] rounded-full blur-[80px] animate-[spin_15s_linear_infinite_reverse]"></div>
                
                <motion.h2 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="text-7xl md:text-9xl font-black text-white/40 dark:text-white/20 mix-blend-overlay drop-shadow-2xl z-10 text-center px-4 tracking-tighter"
                >
                  {title.split(' ')[0]}
                </motion.h2>
                
                <div className="absolute bottom-8 left-8 right-8 flex flex-wrap gap-2 justify-center z-20">
                  {(project?.techStack || ["Python", "Web"]).map((tech: string, i: number) => (
                    <span key={i} className="px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-xs font-bold text-white tracking-wider">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project ? (
                <div className="space-y-32">
                  
                  {/* Overview Section */}
                  <section className="relative">
                    <div className="absolute -left-4 md:-left-12 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 to-transparent"></div>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
                        <FileText size={24} />
                      </div>
                      <h2 className="text-4xl font-black tracking-tight">Project Overview</h2>
                    </div>
                    <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-medium whitespace-pre-wrap ml-0 md:ml-16">
                      {project.overview}
                    </p>
                  </section>

                  {/* Problem / Solution Grid */}
                  <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="glass-panel p-10 md:p-14 rounded-[3rem] border-t border-l border-white/20 dark:border-white/5 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-32 bg-red-500/10 rounded-full blur-[100px] -mr-16 -mt-16 group-hover:bg-red-500/20 transition-colors duration-700"></div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                            <Target size={24} />
                          </div>
                          <h3 className="text-3xl font-bold">The Problem</h3>
                        </div>
                        <ul className="space-y-5">
                          {project.problem.map((item: string, i: number) => (
                            <li key={i} className="flex gap-4 text-lg text-foreground/80 font-medium">
                              <span className="text-red-500 mt-1 flex-shrink-0">✕</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="glass-panel p-10 md:p-14 rounded-[3rem] border-t border-l border-white/20 dark:border-white/5 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-32 bg-emerald-500/10 rounded-full blur-[100px] -mr-16 -mt-16 group-hover:bg-emerald-500/20 transition-colors duration-700"></div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-8">
                          <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                            <CheckCircle2 size={24} />
                          </div>
                          <h3 className="text-3xl font-bold">The Solution</h3>
                        </div>
                        <ul className="space-y-5">
                          {project.solution.map((item: string, i: number) => (
                            <li key={i} className="flex gap-4 text-lg text-foreground/80 font-medium">
                              <span className="text-emerald-500 mt-1 flex-shrink-0">✓</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </section>

                  {/* Core Features */}
                  <section className="glass-panel p-10 md:p-16 rounded-[3rem] border-white/20 dark:border-white/5 relative overflow-hidden">
                    <div className="absolute -bottom-1/2 -right-1/4 w-full h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-12">
                        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-500">
                          <Zap size={24} />
                        </div>
                        <h3 className="text-4xl font-black tracking-tight">Core Features</h3>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {project.features.map((feature: string, i: number) => (
                          <div key={i} className="bg-white/5 hover:bg-white/10 p-6 rounded-2xl border border-white/10 dark:border-white/5 font-semibold text-lg text-foreground/90 transition-colors shadow-sm flex items-start gap-4 group">
                            <span className="text-primary opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0">0{i+1}.</span>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Workflow */}
                  {project.workflow && (
                    <section className="relative pt-16">
                      <div className="text-center mb-16">
                        <h3 className="text-4xl font-black tracking-tight inline-flex items-center gap-4">
                          <LayoutTemplate className="text-primary" size={32} />
                          Architecture & Workflow
                        </h3>
                      </div>
                      
                      <div className="relative max-w-3xl mx-auto">
                        <div className="absolute left-[27px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-primary/50 via-primary/20 to-transparent"></div>
                        
                        <div className="space-y-12">
                          {project.workflow.map((step: string, i: number) => (
                            <motion.div 
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true, margin: "-10%" }}
                              transition={{ duration: 0.5, delay: i * 0.1 }}
                              className="flex items-center gap-8 relative z-10"
                            >
                              <div className="w-14 h-14 rounded-full bg-background border-[3px] border-primary flex items-center justify-center font-bold text-xl text-primary shrink-0 shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                                {i + 1}
                              </div>
                              <div className="glass-panel p-6 rounded-2xl border-white/20 dark:border-white/5 font-medium text-lg text-foreground/90 w-full hover:-translate-y-1 transition-transform shadow-md">
                                {step}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>
                  )}

                  {/* Project Stats */}
                  {project.stats && (
                    <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {project.stats.map((stat: string, i: number) => {
                        const value = stat.split(' ')[0]
                        const label = stat.substring(stat.indexOf(' ') + 1)
                        return (
                          <div key={i} className="text-center p-8 glass-panel rounded-[2rem] border-white/20 dark:border-white/5 hover:-translate-y-2 transition-transform duration-500">
                            <p className={`font-black text-4xl md:text-5xl mb-2 ${project?.accent || 'text-primary'}`}>{value}</p>
                            <p className="text-sm uppercase tracking-widest text-foreground/60 font-bold">{label}</p>
                          </div>
                        )
                      })}
                    </section>
                  )}

                </div>
              ) : (
                <div className="glass-panel p-16 rounded-[3rem] text-center">
                  <p className="text-2xl text-foreground/60 font-medium">Case study details are currently being updated.</p>
                </div>
              )}
              
              {/* Project Links / Footer */}
              <div className="mt-32 pt-16 border-t border-white/10 flex flex-col items-center text-center">
                <h3 className="text-3xl font-black mb-10">Explore the Project</h3>
                
                <div className="flex flex-wrap justify-center gap-6">
                  {(project?.github || project?.demo || project?.video || project?.pdf || project?.poster) ? (
                    <>
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer" className="px-10 py-5 rounded-full bg-primary text-white font-bold hover:bg-secondary transition-all shadow-[0_10px_30px_rgba(37,99,235,0.4)] hover:shadow-[0_15px_40px_rgba(37,99,235,0.6)] flex items-center space-x-3 group text-lg hover:-translate-y-1">
                          <ExternalLink size={24} className="group-hover:rotate-12 transition-transform" />
                          <span>View Live Demo</span>
                        </a>
                      )}
                      {project.video && (
                        <a href={project.video} target="_blank" rel="noreferrer" className="px-10 py-5 rounded-full glass-panel hover:bg-white/10 font-bold transition-all flex items-center space-x-3 group text-lg hover:-translate-y-1 text-rose-500 hover:shadow-[0_10px_30px_rgba(244,63,94,0.25)]">
                          <Play size={24} className="group-hover:scale-110 transition-transform" />
                          <span>Watch Video</span>
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="px-10 py-5 rounded-full glass-panel hover:bg-white/10 font-bold transition-all flex items-center space-x-3 text-lg hover:-translate-y-1">
                          <Github size={24} className="group-hover:scale-110 transition-transform" />
                          <span>Source Code</span>
                        </a>
                      )}
                      {project.pdf && (
                        <a href={project.pdf} target="_blank" rel="noreferrer" className="px-10 py-5 rounded-full glass-panel hover:bg-white/10 font-bold transition-all flex items-center space-x-3 text-lg hover:-translate-y-1 text-blue-400">
                          <FileText size={24} className="group-hover:-translate-y-1 transition-transform" />
                          <span>View Document</span>
                        </a>
                      )}
                      {project.poster && (
                        <a href={project.poster} target="_blank" rel="noreferrer" className="px-10 py-5 rounded-full glass-panel hover:bg-white/10 font-bold transition-all flex items-center space-x-3 text-lg hover:-translate-y-1 text-purple-400">
                          <ImageIcon size={24} className="group-hover:scale-110 transition-transform" />
                          <span>View Poster</span>
                        </a>
                      )}
                    </>
                  ) : (
                     <span className="px-8 py-4 rounded-full bg-white/5 text-foreground/40 font-medium">
                       Links unavailable
                     </span>
                  )}
                </div>
              </div>

            </motion.div>
          </div>
        </main>
        
        <Footer />
      </AuroraBackground>
    </>
  )
}
