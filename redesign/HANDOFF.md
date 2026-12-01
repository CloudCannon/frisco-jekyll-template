# Vi's website redesign: handoff

Status as of 2026-12-01. Everything lives on the `redesign` branch in `redesign/`.
Read this first, then open the three HTML files. They are single-file pages with no build step.

## 1. The goal

A personal site for **Vi Do** (she/her). She is a UBC Computer Science student with internships at Sanofi, Mercury, Mastercard and Wealthsimple, and incoming roles at HubSpot and NVIDIA in 2027. She is Vietnamese and into hiking, climbing, biking, music, blogging and Arduino.

The site has two parts:

1. **Front page for recruiters.** It should be minimal, black and white, with sleek type and smooth UI transitions, inspired by apple.com.
2. **"About me" behind a door.** A button leads through a door into a **first-person 3D room**. Each object in the room is a hobby you can walk up to and touch, and a hand reaches out to touch it. Footsteps are simulated, and objects must be easy to add or remove in config. The room is painted to look like an oil painting: Arcane-like, with warm orange light and blue shadows.

The portfolio stays black and white so that **the room is the first real color a visitor sees**.

## 2. What's in this folder

| Path | What it is |
|---|---|
| `redesign/index.html` | **The chosen front page** ("Pro" + topo background + translucent cards + company logos), with Vi's real experience. |
| `redesign/room/index.html` | **The 3D room**. It also contains an older portfolio view and a hallway (see section 5). `room/#door` opens the hallway and `room/#room` opens the room. |
| `redesign/explorations/front-options.html` | The three front-page directions Vi chose from (Keynote, Pro, Bento). Kept for reference only. |
| `redesign/HANDOFF.md` | This file. |

The same pages were first published as claude.ai Artifacts. Those links are **private** (only Vi can open them), so the repo copies point at each other instead.
- Front page: https://claude.ai/artifact/2JpicGcmrqHp6q9Pc3oBG4 (version 5 = this file)
- Options: https://claude.ai/artifact/MVf724nrZaZJLErtzVtDz8
- Room: https://claude.ai/artifact/SG7etE6KKjSk8LHKEZVjwy. Its version history also holds the older room styles: v1 side-scroller, v3 ink, v4 dither.

**How the repo copies differ from the artifacts:**
- Each page was wrapped as a normal HTML document (doctype, `lang="en"`, the `<title>`/fonts/CSS moved into `<head>`).
- The claude.ai-only meta tag was removed.
- `ROOM_URL` now points to `room/#door` instead of the claude.ai link.

**Lost sources.** The room used to be built from ~13 part files with `cat` (`a-head.html`, `b-hall.html`, `c-*.html`, `d-*.html`, `e-*.html`, `f-three1/2/3.html`, `f-post.html`). Those lived in a temporary scratch folder that has since been wiped. **`room/index.html` is now the source of truth.** Edit it directly, or split it again if that helps.

**Serving.** GitHub Pages runs Jekyll. Files without front matter are copied as-is, so no Liquid processing happens. Once merged to `main`, the pages would be live at `havido.github.io/redesign/` and `/redesign/room/`.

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
   - an interactive black-and-white background pattern that turns orange under the mouse, and the inverse color in dark mode;
   - email, GitHub and LinkedIn icons next to or under the name.
3. I built three patterns (Topo, Dots, Type). **Vi picked Topo** (topographic contour lines, a nod to hiking), so the others were removed.
4. Vi said text was unreadable when the lit pattern ran behind it, and asked for "more card-like with some opacity". Every section is now a **translucent card**: 78% white in light mode, 72% near-black in dark.
   - A frosted blur was tried and rejected. It erased the effect inside cards, because a thin line blurred by 12px all but disappears.
   - With plain translucency, lit lines show through at about a fifth of their strength and the text stays readable.
5. Vi sent her real experience, teaching and projects, plus her public email and LinkedIn (December 2026). They replaced every placeholder role; see section 6.
6. Vi asked for **orange in dark mode too**, so `--hot` is `#ff6a13` in both themes. The blue "inverse" is gone.
7. Vi asked for two experience changes:
   - the year should show the **first experience card visible on screen**, not the card crossing the middle;
   - each card should show its **company logo** on the right of the name, gray by default and in its real colors on hover, with the card slightly highlighted.
8. Vi added HubSpot's location (Cambridge, MA).

## 4. Front page (`redesign/index.html`): how it works

**Look**
- **Colors** are CSS tokens on `:root`, with dark values in both `@media (prefers-color-scheme: dark)` and `:root[data-theme="dark"]`.
  - Light: `--bg #f5f5f7`, `--fg #1d1d1f`, cards `rgba(255,255,255,.78)`.
  - Dark: `--bg #000`, cards `rgba(22,22,24,.72)`.
  - The touch color `--hot` is `#ff6a13` (orange) in both themes. An earlier version used the RGB inverse `#0095ec` in dark mode; Vi asked for orange instead.
  - The status dot and `::selection` also use `--hot`. Nothing else is colored.
- **Type:** Geist (300–600) and Geist Mono from Google Fonts.

**Sections**
1. **Nav:** a floating glass pill with the `vi.do` wordmark, section links, an "Open to new-grad roles" status and the theme button.
2. **Hero card:**
   - kicker, then a huge "Vi Do" whose letters sharpen in from a blur;
   - email, GitHub and LinkedIn icons beside the name, wrapping under it on narrow screens. On hover the circle fills and the caption "decodes" into the handle. The email icon **copies** the address; it does not use a `mailto:` link.
   - intro sentence, coordinates, Vancouver time.
3. **Experience:** a sticky card with an **odometer year**, next to one card per role.
   - The year shows the **first card visible on screen**. "On screen" starts below the nav (on phones, below the pinned year strip), and a card counts once 24px of it shows. This is `P.pick()`, run on scroll, on resize and when the web fonts finish loading.
   - Each card shows its company logo (`LOGOS{}`, inline SVG) on the right of the name row. Logos are grayscale at 42% opacity. Hovering a card brightens and lifts it (`--card-hi`, `--card-shadow-hi`) and shows the logo in its real colors. Touch screens (`hover: none`) give that look to the card at the top of the screen instead.
   - Black logo parts (Wealthsimple, Mercury, the Sanofi "s") use `currentColor`, so they turn white in dark mode.
   - Logo sources: NVIDIA and HubSpot from Simple Icons, Mastercard from SVG Logos (both CC0); Wealthsimple, Mercury and Sanofi from the marks on their own websites. Only path data and fill colors were kept.
4. **Teaching & leadership:** rows (CPSC 121 TA, UBC BizTech).
5. **Projects:** rows with the event and any award; hovering a linked row slides in a solid pill fill.
6. **Tech specs:** a `dl` styled like Apple's spec sheets, listing only tools named in the experience and projects.
7. **Off the clock:** the "About me →" door button.
8. **Footer card.**

**Content** is all in constants at the top of the `<script>`:
- `ROOM_URL`, `EMAIL`, `GITHUB`, `LINKEDIN`, `INTRO`, `ABOUT`, `WORK[]` (with `logo`, `year`, `incoming`), `TEACHING[]`, `PROJECTS[]`, `SPECS[]`, then `LOGOS{}`.
- Add `hidden: true` to any entry to take it off the page without deleting it. The intro's "Next, I'm joining…" sentence and the status pill are built from the visible `incoming` entries.
- `fmt()` renders `[text]` as a dashed placeholder chip.

**Topo background** (the `BG` module)
- The terrain is seeded Perlin fBm. Contours come from marching squares on an 8px grid, at an interval of 0.06, and every 5th line is a heavier index contour.
- The contours are stroked twice, into a base canvas (`--pat`, shown at `--pat-a` opacity) and a hidden "hot" canvas (`--hot`, thicker lines).
- A half-resolution mask is drawn each frame from:
  - a soft brush at the cursor (radius 120px; 90px on touch);
  - a fading trail (1.1s);
  - ripple rings on click.
- On the visible touch canvas, inside the touched box only, the page paints `--bg` over the base pattern and then the hot pattern clipped to the mask.
- The loop only runs while something is moving.
- About 0.9s after load, one automatic sweep across the name hints that the background is interactive. It is skipped once the visitor moves the mouse.
- Theme changes recolor the existing canvases with `source-in` fills rather than redrawing them.
- The canvas is fixed behind `main` (`z-index: 0`; `main` is `position: relative`), with DPR capped at 1.5.

**Transitions**
- **Theme:** the View Transitions API, with a circle wiping out from the button.
- **About me:** a black veil, then a glowing line, then the "door" clip-path opens onto a gradient card in the room's colors. The card links to `room/#door`.

**Accessibility:** both themes and `prefers-reduced-motion` are handled, and every control has focus states and aria labels.

**Verified:** headless Chrome in both themes: the touch effect inside and outside the cards, the hover look (forced with a class), the year rule at four scroll positions, no horizontal overflow at a true 390px width, and no script errors.
**Not yet verified:** a real mouse in Safari or Firefox, a real phone (touch painting, the top-card highlight), and how the View Transitions fall back in browsers without them.

## 5. Room (`redesign/room/index.html`): how it works

**Views**
- The page has three views: `#portfolio` (an **older** portfolio, now redundant), `#door` (a painted hallway with "Vi's room / gõ cửa nha" on the door and a "xin chào" mat) and `#room` (first person).
- At boot, `location.hash` of `door` or `room` opens that view directly.
- Exits go back to the page's own portfolio view.

**Content and config** (plain JS objects near the top; the comments explain every field)
- `EXPERIENCE[]`: used by the old portfolio view.
- `ROOM = { w: 4, d: 5, h: 2.7, spawn, spawnYaw, reach }`: units are meters.
- `OBJECTS[]`: touchable hobbies.
  - Fields: `id, name, hobby, model, pos [x,y,z], rot, blurb, list, tags, link {url,label} | {soon:true,label}`, and `action: 'exit' | 'theme'`.
  - An object can also use `image` + `size` to show a flat painted cut-out of Vi's own art.
  - **To add a hobby, copy a line. To remove one, delete its line.**
  - Current objects: door, light switch, laptop, Arduino, notebook (blog), guitar, climbing shoes, mood board, bike, hiking pack, easel, nón lá, cat (`[Cat name]`), yarn, bread.
- `SCENERY[]`: things you can't touch (desk, lamp, rug, armchair, dresser, lights, curtains, plants, shelf…).
- `MODELS{}`: each model is a function that builds its object from primitives (`h.box`, `h.rbox`, `h.cyl`, `h.sph`, `h.group`…).

**Engine**
- Three.js r128 from cdnjs.
- Controls: WASD/arrows to walk, drag or arrow keys to look, a joystick plus a Touch button on touch screens.
- Interaction: a reticle with name labels, a painted SVG hand that reaches toward the target, and info panels that ask "Do you want to go to …?". The HUD counts "Found x of 13".
- The light switch toggles day and night. Footsteps and sound are Web Audio, with a mute toggle. There is a hidden keyboard list of the objects for accessibility.

**Post pipeline**, in order:
1. HDR render target with a depth texture, then ACES tone mapping.
2. **Structure tensor:** color Sobel plus depth-slope normals, with "busy" (detail) energy stored in alpha.
3. **Anisotropic Kuwahara:** sparse jittered taps, interleaved-gradient noise per frame, a drag offset along the stroke, and a detail-aware radius (smaller brush where busy). Weights are rescaled by the minimum sector; this fixed black stains at high-contrast edges.
4. **Temporal accumulation:** reprojection plus a 3×3 neighborhood clamp.
5. **OIL pass:** world-anchored noise is smeared along the stroke direction (line-integral convolution) into bristle height. Values: `freq .75`, `relief .9`, `shine .3`.
6. **Composite:** impasto normal lighting and specular, 3-level bloom, vibrance, haze, split tone, paper texture, vignette.

`LOOK` holds the day/night settings (sun, exposure, bloom, threshold, vibrance, haze).

**Known gaps**
- Models are primitive-based. The biggest quality jump would come from real models: Blender, bevels, baked lighting, textures, loaded as glTF.
- SSAO was offered but not built.
- The old portfolio view in this file duplicates the new front page. The plan is to remove it and send "Back" to `../`, or merge the room into the front page.

## 6. Content

**Filled in by Vi (December 2026):**
- **Work:** NVIDIA (incoming SWE intern, DGXC Storage, Summer 2027, Santa Clara, CA), HubSpot (incoming SWE co-op, Winter/Spring 2027, Cambridge, MA), Wealthsimple (Platform Experience, Sept–Dec 2026, Toronto), Mastercard (Event Framework, May–Aug 2026, Vancouver), Mercury (Engineering Excellence, Jan–May 2026, Vancouver), Sanofi (Data Analyst, Sept–Dec 2025, Toronto). Her one-sentence descriptions are used as written.
- **Teaching & leadership:** UBC CPSC 121 TA (Jan–Apr 2025) and UBC BizTech Senior Developer.
- **Projects:** Stocker (cmd-f 2026, UBC CS Hub Award), PCB – Protect the Canadian Bird (Hack the North 2026), VibeSense (nwHacks 2026, Presage Prize Winner), LipSync (TELUS Hackathon 2026). Vi's Room is kept as a fifth project. The bike speedometer and the "[Project name]" placeholder were removed.
- **Contact:** the public email and LinkedIn she gave are in `EMAIL` and `LINKEDIN`; GitHub is `havido`.

**Written by Claude from her entries** (confirm or replace):
- the kicker "Software engineer · Backend and distributed systems";
- `INTRO`: "Software engineer studying Computer Science at UBC. I've built migration tooling at Wealthsimple, event-driven microservices at Mastercard and Haskell integrations at Mercury.", followed by the generated "Next, I'm joining NVIDIA and HubSpot in 2027.";
- the tech tags on each card and the Tech specs rows, including the "Focus" row. These only use tools named in her text;
- `ABOUT`, built from hobbies she has named: hiking in the rain, climbing, biking, music, knitting scarves, Arduino, the cat.

**Still missing:**
- the résumé PDF (the footer shows a "Résumé" placeholder; the plan is `/resume.pdf`);
- links for the projects (repo, Devpost or demo); rows without a link show no arrow;
- the cat's name in the room (`[Cat name]`).
- The room page's old portfolio view still shows the old placeholder experience. It is due to be removed (section 8).

**Vi's note on NVIDIA:** the text she pasted ended with advice to keep NVIDIA hidden until her Summer 2027 decision is final, and optionally to drop Sanofi and trim projects to Stocker and PCB. NVIDIA is **visible** for now and she hasn't decided. `hidden: true` on the entry hides it everywhere.

**Already in the repo** (for reference):
- `about.html` has her own voice to reuse: "part-time coder and full-time dreamer", 8 piercings, "ate chess pieces (context not included)", the Grouse Grind, TA'ing Models of Computation, a perfect slightly overweight cat, and dreams of paragliding, glacier hiking and a YouTube music channel.
- The bucket list is the current homepage, last updated July 21, 2025.

**Rule:** any field left blank is omitted from the page, not shown as a placeholder.

## 7. Open decisions (ask Vi)

1. **Homepage:** should this replace `havido.github.io`'s homepage, which is the bucket list today? The suggestion is to move the bucket list to `/bucket-list/` and link it from the footer.
2. **The room** needs to live in the repo, because recruiters can't open private claude.ai links. It is in `redesign/room/` now. Should it eventually be `/room/`?
3. **Old `/about/` page:** keep it, fold it into "Off the clock", or replace it with the room?
4. **Blog link:** in the top nav, or footer only?
5. **Room flow:** should the front page's About button go straight into the room's hallway (today it opens an in-page card that links to `room/#door`), or should the room be merged into the front page?
6. **Merging:** when should the `redesign` branch merge to `main`? It goes public on merge.
7. **NVIDIA:** keep it visible, or hide it until the Summer 2027 decision is final?

## 8. Suggested next steps

1. Add the résumé and project links when Vi sends them, and settle NVIDIA's visibility.
2. Clean up the room page:
   - remove its old portfolio view;
   - make "Back" go to `../` (the new front page);
   - make the front page's About button go straight to `room/#door`, keeping the door transition.
3. Add SEO and sharing basics: `<meta name="description">`, Open Graph/Twitter tags, a favicon, and maybe a share image made from the hero.
4. Test on a real phone and in Safari/Firefox (touch painting, sticky odometer, View Transitions fallback).
5. Once Vi approves, wire it into the site: homepage swap, bucket list move, nav links. Then merge.
6. Room quality, if wanted: real glTF models, SSAO, baked lighting.

## 9. Working agreements for the next agent

**Git**
- **Commit or push only when Vi asks.** Work on a branch, not `main`.
- `main` has **Vi's own uncommitted work** that must not be touched or committed by accident: `_layouts/post.html`, `_posts/_defaults.md`, `_sass/elements.scss`, `blog/index.html`, `index.html`, a deleted 2016 post, and a new untracked post `_posts/2025-07-22-how-i-made-this-personal-website.md`.
- The repo is **public**. Anything pushed, even on a branch, is visible.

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
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --window-size=1440,900 --virtual-time-budget=2500 --screenshot=out.png "file://$PWD/redesign/index.html"`
- Wrap it in `perl -e 'alarm 40; exec @ARGV' …` so it can't hang.
- To test the touch effect, dispatch `new PointerEvent('pointermove', {clientX, clientY, pointerType: 'mouse'})` on `window` from an injected script in a test copy.
- Headless quirks:
  - Chrome won't make a window narrower than about 500px, so test phone widths inside a 390px `<iframe>`.
  - A screenshot taken after a scripted `scrollTo` can come out blank.
  - Scroll events don't fire reliably in `--dump-dom` runs. To test the year rule, scroll, call `P.pick()` yourself, and read the result back through `document.title`.

**Working with Vi**
- She likes being shown a few options and picking.
- She gives visual feedback in plain words ("unreadable", "too high poly?").
- Explain the real cause when her guess is off, kindly. For example, the lost detail came from brush size, not polygon count.
