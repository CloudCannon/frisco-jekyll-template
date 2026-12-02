# Vi's website redesign: handoff

Status as of 2026-12-02. The redesign is the **homepage** of havido.github.io. It went in through the `launch` branch (pull request into `main`).
These notes and the tools live in `_redesign/`. Jekyll doesn't publish folders whose names start with `_`, so they stay in the repo without going on the site.
Read this first, then open `index.html` and `room/index.html`. They are single-file pages with no build step.

## 1. The goal

A personal site for **Vi Do** (she/her). She is a UBC Computer Science student, graduating December 2027, with internships at Sanofi, Mercury, Mastercard and Wealthsimple, and incoming roles at HubSpot and NVIDIA in 2027. She is Vietnamese and into hiking, climbing, biking, music, blogging and Arduino.

The site has two parts:

1. **Front page for recruiters.** It should be minimal, black and white, with sleek type and smooth UI transitions, inspired by apple.com.
2. **"About me" behind a door.** A button leads through a door into a **first-person 3D room**. Each object in the room is a hobby you can walk up to and touch, and a hand reaches out to touch it. Footsteps are simulated, and objects must be easy to add or remove in config. The room is painted to look like an oil painting: Arcane-like, with warm orange light and blue shadows.

The portfolio stays black and white so that **the room is the first real color a visitor sees**.

## 2. What's where

| Path | What it is |
|---|---|
| `index.html` | **The homepage**: the "Pro" front page. Translucent cards over a **real North Shore topo map** with a summit easter egg, Vi's experience, and a time machine to the 2025 site. |
| `room/index.html` | **The 3D room**. It also contains an older portfolio view and a hallway (see section 5). `room/#door` opens the hallway and `room/#room` opens the room. |
| `ViDo_Resume.pdf` | Vi's résumé (November 2026, new-grad version). Linked from Resume in the nav, the phone menu and the footer. |
| `2025/` | A **frozen static build of the 2025 site** (the Jekyll site with the bucket list homepage and the blog). The time machine links here. Every page has a "Back to the present" link. **Don't edit it by hand**; see "Rebuilding /2025/" in section 9. |
| `_redesign/HANDOFF.md` | This file. |
| `_redesign/explorations/front-options.html` | The three front-page directions Vi chose from (Keynote, Pro, Bento). Kept for reference only. |
| `_redesign/tools/` | `fetch_dem.py` (elevation image), `peaks.py` (summit list), `freeze_2025.py` (rebuilds `/2025/`). |
| everything else | The 2025 Jekyll site's source (`_layouts`, `_posts`, `_sass`, `blog/`, `about.html`, ...). It still builds `/blog/` and `/about/`, which are live but no longer linked from the homepage. |

The pages were first published as claude.ai Artifacts. Those links are **private** (only Vi can open them), so the repo copies point at each other instead.
- Front page: https://claude.ai/artifact/2JpicGcmrqHp6q9Pc3oBG4 (version 36 = `index.html`)
- Options: https://claude.ai/artifact/MVf724nrZaZJLErtzVtDz8
- Room: https://claude.ai/artifact/SG7etE6KKjSk8LHKEZVjwy. Its version history also holds the older room styles: v1 side-scroller, v3 ink, v4 dither.

**How the repo copies differ from the artifacts:**
- Each page was wrapped as a normal HTML document (doctype, `lang="en"`, the `<title>`/fonts/CSS moved into `<head>`).
- The claude.ai-only meta tag was removed.
- `ROOM_URL` points to `room/#door` instead of the claude.ai link.
- The time machine's 2025 entry points to `/2025/` (the artifact points to havido.github.io).

**Lost sources.** The room used to be built from ~13 part files with `cat` (`a-head.html`, `b-hall.html`, `c-*.html`, `d-*.html`, `e-*.html`, `f-three1/2/3.html`, `f-post.html`). Those lived in a temporary scratch folder that has since been wiped. **`room/index.html` is now the source of truth.** Edit it directly, or split it again if that helps.

**Serving.** GitHub Pages runs Jekyll. `index.html`, `room/` and `2025/` have no front matter, so they are copied as-is with no Liquid processing.

## 3. How we got here (decisions and why)

**Room art style (in order):**
1. Arcane-like oil painting: orange light, blue shadows.
2. Then the look from the Unreal forum thread "The best stylized filter I've ever implemented" (https://forums.unrealengine.com/t/the-best-stylized-filter-ive-ever-implemented/150645). That means an anisotropic Kuwahara filter with temporal dithering, normal-based orientation and vibrance.
3. Vi said the Kuwahara output looked like "patches of color swatches". Kuwahara removes texture but adds no paint material, so I added an **oil layer**:
   - bristle streaks are drawn along the brush direction from world-anchored noise;
   - the streaks become height, which is lit as impasto with a little specular.
4. Vi felt "details were lost" and guessed the room had too many polygons. **Polygon count was not the cause** (the room is ~59.5k triangles). The cause was one fixed brush size plus haze. The fix was an **adaptive brush**: smaller strokes where there is detail, bigger ones in flat areas.
5. Vi asked how to reach Disney/Pixar quality. Advice given:
   - the shader is no longer the bottleneck; **models are**;
   - build or buy real models in Blender with bevels, baked AO/lighting and hand-painted or PBR textures;
   - load them as glTF.

   SSAO and a glTF loader were offered but not built.

**Front page (in order):**
1. Vi asked for "more minimalistic, mostly black-white, sleek typography, cooler UI transitions, inspired by Apple's front page", and for options. I built three on one page (`explorations/front-options.html`):
   - **Keynote:** Apple product-page pacing. The name docks into the nav, the intro lights up word by word, experience is a pinned horizontal scroll, and About opens with a circle reveal.
   - **Pro:** cinematic, Geist/Geist Mono, a rolling odometer year, a spec-sheet skills list and invert-wipe rows. About opens like a door (the screen goes dark, then a crack of light).
   - **Bento:** a tile grid where each tile grows into a page.
2. **Vi picked Pro.** She then asked for:
   - an interactive black-and-white background pattern that turns orange under the mouse;
   - email, GitHub and LinkedIn icons next to or under the name.
3. I built three patterns (Topo, Dots, Type). **Vi picked Topo** (topographic contour lines, a nod to hiking), so the others were removed.
4. Vi said text was unreadable when the lit pattern ran behind it, and asked for "more card-like with some opacity". Every section is now a **translucent card**: 78% white in light mode, 72% near-black in dark.
   - A frosted blur was tried and rejected. It erased the effect inside cards, because a thin line blurred by 12px all but disappears.
   - With plain translucency, lit lines show through at about a fifth of their strength and the text stays readable.
5. Vi sent her real experience, teaching and projects, plus her public email and LinkedIn. They replaced every placeholder.
6. Vi asked for **orange in dark mode too**, so `--hot` is `#ff6a13` in both themes.
7. Experience cards: the year shows the **first card visible on screen**; each card shows its **company logo**, gray by default and in its real colors on hover, with the card highlighted.
8. Easter egg: the background became the **real Vancouver North Shore topography**, and clicking a summit names it in a bottom bar (section 4). Contours were thinned from every 50 m to every 80 m.
9. A round of edits from Vi's notes: status "Open to New Grad SWE opportunities", sun/moon theme icon, nav with a sliding pill and a phone menu, Tech specs removed, kicker "Software Engineer", NVIDIA/HubSpot as incoming with "Coming soon!", countries on every location.
10. **Résumé:** `ViDo_Resume.pdf` is linked as Resume. Its Devpost links were added to Stocker and VibeSense; ReMakeIt! was added from it (its link is a teammate's GitHub repo, as on the résumé).
11. **Work card descriptions:** Vi rejected two rounds of my team-description drafts and wrote her own two sentences per role. They are used as written. Wealthsimple is in the present tense ("Contributes…") while she is there; switch it to past tense after December 2026. Mercury's location is "Remote, Canada".
12. **Hero:** a four-line intro in Vi's words. The third line, "Next, I'll be interning at NVIDIA and HubSpot in 2027.", is built from the incoming roles. Coordinates were removed; the location is **Toronto, ON, Canada** with a live Toronto clock (EST/EDT).
13. **Section order:** Work Experience, Other involvements, Projects, Off the clock. The nav gained **"A cooler version"**, which scrolls to Off the clock. The nav pill keeps Work Experience lit through Other involvements, grows in and out at the top, and slides between links with no gaps.
14. **Teaching Assistant** moved into Work Experience as its own card, with the **UBC crest** (public domain, Wikimedia Commons) as a white crest on a **UBC Blue (#002145)** tile. All logos were made 25% bigger (a 55×35 box).
15. **Other involvements:** Vi wanted less explanation and smaller entries. I offered three layouts (tiles, ledger, trail); **she picked the trail**: a dashed line with a marker per role that turns orange on hover, the title sticky beside it, and the date range under the title. Descriptions are short (about 10 words), past tense. She added more roles: high school and summer volunteering in Ho Chi Minh City, UBCO, restaurant and boba jobs, and English teaching.
16. **Footer:** the Blog link was removed (the blog isn't ready). The map line reads "The map behind this page is the real Vancouver North Shore." The Mapzen and OpenStreetMap credits stay, because OSM's licence requires attribution.
17. **Small fixes:** the About me button's fill sweeps in from the left like the project rows; a project's award no longer disappears on hover (it was drawn in the same color as the hover fill).
18. **Projects:** Stocker, VibeSense ("Best Use of Presage"), ReMakeIt! (2nd place), PCB (Devpost link), LipSync, "Birthday game for boyfriend" (private, no link), Virtual Cookbook. Vi's Room is hidden for now.
19. **Time machine:** inspired by brittanychiang.com's "Click to time travel". I offered three designs (a clock with a list, a pixel hourglass, a rolling year); **Vi picked the rolling year** and asked how it handles several versions (section 4).
20. **Launch:** Vi's last edits to the 2025 site were committed (`d0e1ea1`), the 2025 site was frozen into `/2025/`, and the redesign moved to the root.
21. **The room is on hold.** Vi isn't satisfied with it yet, so `ROOM_READY = false`: the About me button, and any link into the room, shows a "Coming soon!" bubble instead of opening it. `room/` is still deployed but nothing links to it. Set `ROOM_READY = true` to bring it back.
22. **Tab title and icon.** The tab title is "Vi Do", and the tab icon is an orange mountain range (two rugged ridges with snowy summits), inlined in `<head>` as an SVG with a 32px PNG fallback for browsers without SVG tab icons. Vi tried green as the page accent too, but kept orange.
23. **Phone type scale.** At 390px the desktop sizes read too big (the intro filled the first screen, a work description filled a whole screen). Below 640px the intro is 17px, work descriptions 16px, card titles 24px, section titles 30px, project titles 21px and trail text 14–17px; the page is about 14% shorter on a phone. Below 760px the pinned year strip is solid with a blur, so text no longer shows through it.
24. **Trail markers follow the scroll on phones.** Phones have no hover, so below 760px (and on any touch-only screen) the `TRAIL` module lights the Other involvements marker of the role crossing 45% of the screen height, in the same orange as the desktop hover. Nothing is lit before the trail reaches that line or after it has passed.

## 4. Front page (`index.html`): how it works

**Look**
- **Colors** are CSS tokens on `:root`, with dark values in both `@media (prefers-color-scheme: dark)` and `:root[data-theme="dark"]`.
  - Light: `--bg #f5f5f7`, `--fg #1d1d1f`, cards `rgba(255,255,255,.78)`.
  - Dark: `--bg #000`, cards `rgba(22,22,24,.72)`.
  - The touch color `--hot` is `#ff6a13` (orange) in both themes. The status dot, `::selection`, the trail markers on hover and the map's summit pin also use it. Nothing else is colored except logos on hover.
- **Type:** Geist (300–600) and Geist Mono from Google Fonts.
- **Tab:** title "Vi Do"; an orange mountain-range icon inlined in `<head>` (SVG, plus a 32px PNG fallback).

**Sections**
1. **Nav:** a floating glass pill.
   - Contents: the `vi.do` wordmark; Resume, Work Experience, Projects and A cooler version; the status with a pulsing orange dot; a theme button (sun in light mode, moon in dark).
   - A solid pill slides to the hovered link and otherwise rests on the section in view (`NAV`). A link stays lit from the top of its section until the next linked section starts, so Work Experience covers Other involvements; at the very bottom the last visible section wins.
   - Below 1040px the links fold into a menu button that opens a dropdown card.
2. **Hero card:**
   - kicker, then a huge "Vi Do" whose letters sharpen in from a blur;
   - email, GitHub and LinkedIn icons beside the name. On hover the circle fills and the caption "decodes" into the handle. The email icon **copies** the address; it does not use a `mailto:` link.
   - the intro, one line per entry of `INTRO`, then the generated "Next, I'll be interning at…" line, then `OPEN_TO` in the brighter color;
   - location and a live clock (`America/Toronto`, with the short zone name).
3. **Work Experience:** a sticky card with an **odometer year**, next to one card per role.
   - The year shows the **first card visible on screen** (`P.pick()`, run on scroll, on resize and when the web fonts finish loading).
   - Each card shows its logo (`LOGOS{}`, inline SVG) on the right of the name row, grayscale at 42% opacity until the card is hovered. Touch screens give that look to the card at the top of the screen instead.
   - Black logo parts (Wealthsimple, Mercury, the Sanofi "s") use `currentColor`, so they turn white in dark mode. UBC is a fixed-color tile.
   - Logo sources: NVIDIA and HubSpot from Simple Icons, Mastercard from SVG Logos (both CC0); Wealthsimple, Mercury and Sanofi from their own websites; UBC's crest from Wikimedia Commons (public domain). Only path data and fill colors were kept.
4. **Other involvements** (`renderOthers()`): a card with the title and the date range on the left, and the trail on the right. Each stop shows dates, organization, role and a short description.
5. **Projects:** rows with the event and any award; hovering a linked row slides in a solid fill and shows ↗.
6. **Off the clock:** the "About me →" door button. While `ROOM_READY` is false it shows a "Coming soon!" bubble (`soon()`) instead of opening the door.
7. **Footer card:** links (GitHub, LinkedIn, Résumé, email), "Best viewed on a laptop" and the map credit.
8. **Time machine** (`TM`, `VERSIONS`): see below.

**Content** is all in constants at the top of the `<script>`:
- `ROOM_URL`, `ROOM_READY`, `EMAIL`, `GITHUB`, `LINKEDIN`, `RESUME_URL`, `STATUS`, `INTRO[]`, `OPEN_TO`, `ABOUT`, `WORK[]` (with `logo`, `year`, `incoming`), `OTHERS[]`, `PROJECTS[]`; further down, `LOGOS{}`, `VERSIONS[]` and `PEAKS`.
- Add `hidden: true` to any entry to take it off the page without deleting it (Vi's Room is hidden this way).
- `fmt()` renders `[text]` as a dashed placeholder chip.

**Time machine**
- A pill in the bottom right, "Time machine 2026 ↺", that fades in only once the visitor reaches the bottom of the page. It sits just above the easter-egg bar (`place()` measures the bar, and a `ResizeObserver` follows it when its hint wraps on phones). `.stack` has 150px of bottom padding to make room for it.
- The year is the current year. Hovering rolls it back, digit by digit, to the newest older version.
- `VERSIONS` lists older versions, newest first. **With one**, the pill is a link to it. **With several**, the pill opens an "Older versions" list; pointing at a row rolls the year to that version, and the list closes on an outside click, Esc, or scrolling away. To add a version, add a line.

**Topo background** (the `BG` module)
- The terrain is the **real Vancouver North Shore**. `DEM` holds a 384×240 elevation grid as an 8-bit grayscale PNG data URI (about 43 KB).
  - It covers 123.30–122.86° W and 49.29–49.47° N, from Mapzen Terrain Tiles.
  - It is smoothed with a 3×3 blur on load and fitted to the screen like `background-size: cover`, centered on Grouse Mountain (`fit`, `locate`, `project`).
  - `_redesign/tools/fetch_dem.py` rebuilds it.
- Contours come from marching squares on an 8px grid, every 80 m, with every 5th (400 m) drawn heavier as an index contour. The sea floor is clamped to -10 m, so the 0 m line is the coastline.
- The contours are stroked twice, into a base canvas (`--pat`, shown at `--pat-a` opacity) and a hidden "hot" canvas (`--hot`, thicker lines).
- A half-resolution mask is drawn each frame from a soft brush at the cursor (radius 120px; 90px on touch), a fading trail (1.1s) and ripple rings on click. Inside the touched box only, the page paints `--bg` over the base pattern and then the hot pattern clipped to the mask.
- The loop only runs while something is moving. About 0.9s after load, one automatic sweep across the name hints that the background is interactive.
- Theme changes recolor the existing canvases with `source-in` fills rather than redrawing them.

**Easter egg** (the `EG` module, the bottom bar and the `#eg-pin` marker)
- A slim bar is fixed to the bottom of the screen. **Right side:** the coordinates and elevation of the last click (any click that isn't on a link or button).
- **Summits:** `PEAKS` lists 95 named summits from OpenStreetMap (`_redesign/tools/peaks.py`). A click within 22px of one (34px on touch screens) shows its name, snaps the coordinates to its official position and height, and drops an orange ▲ pin.
- **Left side:** once the visitor reaches the bottom, "These lines are the real Vancouver North Shore mountains. Can you find a summit?", then a counter ("3 of 95 summits found"). On phones it says "Best viewed on a laptop" until then.
- **Mobile:** works by tapping, but the cards cover almost the full width. A "map mode" button is the suggested next step (section 8).

**Transitions**
- **Theme:** the View Transitions API, with a circle wiping out from the button.
- **About me:** a black veil, then a glowing line, then the "door" clip-path opens onto a gradient card in the room's colors. The card links to `room/#door`.

**Accessibility:** both themes and `prefers-reduced-motion` are handled, and every control has focus states and aria labels. The time machine is `inert` while hidden.

**Verified (headless Chrome):** both themes; the hover looks (forced with a class); the year rule; the nav pill at every section and gap; the trail and the time machine at desktop and a true 390px width with no horizontal overflow; summit clicks; the time machine's one-version and several-version states; the launch build served locally (section 9).
**Not yet verified:** a real mouse in Safari or Firefox, a real phone, and how the View Transitions fall back in browsers without them.

## 5. Room (`room/index.html`): how it works

**Views**
- The page has three views: `#portfolio` (an **older** portfolio, now redundant), `#door` (a painted hallway with "Vi's room / gõ cửa nha" on the door and a "xin chào" mat) and `#room` (first person).
- At boot, `location.hash` of `door` or `room` opens that view directly. **Visiting `/room/` with no hash shows the old portfolio view**, which still has placeholder content (`you@email.com`, a placeholder Résumé, a `#` LinkedIn). See section 7.
- Exits go back to the page's own portfolio view.

**Content and config** (plain JS objects near the top; the comments explain every field)
- `EXPERIENCE[]`: used by the old portfolio view.
- `ROOM = { w: 4, d: 5, h: 2.7, spawn, spawnYaw, reach }`: units are meters.
- `OBJECTS[]`: touchable hobbies. Fields: `id, name, hobby, model, pos [x,y,z], rot, blurb, list, tags, link {url,label} | {soon:true,label}`, and `action: 'exit' | 'theme'`. An object can also use `image` + `size` for a flat painted cut-out. **To add a hobby, copy a line. To remove one, delete its line.**
- Current objects: door, light switch, laptop, Arduino, notebook (blog), guitar, climbing shoes, mood board, bike, hiking pack, easel, nón lá, cat (`[Cat name]`), yarn, bread.
- `SCENERY[]`: things you can't touch. `MODELS{}`: each model is a function that builds its object from primitives.

**Engine**
- Three.js r128 from cdnjs. WASD/arrows to walk, drag or arrow keys to look, a joystick plus a Touch button on touch screens.
- A reticle with name labels, a painted SVG hand that reaches toward the target, and info panels. The HUD counts "Found x of 13". The light switch toggles day and night. Footsteps and sound are Web Audio, with a mute toggle.

**Post pipeline:** HDR render with depth → structure tensor → anisotropic Kuwahara with a detail-aware radius → temporal accumulation → OIL pass (bristle height, impasto light) → composite (bloom, vibrance, haze, split tone, paper, vignette). `LOOK` holds the day/night settings.

**Known gaps**
- Models are primitive-based. The biggest quality jump would come from real models (Blender, bevels, baked lighting, textures, glTF).
- The old portfolio view duplicates the homepage. The plan is to remove it, open the hallway by default, and send "Back" to `../`.

## 6. Content (as of 2026-12-02)

- **Work** (newest first): NVIDIA (incoming, Summer 2027, DGXC Storage), HubSpot (incoming, Spring 2027), Wealthsimple (Platform Experience), Mastercard (Event Framework), Mercury (Engineering Excellence, Remote, Canada), Sanofi (Data Analyst Intern, Smart Factory), University of British Columbia (Undergraduate Teaching Assistant, Computer Science, Jul 2024 – Apr 2025). NVIDIA and HubSpot show "Coming soon!".
- **Other involvements:** 13 roles from 2019 to 2026, newest first by end date.
- **Projects:** see section 3, item 18.
- **Her wording:** the intro, the work descriptions, the status, the kicker, "Off the clock" and most short descriptions.
- **Contact:** public email and LinkedIn in `EMAIL` and `LINKEDIN`; GitHub is `havido`. Only put contact details on the page that Vi confirms she wants public.

**Filled in by Claude** (confirm or replace):
- Norwood Morialta High School's location, "Adelaide, SA, Australia" (not shown on the page today).
- The tech tags on work cards and on ReMakeIt! and Virtual Cookbook (from her text and résumé).
- The Virtual Cookbook description (the résumé's "key tracker" wording didn't fit a cookbook).

**Known differences from the résumé:** VSA is "Event Coordinator" on the site and "Lead Event Coordinator" on the résumé; Sanofi's title differs ("Data Analyst Intern" vs "Data Analyst & Operations Intern"); Stocker's tech list differs.

**Advice given:** don't list declined or withdrawn offers (Notion, Tenstorrent, CIBC). Accepted incoming roles are fine.

## 7. Open decisions (ask Vi)

1. **The room:** on hold (`ROOM_READY = false`) until Vi is happy with it. Before turning it back on, decide what `/room/` with no hash should show; today it's the old placeholder portfolio.
2. **Old pages:** `/about/` and `/blog/` are still live from the Jekyll source but unlinked. The blog link returns when the blog is ready. The bucket list now lives only in `/2025/`.
3. **NVIDIA:** keep it visible, or hide it until the Summer 2027 decision is final?
4. **Mobile map mode** for the easter egg: build it or not?
5. **Résumé differences** (section 6) and the Birthday game's tech list.

## 8. Suggested next steps

1. Clean up the room page (section 7, item 1) and make "Back" go to `../`.
2. SEO and sharing basics on `index.html`: `<meta name="description">`, Open Graph/Twitter tags, a favicon, maybe a share image.
3. Test on a real phone and in Safari/Firefox.
4. Redesign the blog to match, then link it again.
5. Room quality, if wanted: real glTF models, SSAO, baked lighting.
6. Switch Wealthsimple's description to past tense after December 2026.

## 9. Working agreements for the next agent

**Git**
- **Commit or push only when Vi asks.** Work on a branch and open a pull request. **`main` is live**: merging deploys to havido.github.io within a minute or two.
- The repo is **public**. Anything pushed, even on a branch, is visible.

**Rebuilding /2025/** (only if the frozen copy must change)
- The 2025 site's last commit is `d0e1ea1`. Check it out somewhere temporary with `git worktree add --detach <dir> d0e1ea1`, then run `bundle exec jekyll build --baseurl /2025 -d <out>` there.
- Run `python3 _redesign/tools/freeze_2025.py <out> 2025` from the repo root. It removes `robots.txt` and `sitemap.xml`, rewrites the theme's few root links (post links and `/blog/`) to stay inside `/2025/`, and adds the "Back to the present" link to every page.

**Privacy**
- Only put contact details on the page that Vi confirms she wants public.
- Don't send her personal details to outside services.

**Code**
- Pages are self-contained HTML: inline CSS and JS, Google Fonts, scripts only from cdnjs. Keep it that way unless Vi wants a build step.
- Keep both themes (system preference plus the `data-theme` override), `prefers-reduced-motion`, visible focus, and a layout that works at phone width (≥16px side gutter, no horizontal scroll).

**Style**
- Black and white plus the single touch accent on the front page. Color belongs to the room.
- Copy is plain and specific, in Vi's slightly playful voice, without filler.

**Verification**
- Headless Chrome, for example:
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=1440,900 --virtual-time-budget=2500 --screenshot=out.png "file://$PWD/index.html"`
- To check the whole site as GitHub Pages will serve it: `bundle exec jekyll build -d <out>`, serve `<out>` with `python3 -m http.server`, and open `/`, `/2025/`, `/room/#door`, `/blog/` and `/ViDo_Resume.pdf`.
- Headless quirks:
  - Chrome won't make a window narrower than about 500px, so test phone widths inside a 390px `<iframe>`.
  - A screenshot taken after a scripted `scrollTo` can come out blank. To see the bottom of the page, hide the sections above it in a test copy.
  - Scroll events don't fire reliably in `--dump-dom` runs. Call `P.pick()`, `NAV.spy()` or `TM.check()` yourself and read results back through `document.title`.
  - CSS transitions may not finish before a screenshot; turn them off in the test copy.
  - To test the easter egg, wait for `BG.ready`, then dispatch a `click` at `BG.project(lon, lat)` and read `#eg-peak[data-name]`.
- **Map data:** run `python3 _redesign/tools/fetch_dem.py` and `python3 _redesign/tools/peaks.py`, then paste their outputs into `DEM.png` and `PEAKS`. Downloads go to a temp folder, not the repo.

**Working with Vi**
- She likes being shown a few options and picking.
- She gives visual feedback in plain words ("unreadable", "too high poly?").
- Explain the real cause when her guess is off, kindly. For example, the lost detail came from brush size, not polygon count.
