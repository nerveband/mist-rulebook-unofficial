# Changelog

## 2026-12-16: Interactivity, retheme, and stack upgrade
- Practice Tools page (`/tools/`): competition planner (one pick per category, sports rule, early-submission list, share link), Public Forum round timer, practice speech timer with grace windows, and a 2027 Quiz Bowl scorer. Timers are embedded on Debate, Extemp Speaking, Original Oratory, and Spoken Word; the scorer on Quiz Bowl.
- Retheme to the official 2027 art ("The Oath of Time"): coral, stone, and paper palette, Source Serif 4 headings, full-frame theme artwork in the hero, new OG image, artwork credit.
- Flowcharts updated for 2027 Debate, Math Olympics, and Improv; new charts for Quiz Bowl and STEM Symposium.
- Nationals wording: the 2027 rulebook covers regionals and Nationals; anything not changed stays the same.
- Upgraded Astro 5 → 7 and Starlight 0.37 → 0.43, plus plugins. Astro 7 keeps the `unified` Markdown processor so the mermaid plugin runs. Sidebar autogenerate groups use the new `items` form. Removed `starlight-sidebar-swipe` (its 0.4 CSS left the closed mobile menu drawn behind the page). Node 24 pinned via `.nvmrc`.
- Sticky banner now reserves its exact height, so it never covers page content, the footer, the scroll-to-top button, or the mobile menu. Mobile banner is a single compact row.
- About page (`/about/`) with Ashraf Ali's portrait, MIST background, and why the site exists. Linked from the sidebar and the home page footer line.
- Fixed a 72px gap above page titles on phones (banner padding was applied to the hidden right sidebar).
- Every practice tool saves its state on the device (text, picks, timers mid-speech, debate setup, Quiz Bowl teams and settings) and restores it after a reload or crash. Each tool has a Start over button, and the tools hub has a clear-all button.
- Practice tools split into their own pages under /tools/, with a tool hub, pill links between tools, and a sidebar group. Dropdowns replaced with tap targets and steppers. Competition planner removed.
- New tools: word-count checker (2027 limits, essay counting rule, Oratory quoted-material count), early-submission deadlines and calendar file in the planner, Knowledge Test reading plan, Public Forum coin toss and resolution draw (rule 16) feeding the round timer, Quiz Bowl buzzer with lockout and 10-second answer clock inside the scorer. Embedded on Debate, Knowledge Test Books, Prepared Essay, Poetry, and Original Oratory.
- Debate topics: flagged the conflict between MIST's rulebook page (topics may repeat across rounds) and rule 15 (one resolution per tournament).
- Copy and UI cleanup against the LLM UI smells checklist: plain one-line competition intros instead of hype blurbs, specific callout titles instead of "Important"/"Note"/"Pro Tip", no emoji, no pep-talk closers, no spaced-hyphen dashes, home page cards replaced with scannable lists, redundant sidebar badges and default "In-Person" badges removed, tool headings no longer repeat the page headings.
- Mobile touch targets of at least 44px (menu button, sidebar and on-page links), small text raised to 15px.

## 2026-12-16: MIST 2027 update (review branch `mist-2027-rulebook`)
- Season, theme ("The Oath of Time"), and metadata moved to 2027. See `website/src/consts.ts`.
- Rewritten from the official 2027 rulebook (released Nov 25, 2026): Knowledge and Qur'an, all arts (shared 2027 ballot), writing and oratory, Public Forum debate, Math Olympics, Quiz Bowl, Improv, group projects (STEM Symposium replaces Science Fair, Humanitarian Service closed), Basketball.
- New pages: What's New in 2027, Who Can Participate (from getmistified.com), 2027 Quiz Bowl topics, 2027 knowledge test books, 2027 debate resolutions.
- 2026 material kept under `/archive/2026/` (noindex, excluded from search, banner on every page). Old URLs such as `/debate-topics/`, `/changes/2026/`, `/regions/nashville/*`, and old Quiz Bowl topic URLs redirect or point to current guidance.
- Nashville volleyball and soccer pilots moved to the archive, marked unconfirmed for 2027.
- Official PDFs are linked, not mirrored. 2026 PDFs remain in `website/public/pdfs/` for the archive.

## 2026-01-06 18:33 EST
- PDFs last updated today at 2026-01-06 18:33 EST.
- Markdown extracted and cleaned.
- Moved docs to `docs/pdfs` and `docs/mds`.
