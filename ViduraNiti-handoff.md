# ViduraNiti handoff (December 2026)

Paste or add this file to the new chat (or to the Project's files), together with `viduraniti-files.zip`.
Start the new chat with: "Continue ViduraNiti from the handoff. Read it first."

## Project

ViduraNiti: study site for CBSE Classes 1-10, NEP 2020 textbooks. Astro static site. Pages are built from data files
in `src/data/{class}/{subject}/{book}/...`. Dark/light themes, saffron/indigo UI, fonts Literata (body) and Inter (UI).
The older feature spec is in the Project file `ViduraNiti-features.md`.

## Working rules (the owner's preferences)

- Deliver complete files, not patches. Say where each file goes.
- Confirm scope before building. Ask at most one short question.
- Keep chat replies short. Put detail in files.
- The owner often works from a phone and cannot test; code is written untested and syntax-checked only with esbuild.
- Voice-dictated messages may contain Hindi background noise: ignore it unless asked to switch language.
- Never use a `<nav>` tag in components (global.css styles every `<nav>` as the fixed top bar).

## What is built (all untested in a browser by Claude)

Right-side taskbar (desktop rail, bottom-right button + popup on mobile) with tools that register themselves.

| Area | Files |
|---|---|
| Taskbar shell, panel, mobile mode bar, all shared CSS | `src/components/Taskbar.astro` |
| Settings store, tool registry (`registerTool`, scopes `all` / `solutions` / `reading`) | `src/lib/taskbar.ts` |
| Zen mode, Contents, Hide answers, Show full question, Reading ruler, Doubts, Resume | `src/lib/studytools.ts` |
| Focus timer, Music (Spotify/YouTube link) | `src/lib/focus.ts` |
| Read aloud: sentence/half-sentence parts, repeats, pauses, voice commands, pronunciation fixes, device or ElevenLabs voice | `src/lib/readaloud.ts`, `src/lib/eleven.ts` |
| Export to PDF (print of a cloned page, no header/footer, optional margins) | `src/lib/exportpdf.ts` |
| Reading styles: themes, Scratch-like style blocks, custom CSS | `src/lib/readstyle.ts` |
| Resizable taskbar, panel, sidebar, reading width, music card (+ sliders) | `src/lib/resize.ts` |
| Image alignment left/center/right | `src/lib/imagealign.ts` |
| Settings page (`/settings`) | `src/pages/settings.astro`, `src/lib/settingsPage.ts` |
| Reader (`/reader`): open or paste a .md file, all taskbar tools work | `src/pages/reader.astro`, `src/lib/reader.ts` |
| DOM and storage helpers | `src/lib/dom.ts` |
| Answer display: default hides word box and question tables; answers use blue `--ans` | `public/global.css`, `QA.astro`, `SolutionsPage.astro`, `qa/Table.astro`, `qa/Match.astro`, `qa/Order.astro` |
| Layout with breadcrumb dropdowns and the Taskbar | `src/layouts/BaseLayout.astro` |
| Home page with a Reader button | `src/pages/index.astro` |
| Rename `/ncert` to `/solutions`, tidy the stray about file (PowerShell) | `rename-ncert-to-solutions.ps1` |

How tools work: a module calls `registerTool({ id, label, icon, scope, order, toggle?, onClick?, panel? })`.
`Taskbar.astro` renders them. `panel(el)` fills the side panel. Scope `reading` means any page with
`<main class="chapter-main">` (lessons and the Reader); `solutions` means a page with `.solutions-body`.
`Taskbar.astro` imports every module under `src/lib`.

Browser storage keys: `vn-theme`, `vn-settings`, `vn-ui`, `vn-style`, `vn-sizes`, `vn-ra`, `vn-export`, `vn-images`,
`vn-music`, `vn-timer`, `vn-doubts`, `vn-last`, `vn-reader-doc`, `vn-map-feats`, and keys `vn-gemini-key`,
`vn-gemini-model`, `vn-elevenlabs-key`.

## Decisions made

- Zen mode is a clickable button (no shortcut); the answer-mode bar stays; on phones the mode bar lives in the taskbar.
- Copy button copies the answer as Markdown (answer source is in `data-md`).
- Read aloud default parts: a sentence, or half if long. Roman numerals read as words. Voice commands: continue/next, repeat, previous, pause, play (mic only on while waiting or paused).
- ElevenLabs: the free plan cannot use Voice Library voices through the API (confirmed by an error from ElevenLabs). Indian English via ElevenLabs needs a paid plan; free routes are device voices (Edge "Neerja"/"Prabhat" natural voices, Android Google English India).
- Dropped ideas: daily streak and goal, revision queue.
- Top-level pages after the rename: `/solutions` (was `/ncert`), `/reader`, `/settings`, `/about` (outside the section).

## Open items

1. **Step 5: compare view** (Default / Quick / Detailed / Beyond Syllabus side by side). Needs the Gemini API-key answer modes first (Quick, Detailed, Beyond Syllabus; currently disabled buttons in `SolutionsPage.astro`). Key and model are stored in `vn-gemini-key` / `vn-gemini-model` (set on the Settings page).
2. Detailed mode should also switch on "show full question" once it exists.
3. Style blocks can only be reordered with arrows (no drag).
4. Zen mode does not yet hide every chrome element on textbook pages.
5. Run the rename script (`-DryRun` first) if not done; then add the redirects line it prints to `astro.config.mjs`.
6. Everything above is untested in a browser. If something looks wrong, ask for a screenshot of the page and the browser console.

## Known uncertainties

- ElevenLabs calls from the browser (CORS) were not confirmed.
- Speech recognition ("say continue") does not work in Firefox.
- A pasted Voice ID from the Voice Library fails on the free plan.
