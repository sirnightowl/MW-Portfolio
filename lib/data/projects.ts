import { Project } from '../types'

// Year identifies the reviewed case-study edition, not a launch date.
export const projects: Project[] = [
  {
    "id": "sendadvisor",
    "title": "SENDadvisor",
    "description": "Helping families in England find SEND services, days out, education, and official council information in one directory.",
    "longDescription": "A directory for families looking for SEND-related places, services, education, and guidance in England. Search, category filters, and council pages connect the directory to official information. This case study examines the implemented interface and candidate-review tooling.",
    "image": "/images/projects/sendadvisor-case-study/home-with-header.webp",
    "technologies": [
      "Next.js",
      "TypeScript",
      "Cloudflare Workers",
      "OpenNext",
      "Cloudflare D1",
      "Tailwind CSS"
    ],
    "category": "Full Stack",
    "liveUrl": "https://www.sendadvisor.co.uk",
    "featured": true,
    "year": 2026,
    "status": "Live product",
    "isLive": true,
    "leadMetric": "Search, council information, and a separate candidate-review workflow",
    "summary": {
      "problem": "Families need a clear starting point across different kinds of SEND information.",
      "decision": "Separate the kind of help from the search query, and keep location and official sources in view.",
      "delivered": "A live directory with search, category filters, guidance, and council pages. Coverage remains incomplete."
    },
    "role": "Product and interface design, front-end development, and candidate-review tooling.",
    "challenge": "The product needs to organise several kinds of information: places to visit, specialist services, schools, guidance, and official council destinations. Search and browsing need distinct routes, while missing fields and uneven directory coverage need to remain visible rather than imply completeness.",
    "challengeTitle": "Give different needs a clear starting point.",
    "approach": "The homepage separates search scope, keyword, and location. The days-out route reads category, feature, location, sorting, and view parameters. Council pages bring official links, available contacts, and related directory results into a shared template. Behind the public site, a local audit server stores candidate-review state; approved candidates feed a separate go-live diff script with postcode and authority checks.",
    "approachTitle": "Connect the interface to inspectable data boundaries.",
    "outcome": "The live site provides search, filtered directory views, guidance routes, and council-information pages. The repository contains candidate-review, publication-preparation, backup, and restore tooling. These are implemented capabilities; no task-completion improvement, complete data coverage, recurring restore-drill record, or research finding is claimed here.",
    "outcomeTitle": "A live directory with explicit limits.",
    "highlights": [
      "Search scope, keyword, and location inputs",
      "Category and feature filters on the days-out route",
      "Council templates with conditional official links and contacts",
      "Separate candidate-review state and approved-batch export",
      "Postcode and authority checks in publication preparation"
    ],
    "cardStyle": {
      "bg": "bg-sky",
      "text": "text-ink",
      "textMuted": "text-ink/60",
      "textDescription": "text-ink/75",
      "border": "border-ink",
      "shadow": "shadow-[8px_10px_0_#1f1f1d]"
    },
    "imageAlt": "SENDadvisor homepage with its logo, navigation and directory search",
    "reviewedAt": "2026-10-19"
  },
  {
    "id": "horrorometer",
    "title": "Horrorometer",
    "description": "A home for horror discovery, with a browsable catalogue, title details, and reviews.",
    "longDescription": "A horror-focused catalogue and review platform for movies, TV, and books. This case study follows the public movie catalogue, a title page, and the signed-out review handoff, alongside the inspected review form and API contract.",
    "image": "/images/projects/horrorometer-case-study/catalogue-with-header.webp",
    "technologies": [
      "Next.js",
      "TypeScript",
      "Zod",
      "Cloudflare Workers",
      "OpenNext",
      "Drizzle ORM"
    ],
    "category": "Full Stack",
    "liveUrl": "https://www.horrorometer.com",
    "featured": true,
    "year": 2026,
    "status": "Live product",
    "isLive": true,
    "leadMetric": "Public discovery · Title context · Review inputs",
    "summary": {
      "problem": "People need to explore horror titles and understand what they are reviewing.",
      "decision": "Connect catalogue controls to clear title pages, then make the sign-in step explicit before reviewing.",
      "delivered": "A live catalogue and review platform. This case study documents its public flow and review implementation."
    },
    "role": "Product design and implementation across catalogue interfaces, review inputs, API integrations, and device authorisation.",
    "challenge": "Browsing a catalogue, understanding a title, and contributing a review are different tasks. The interface needs clear discovery controls and title context before an account-specific action. Its rating controls also need to be described accurately: the public summary, review form, and API schema are separate parts of the implementation.",
    "challengeTitle": "Make discovery and review intent clear.",
    "approach": "The movie route reads filter and sorting parameters; the client updates query state and requests catalogue data. The shared title interface brings artwork, metadata, credits, a rating summary, and library actions together. For a signed-out visitor, Write Review opens sign-in with the title path in a redirect parameter. The inspected review form collects an overall score, title, text, and spoiler flag. The review API validates requests with a schema that also retains optional genre-specific fields.",
    "approachTitle": "Trace the public flow into its implementation.",
    "outcome": "The live site provides a public catalogue, title pages, and a sign-in handoff for review writing. The inspected source defines overall reviews, optional API rating dimensions, catalogue failure states, and device-authorisation logic. These are implementation observations, not measured improvements in discovery, completed sign-in tests, or production reliability guarantees.",
    "outcomeTitle": "A live catalogue with inspectable review boundaries.",
    "highlights": [
      "Movie browsing controls and URL-based filter state",
      "Public title pages with metadata and rating summaries",
      "Signed-out review action leading to authentication",
      "Overall review score, text, and spoiler flag in the inspected form",
      "Optional genre dimensions retained in the review API schema"
    ],
    "cardStyle": {
      "bg": "bg-ink",
      "text": "text-paper",
      "textMuted": "text-paper/60",
      "textDescription": "text-paper/75",
      "border": "border-paper",
      "shadow": "shadow-[8px_10px_0_#fffaf2]"
    },
    "reviewedAt": "2026-10-19",
    "imageAlt": "Horrorometer movie catalogue with its logo, search header, browsing controls and poster grid"
  },
  {
    "id": "lush-svg",
    "title": "Lush SVG",
    "description": "A creative studio for finding, customising, and exporting SVG backgrounds and website elements.",
    "longDescription": "A browser-based SVG studio bringing backgrounds, website elements, illustrations and decorative accents into an editable catalogue. This case study follows the public studio, a mesh-gradient collection and its editor, alongside the inspected filtering, URL state and export implementation.",
    "image": "/images/projects/lush-svg-case-study/studio.webp",
    "imageAlt": "Lush SVG studio homepage with its logo, navigation, search and background collection previews",
    "technologies": [
      "JavaScript",
      "SVG",
      "CSS",
      "Cloudflare Workers"
    ],
    "category": "Creative Tools",
    "liveUrl": "https://svg.snowl.uk/",
    "featured": true,
    "year": 2026,
    "reviewedAt": "2026-10-19",
    "status": "Live product",
    "isLive": true,
    "leadMetric": "Collection browsing · Editable artwork · SVG and CSS output",
    "summary": {
      "problem": "A visual catalogue needs a clear path from finding an asset to making it your own.",
      "decision": "Keep the selected collection visible and bring the artwork preview together with its editing controls.",
      "delivered": "A live SVG studio with collection filters, editable artwork, shareable design links, and SVG and CSS output."
    },
    "role": "Interface design and front-end development across catalogue browsing, SVG customisation and export tooling.",
    "challenge": "A catalogue of visual assets needs more than a grid: people need a starting point, a visible selection scope, and a way to adapt a design to their own palette and layout. Browsing, editing and choosing an output format are distinct tasks that the studio needs to connect.",
    "challengeTitle": "Turn a visual catalogue into an editable starting point.",
    "approach": "The studio groups assets by intended use, then exposes search and collection filters. The editor places a preview beside grouped controls. Shared modules serialise filters and versioned editor settings into URLs, while SVG generators and export helpers prepare artwork and usage-specific CSS. Static assets are served through Cloudflare Workers.",
    "approachTitle": "Carry a design from collection to customisation.",
    "outcome": "The public studio provides collection browsing, editable previews and export controls. The inspected source contains URL-based filter and editor state, SVG and CSS output helpers, and a separate maker for imported motifs. These are observed and implemented capabilities, without claiming measured workflow improvements, public adoption or successful integration of every exported design.",
    "outcomeTitle": "A live creative tool with inspectable building blocks.",
    "highlights": [
      "Collections organised by intended use",
      "Search and URL-based filter state",
      "Preview with grouped colour and detail controls",
      "Stable design links with versioned settings",
      "SVG download and CSS export helpers"
    ],
    "cardStyle": {
      "bg": "bg-butter",
      "text": "text-ink",
      "textMuted": "text-ink/60",
      "textDescription": "text-ink/75",
      "border": "border-ink",
      "shadow": "shadow-[8px_10px_0_#1f1f1d]"
    }
  },
  {
    "id": "kanaboards",
    "title": "Kanaboards",
    "description": "An unreleased planning workspace connecting shared board assignments to coding agents running in a local checkout.",
    "longDescription": "An unreleased planning workspace in development. This case study examines its board, card detail and hierarchy interfaces using the built-in local sample workspace, then traces the separate MCP assignment and local-runner implementation.",
    "image": "/images/projects/kanaboards-case-study/board.webp",
    "imageAlt": "Kanaboards unreleased local sample workspace with workflow columns and priority-labelled cards",
    "technologies": [
      "SolidJS",
      "TypeScript",
      "MCP",
      "Cloudflare D1",
      "Cloudflare Workers",
      "Node.js"
    ],
    "category": "Full Stack",
    "featured": true,
    "year": 2026,
    "status": "Unreleased",
    "isLive": false,
    "leadMetric": "Unreleased · Board context, parent relationships and local runners",
    "summary": {
      "problem": "A task needs to retain its project context when work moves between a shared board and a local coding agent.",
      "decision": "Connect board assignments and parent relationships to a separate local runner contract.",
      "delivered": "An unreleased planning workspace and runner integration in development. Screenshots use bundled sample data."
    },
    "role": "Product design, full-stack development, and agent workflow implementation.",
    "challenge": "A planning workspace needs to distinguish workflow status, card context and parent relationships. Connecting that work to a coding agent introduces another boundary: a board assignment and a running local process are different states, with repository and branch context to check before execution.",
    "challengeTitle": "Connect the shape of the work to its execution.",
    "approach": "MCP definitions describe operations and input schemas; server handlers check assignment state before accepting changes. The local daemon polls and claims work, checks repository and branch context, selects a runner, and sends heartbeats. The registry resolves an explicit CLI choice, an environment setting, or an assignment hint before falling back to its default runner.",
    "approachTitle": "Define the contract between the board and the runner.",
    "outcome": "Kanaboards remains unreleased. Its repository contains typed tool definitions, assignment handlers, a local execution daemon, and adapters for OpenCode, Codex, and Claude. This demonstrates an implementation in development, without claiming public adoption, measured productivity gains, or reliability across every environment.",
    "outcomeTitle": "An integration in development, ahead of public release.",
    "highlights": [
      "MCP tool definitions with input schemas and tier metadata",
      "Assignment state checks in server handlers",
      "Local repository and branch checks before execution",
      "OpenCode, Codex, and Claude runner adapters",
      "Heartbeat and progress reporting in the local daemon"
    ],
    "cardStyle": {
      "bg": "bg-sage",
      "text": "text-ink",
      "textMuted": "text-ink/60",
      "textDescription": "text-ink/75",
      "border": "border-ink",
      "shadow": "shadow-[8px_10px_0_#1f1f1d]"
    },
    "reviewedAt": "2026-10-19"
  },
  {
    "id": "stay-with-me-ocean-floor",
    "title": "Stay With Me: Ocean Floor",
    "previewUrl": "https://staywithme.snowl.uk/",
    "description": "Mara is trapped 412 metres below the surface. In this unreleased horror game, you reply to her messages in real time and search camera feeds to help her find a way out.",
    "longDescription": "An unreleased narrative horror game built with React Native and Expo. This case study follows its title screen, opening conversation with Mara, and recovered-camera archive in the local web build, alongside the story engine and platform adapters.",
    "image": "/images/projects/deep-sea-case-study/title.webp",
    "imageAlt": "Stay With Me: Ocean Floor title screen showing the Halcyon habitat underwater",
    "imagePosition": "center 78%",
    "gallery": [
      {
        "src": "/images/projects/stay-with-me-moon-pool.webp",
        "alt": "Halcyon’s moon pool with a submersible, safety rails, and the dark ocean beyond its observation window",
        "caption": "The moon pool: one of Halcyon’s recovered camera views."
      },
      {
        "src": "/images/projects/stay-with-me-service-gallery.webp",
        "alt": "A flooded service corridor with amber emergency lights and a trailing cable disappearing into the water",
        "caption": "The service gallery: environmental storytelling through recovered footage."
      }
    ],
    "technologies": [
      "TypeScript",
      "React Native",
      "Expo",
      "AsyncStorage",
      "Local notifications"
    ],
    "category": "Game Design",
    "featured": true,
    "year": 2026,
    "status": "Unreleased",
    "isLive": false,
    "leadMetric": "Unreleased game · Story engine, recovered material, and mobile integrations",
    "summary": {
      "problem": "A message-based horror story needs coherent progression across its conversation and recovered material.",
      "decision": "I kept the conversation on screen and put recovered images in an archive so players can revisit clues without scrolling back through messages.",
      "delivered": "An unreleased narrative game. The browser captures show its opening sequence and first recovered camera frame."
    },
    "role": "Narrative interface design and implementation across story rules, the archive, and mobile integrations.",
    "challenge": "The story needs to manage conditional messages and choices while keeping engine rules separate from device effects. Recovered material also needs a persistent place outside the active conversation. Whether the pacing creates suspense or the choices feel consequential requires playtesting beyond source inspection.",
    "challengeTitle": "Separate story progression from device behaviour.",
    "approach": "The engine accepts state, timestamped actions, story content, and a random-number source, then returns the next state and effect descriptions. Native code handles notification scheduling; the browser notification module is deliberately a no-op. The mobile archive stores recovered logs, camera items, and codas locally, with checks to avoid duplicate IDs. Content-validation tests include missing references, duplicate IDs, unknown flags, and invalid targets.",
    "approachTitle": "Typed story rules, platform effects, and a separate archive.",
    "outcome": "The unreleased repository contains a story engine, authored content, camera and archive interfaces, local persistence, and native-notification integration. Validation cases check specific content-structure errors. This is not a claim of complete path coverage, verified background delivery on every device, or demonstrated player reactions. Public release is still ahead.",
    "outcomeTitle": "An unreleased narrative game with inspectable building blocks.",
    "highlights": [
      "Conditional messages and choices in typed story content",
      "Engine returns state changes and effect descriptions",
      "Separate native and browser notification implementations",
      "Locally persisted logs, camera items, and codas",
      "Validation cases for story references, IDs, flags, and targets"
    ],
    "cardStyle": {
      "bg": "bg-ink",
      "text": "text-paper",
      "textMuted": "text-paper/60",
      "textDescription": "text-paper/75",
      "border": "border-paper",
      "shadow": "shadow-[8px_10px_0_#1f1f1d]"
    },
    "reviewedAt": "2026-10-19"
  }
]
