# sent-hen.github.io

The rules for the site, then what each page is and where it lives. A static Jekyll site on GitHub Pages, with no libraries and no build step of its own.

## Rules

### Pages

- **About** (`/`) is the main page. **Now** (`/now/`) is what I'm doing and what I've made. They are the only two links in the nav.
- My name in the nav is plain text, not a link.
- Projects, Experiments, Resume, and CV are reached from Now. A few of my favo(u)rite things (`/stuff/`) and Quality of Life (`/quality-of-life/`) are reached from About.
- Old links keep working: `/about/`, `/output/`, and `/experience/` redirect.

### Words

- The line about work is the same everywhere: **Open to tech roles · Texas preferred, open to relocation anywhere in the US**.
- Only `status: active` means I'm working on it now. Today that is the P&ID Digitizer alone.
- Project dates on the web are `YYYY MM`. The clocks are `YYYY-MM-DD HH:MM SS` plus the time scale: UTC, the time the world keeps, above the spring, and TAI, International Atomic Time, the time the atomic clocks keep, below.

### Resume and CV

- The website's `/resume/` and `/cv/` say the same as the PDFs, word for word. The source is the [Resume repository](https://github.com/Sent-hen/Resume).
- The resume is one page, focused on Forward Deployed Software Engineer roles.
- The CV has every resume bullet word for word, plus more bullets and more projects. Any CV bullet can be put on the resume.
- Every bullet follows one pattern: what was achieved, how it was measured, how it was done.
- Within an entry, where the work used them, bullets run AI/ML, then Backend/Infra, then Cybersecurity. Projects run technical first, then non-technical.
- KloudGin facts come only from the internship recommendation letter.
- Skills are Languages, Frameworks, and Tools. Nothing like "fundamentals".
- The PDFs show my phone number. The web pages do not.

### Look

- Two themes, both muted, never bright or cheery: green by default for everyone, red from the switch. Green is open ended and wishy-washy; red and black is deterministic, as far as I know how to make it. The switch is Pac-Man, the classic: a round disc with a 60° wedge of a mouth, cut to its middle, in the theme's color, chomping, the mouth shutting to nothing and opening again, 60°, 0°, 60°, inside a squircle outline in the same color. The space bar turns him too, anywhere on the page, except while typing or when a button or link has the focus. Each click is one step of his count, and three places go round, always turning clockwise: he faces up, then down (half a turn), then time stands still and he stops chomping, his mouth shut, a full circle; then up again. Every shape of his is the same points in a `clip-path`, so one turns into the next; as the mouth shuts its corner slides out to the rim, so there is no seam. While time stands still, everything that moves on the page (the coin, Sisyphus, Time's springs and filings, Sierpiński, the tiramisu rain, the Lion Capital's turn, the posters on Stuff) holds exactly where it was, except the clocks, which keep the real time, and the sand pouring down the Time tile, which never stops; the next click carries it all on from there, nothing skipped. Every moving thing runs on one clock, `window.pageTime` (in `head.html`), which leaves out the time it has stood still. The theme alternates every step, green, red, green, red, so with three places the pause is green one round and red the next. A first visit starts on the page with him facing down, green; after that the count is remembered (`pac-k` in `localStorage`), so he is where he was left on every page, set before the page paints in `head.html`. No tooltip explains him.
- Green is a drafting sheet: cream line art (`#ECE9DC`) on forest green (`#2B5A45`), with the in-between roles as the cream laid over the green. Red is exact Flexoki values (see [Flexoki palette](#flexoki-palette)). Both use the same roles.
- No project stands out from another: the same colors and styles for all of them, with no highlights.
- A drafting sheet: line art in the text color on the page color, tiles framed in dots, dotted rules, dashed column dividers, small grids of squares in the corners. No arrows after labels.
- Captions: Time is blocky uppercase. The banner and the tiramisu are Gelasio italic, the only web font.
- Every animation runs one way, 0 to 1. Green moves; red holds it all still, as line art, except the coin, Sisyphus and the Time helixes.

### A few of my favo(u)rite things

- Every picture category shows its first 4 on `/stuff/` (two rows of paired posters, `item 1 / item 2`, then `item 3 / item 4`), then a centered dotted MORE box that opens `/stuff/more/` at that category, where the rest follow in the same pairs, with a dot below each poster and `title · lead · year` on hover. Each category runs oldest to newest, by release date.

### Keeping it small

- Adding a project or an item is a one-file change, in `_data/`.
- If nothing uses it, delete it. No libraries, and no feature kept just in case.

## Every page

The layout is `_layouts/default.html`: `_includes/head.html`, `_includes/nav.html`, the page, `_includes/footer.html`.

- **Fonts and caching.** `head.html` loads Gelasio; everything else uses the device's fonts. The stylesheet and the About scripts are linked with `?v=` plus the build time, so browsers fetch new files after every deploy.
- **Nav.** Each entry in `nav.html` is `Label:/url/`, then any other sections it should highlight for. `/` matches only the main page.

  ```liquid
  {% assign links = "About:/:/quality-of-life/:/stuff/,Now:/now/:/projects/:/experiments/:/cv/:/resume/" | split: "," %}
  ```

- **Color switch.** Pac-Man's count is remembered in `localStorage` (`pac-k`), and the theme follows from it. `head.html` applies it before the page paints, and `footer.html` handles the click. Red only comes from `data-theme="dark"`.
- **Still on red.** There is no separate motion switch: red is the `still` class on the page, so every animation holds one frame, except the coin, the 0 → 1 drawings and the Time helixes, which keep moving. `head.html` sets it before the page paints and `footer.html` flips it with the color switch. A reduced-motion setting keeps green still too, and holds the coin, Sisyphus and the helixes as well. The clocks keep ticking on red.
- **Colors.** All are variables at the top of `assets/css/style.scss`, which is grouped by page.

## About

`index.md`

| Element | What it is | Where |
| --- | --- | --- |
| Banner | The jumping spider, with "To cultivate a sense of curiosity" in green and "To cultivate a sense of delight" in red | `assets/img/jumping-spider.webp` |
| Dot coin | A circle with a dot on one face and the other face blank, spinning about its upright axis. It starts slow enough to tell the faces apart, then speeds up until the dot looks like it's always there. It keeps time with the 0 → 1 ripple: it spins up over the ball's 8-second climb, reaches the steady dot as the ball reaches 1, then winds down the same way through the ball's 3.658-second roll back, so that it is back at its slowest just as the next climb starts: no jump in its speed or its turn from one cycle to the next. A ring around it is a speed gauge: it fills as the coin spins up, closes into a full circle at top speed, and empties again as it winds down. While the ball rolls back, the coin and the gauge flash with the ball and the mountain, like a stamina bar that needs rest. It spins the same on green and red, always with its dot | `assets/js/dot-coin.js` |
| Tiramisu | A slice in 3/4 view on a level plate, an impossible perspective on purpose. Green draws the slice and plate as falling 0s and 1s, 0 at the top and 1 at the bottom. Red, or no JavaScript, shows the line drawing. It sits in the side column below Time, captioned "Tiramisù" on both themes | `_includes/cake.html`, `assets/js/cake.js` |
| Clocks | `YYYY-MM-DD HH:MM SS` plus the time scale: UTC above the spring and TAI below, each named in `data-zone`. TAI has no leap seconds: it is UTC plus 37 seconds, since the end of 2016. If IERS Bulletin C announces a new leap second, raise `TAI_UTC` in `clock.js` by one | `assets/js/clock.js` |
| Lion Capital | In the text column, under "Retired circa 2000", square, as wide as Sisyphus's hill above it: the Lion Capital of Ashoka, a 3D scan by uttamg911 on [Polycam](https://poly.cam/explore/capture/50D2865D-9569-4280-B91D-70D927985F72/Lion+Capital+of+Ashoka), bought, shown with Google's `<model-viewer>` from jsDelivr, which `lion.js` loads only as the tile nears the screen. It comes in two models. First a light one, `lion-capital-lite.glb` (about 0.5 MB): the scan thinned from 52,475 to about 14,900 vertices by vertex clustering (nearby vertices that also share a texture coordinate are merged, so the texture's seams hold), and only its colour texture, at 512 px. Thinning leaves small gaps in its surface, which are kept: they show through, on green and red alike. It only turns slowly on its own, the base state, and leaves the page's scrolling alone, with "Click to play · 9 MB" faint along its foot. A click, a tap, or Enter swaps in the full scan, `lion-capital.glb`, as scanned (about 9.1 MB: 4096 px colour, normal and shading textures), carrying on from where the light one was, and only then can it be played with: dragged about any axis, a virtual trackball (across the middle to tip and turn it, round the rim to roll it), keeping the spin it is flung with; the scroll wheel (desktop) or a pinch (tablet, phone) zooms it, from half to three times the distance that just fits it. Friction eases that spin back to the base state, a slow turn about its upright axis, and gravity stands it back up, on green and red alike; the base turn runs right to left on green and left to right on red. An offset in each model's header centres the scan, so it turns about its middle. To remake the light model from the full scan: `python _tools/lion-lite.py assets/models/lion-capital.glb assets/models/lion-capital-lite.glb 45 512` (grid cells across the model, texture size). The caption is plain text, with no attribution | `assets/models/lion-capital-lite.glb`, `assets/models/lion-capital.glb`, `assets/js/lion.js`, `_tools/lion-lite.py` |
| Sierpiński | Last in the side column, under the tiramisu, a 160 × 160 tile (96 × 96 on a phone) captioned "Sierpiński": the Sierpiński triangle drawn as a tree, after an animated GIF of the triangle opening into a fractal tree. From a point, three arms 120° apart; from the end of each, three more half as long at the same angles to it; as many forks deep as the screen can show, which fills out the triangle: it grows forks until a branch would be shorter than 1.5 device pixels, so it stays sharp and accurate zoomed in, about 3,300 branches at the page's own size, about 9,800 at Chrome's 500%, up to ten forks deep. The canvas is drawn at the browser's zoom (devicePixelRatio) and, on a phone or tablet, at the pinch's zoom too (visualViewport.scale), up to 4096 pixels a side; the deeper branches are drawn finer, down to a device pixel. On a 24-second loop on the page's clock: 3 s the triangle; 6 s the side arms at every fork fold up toward the middle one, 120° to 38°, opening it into a fractal tree; 2 s it grows into 3D, the three arms at every fork spreading a third of a turn apart round their branch, seen from 18° above, colored by depth (green-400 at the trunk, the ink, red-400 at the tips), after a picture of a 3D fractal tree; it turns once about its trunk, over 6 s more, clockwise seen from above on green and the other way on red; 2 s it lies flat; 5 s it folds back into the triangle. Fitted to the tile (measured five forks deep) by its height and its width round the trunk, so turning does not change its size; one stroke a depth. Reduced motion holds the triangle. On green and red alike | `assets/js/fractal.js` |
| Helix | Between the clocks: two springs, one above the other, each a pair of mirrored 3D double helixes (two strands half a turn apart like DNA, six turns, seen from the side, turning once every 4 seconds; the half of each turn behind is fainter). The tile is exactly three square tiles tall (160 × 480, 96 × 288 on a phone), with dotted lines across at 1/4 and 3/4 and a dashed line (4 on, 4 off) across the middle, between the two halves. Each spring is lengthened by a quarter at both ends, four quarters in all, which is what the tile grew by: a cylinder from its ends to 1/3 and 2/3 of its length, then coiling into points that meet on its dotted line. They move in step with Sisyphus but are not tied to him, like the plunger on a pinball table: as he pushes the stone up the hill they are drawn back, pressed in toward their lines, as flat as their coils stacked wire on wire allow just as he reaches the summit; held there, charged, blinking with the coin, while the stone rolls back down; let go the moment it reaches the foot, they shoot back out, overshoot and wobble, and that kick starts the cycle anew. They stand straight, never turning, on green and red alike. The sands of time, iron filings (4,000 short slivers, drawn in a few batches by faintness), pour down the tile as one straight line, top to bottom, through the points, steady through the blinking. Pressed in, the springs become two bar magnets standing upright, after two iron-filings pictures of bar magnets, and the filings are drawn off the line into their field, those nearest a magnet first, each turned to lie along the field where it lands: most onto field lines traced in the page from the field of the four poles (each 1 / distance squared), thick round the poles, flowing along them from north to south; the rest strewn over the tile, fainter, like the carpet of filings round a magnet. Let go, they fall back into line, upright. Sand is mixed in with the filings: 3,000 round grains, untouched by the field. A quarter of it always pours straight down the line, top to bottom; the rest, as the springs are pressed in, leaves the line and swings out round its magnet, the curve opening as it goes, into five evenly spaced circles round each magnet (radii 0.18 to 0.9 of the tile's width, the outer ones running off the sides, so only their arcs show), the inner circles first, each with as many grains as it is long, drifting slowly round; let go, it swings back into the line. The sand fades across the turn of a cycle with the filings. The tile's two halves count in binary, one step a cycle, the top half's digit then the bottom's: 00, 01, 10, 11, and round again. A 0 half is drawn as the site is on green (cream on forest green) and its magnet is the right way up (south above, north below); a 1 half is drawn as the site is on red (red on black) and its magnet is turned over, so 11 is the whole tile as it looks on red, whichever theme the page is in. `helix.js` paints each half's own sheet and lines, the two looks taken from the theme colors in `style.scss` (`LOOKS`), and changes a half over from one look to the other across 0.6 seconds either side of the turn of a cycle. So they pull (00), push north to north (01), push south to south (10), and pull (11), after two iron-filings pictures of bar magnets ("Blue pulls. Red pushes."), set upright. The field turns over as they are let go, while they are still pressed in, so the filings in it fade out over the last 0.6 seconds of a cycle and back in over the first 0.6 of the next (in twelfths of the ink, so the fade is smooth), rather than jumping from one picture to the other. A turned-over spring turns the other way, as a coil does when its current is reversed, carrying on from where it was. To keep it smooth, each spring is drawn in ten strokes, by how far round the coil each piece is, not piece by piece, and the next cycle's field is traced between frames, before it is needed | `assets/js/helix.js` |
| 0 → 1 ripple | The Doppler effect on Sisyphus's mountain. The ball is the rock: it is pushed from 0 to 1 up the mountain (the uptime), which the side view draws as a slope that starts nearly flat and curves up steeper and steeper, about 1 up for 6 across, growing with the effort, and dropping a ripple each time the coin finishes a turn, so ripples start far apart and bunch up as the coin speeds up. Rings pack together ahead of the ball and stretch apart behind it, and each fades out by the time it spreads back to 0. Then it is let go and rolls back down to 0 (the downtime) under real gravity: the mountain taken as 12 m across and 2 m high, the stone a solid ball rolling without slipping, 9.81 m/s², which takes 3.658 seconds. At the foot it bounces off the springs as they are let go (the Time tile): it leaves about as fast as it came in, a little faster for the springs' kick, and the kick dies away in half a second or so to Sisyphus's own steady push, so there is no standing start and no rest at either end. In the corners, faint like a background, in the page's ink and UI font, a pair with an arrow between: 0 → 1 at the top left and Y → Z at the bottom right of the top drawing, A → B at the top left and 1 → 0 at the bottom right of the side one, under the summit. Going up every arrow points right; going down it flips to point left. The arrow and the mark it points at light up, fading in over a quarter second as each phase starts. Going down there are no ripples, only the ball. Spent, the ball and the mountain flash like a stamina bar that needs rest: they snap between a bright flash (`--flash`, the theme's 100 value) and nearly invisible, with little time on their usual color between, fast at the top and slower as they recover, and back on their usual color just as the ball reaches 0, and the cycle starts anew | `assets/js/ripples.js` |
| Ripple, side view | The same ball and ripples edge-on, as a wave on a line, with a crest wherever a ring is | `assets/js/ripples.js` |
| Who I am | My name in Tamil, then English | `index.md` |
| Retired | "Retired circa 2000", the last line of the page, under Open to tech roles | `index.md` |
| Who am I | First, under the heading, "A computer scientist by trade"; then "Aiming to be someone who uses technology to improve locally ~~and globally~~ (struck through) the Quality of Life." (linked); then Learning… Systems Engineering & Cybernetics, Linguistics & Mathematics, and an empty dotted box that lights up on hover or focus but leads nowhere; then what I love (good food, great dialogue, &, well crafted products and services; the & is a link, unmarked, to A few of my favo(u)rite things) | `index.md` |

To change the rain, edit `CELL` (digit size) and `SPEED` (rows per second) in `cake.js`. The files keep the old "cake" names.

## Quality of Life

`quality-of-life.html`, at `/quality-of-life/`. Under the title, in the muted color, "an oxymoron". Below that, first, Strategy, Operations, and Tactics as stacked boxes with the same frames, intent flowing down and feedback flowing back up. Green is about balancing Strategy and Operations directly: just those two boxes. Red has all three, Strategy, Operations, and Tactics, each in full. Then three boxes drawn as line art, each six entries split by slashes. On green, Illusion / Logic / Reflection / Wetware / [ ] (a blank dotted box) / Process stands on the left between two pairs of side lines that run the full height of the dotted frame, with no top or bottom, and a square bracket opens out of it to the right, holding the loop, where Problem / Data / Conflict / Software / Mind / Input and Solution / Action / Resolution / Hardware / Matter / Output loop into each other. On red, Illusion, framed the same way, is pushed in between: Problem → Illusion → Solution, and back round to Problem.

## A few of my favo(u)rite things

**The ordering rule.** The first page of A few of my favo(u)rite things (`/stuff/`, the first 4 of each category) is ordered by me: the four are picked and set exactly as I give them, and are never re-sorted by date or anything else. The More page (`/stuff/more/`, everything after the first 4) is ordered by age, ascending: oldest to newest, by release date. When adding an item, put it in that order among the rest, unless I say it belongs in the first four.

`stuff.html`, `_data/stuff.yml`, at `/stuff/`. The title, A few of my favo(u)rite things, then a photo captioned "Can you hear the music?", a rule, then the heading Actions (styled like Data = Stuff), and my favorite actions written in the page in three groups: Illusions & Tea; Woodworking & Storytelling; and Cooking & Eating. Then a rule. Then the heading Data = Stuff, and below it the categories in alphabetical order: Cinema, Games, Graphic Novels, Literature, Music, then Piano Pieces as plain lines, `title · creator · year` (River Flows in You and Kiss the Rain, Yiruma). Each picture category is rows of paired posters, the first 4 here (picked and ordered by me: Cinema, The Truman Show, City of God, Anbe Sivam, The Fall; Games, BioShock, Team Fortress 2, Dark Souls II, The Binding of Isaac; Graphic Novels, V for Vendetta, Berserk, Vagabond, Vinland Saga; Literature, The Lord of the Rings / Dune, then The Creative Act / Gödel, Escher, Bach; Music, In the Court of the Crimson King, Agents of Fortune, Blue Monday, The New Abnormal; then the rest, on More, oldest to newest; see the ordering rule above) and the rest on `stuff-more.html` (`/stuff/more/`, the posters in `_includes/stuff-covers.html`), with a `/` between the two in a pair. There are no titles on the page: below each poster is a `·`, and hovering or tapping turns it into `title · lead · year`, centered. The lead is the director, artist, author, or band. A poster with more than one image (Dark Souls II) fades between them every few seconds; it waits while a mouse is over it, and for up to 12 seconds after a tap or focus, then carries on, so it never sticks until a reload. Every category is headed by its name alone, the same in both themes. Music shows albums; Blue Monday was a single, so it keeps its own name and floppy-disk sleeve.

Only Dark Souls II shifts between two covers. A poster with `also:` fades through its images, one every 6 seconds (`assets/js/stuff.js`), pausing while hovered or tapped; red holds the first.

Art is in `assets/img/stuff/`. Where to find high-resolution art, best source first:

| Category | Where to look | What you get |
| --- | --- | --- |
| Cinema | [The Movie Database](https://www.themoviedb.org/): the film's page, then Images, then Posters. Filter by language to see foreign editions. Full size: `https://image.tmdb.org/t/p/original/<file>.jpg` | Often 2000 × 3000 |
| Cinema, second choice | [Apple TV Movies Artwork Finder](https://bendodson.com/projects/apple-tv-movies-artwork-finder/) | Up to 2000 × 3000 |
| Music | [Apple Music Artwork Finder](https://bendodson.com/projects/apple-music-artwork-finder/), or the iTunes Search API (below) | 1000 × 1000 is plenty |
| Games | Steam's official cover: `https://cdn.akamai.steamstatic.com/steam/apps/<app id>/library_600x900_2x.jpg` (the app id is in the game's Steam URL) | 600 × 900 |
| Games, other designs | [SteamGridDB](https://www.steamgriddb.com/): search the game, then Grids, 600 × 900. Most of these are fan-made | 600 × 900 |
| Literature, Graphic Novels | Apple Books through the iTunes Search API (below) with `media=ebook` | About 660 × 1000 |
| Literature, Graphic Novels, specific editions | The publisher's or retailer's site, such as Simon & Schuster for Vagabond's VIZBIG cover | Up to about 1740 × 2588 |
| Literature, Graphic Novels, last resort | [Open Library](https://openlibrary.org/): `https://covers.openlibrary.org/b/isbn/<isbn>-L.jpg` | Only about 330 × 500, so it looks soft |

The iTunes Search API needs no account: `https://itunes.apple.com/search?term=<words>&media=music&entity=album` (or `media=ebook&entity=ebook`). In each result, change `100x100bb` in `artworkUrl100` to `1000x1000bb`. Check that the cover is the edition you meant, since an ISBN search can return a different one.

Posters display about 300 px wide, so aim for at least 600 px wide; 1000 × 1500 (or 1000 × 1000 for albums) is enough. Shrink anything larger before adding it, and keep posters near 2:3, because the page crops them to that shape. A cover with a different shape looks zoomed next to the others. Prefer covers with only the art, title, and author.

```yaml
- label: Music
  square: true                # square covers; the rest are 2:3 posters
  items:
    - { title: "The New Abnormal", creator: "The Strokes", year: 2020, art: the-new-abnormal.jpg }
```

## Now

`now.html`. The work line, then a panel of projects, then links to Projects / Experiments, a rule, and Resume / CV. The panel's groups are slugs in the front matter:

```yaml
highlight:
  - group: Actively working on
    projects: [pid-digitizer]
  - group: Showcase
    projects: [dexpi-viewer, word2eq, campbell-woodworks]
```

## Experiments

`experiments.html`, at `/experiments/`. For now just the heading The Human Experiment.

## Projects

`projects.html`, `_data/projects.yml`. A timeline with `YYYY MM` on the left, and the title, one sentence, and Note / Site / Code on the right. Active projects come first with a trailing dash (`2026 10—`), then the rest; each newest first.

```yaml
- slug: my-project
  title: My Project
  start: "2026-10"
  status: active              # or done
  domains: [Backend/infra]    # shown on Now
  summary: One sentence, no period
  tags: [Python, Docker]      # most used first; the first five show on the resume and CV
  cv_title: "My Project: What It Is"
  cv:                         # all show on /cv/; resume: true also shows on /resume/
    - text: "..."
      resume: true
  repo: https://github.com/Sent-hen/my-project   # "" if private
  site: https://example.com   # optional
  bullets:                    # four, under Note: the idea, what stood against it, what I built, what's next
    - "..."
```

When a project's status changes, also change its date in the Resume repository (`2026 -- In Progress`).

## Resume and CV

- `resume.md` and `cv.md` list their projects by slug in the front matter. The CV also has `additional:`.
- `_includes/cv-core.html` holds the header, Education, and Experience. Bullets inside `{% if include.full %}` are on the CV only.
- `_includes/cv-project.html` draws one project from `cv_title:` and `cv:`.
- When a bullet changes, change it in both places: the Resume repository's `.tex` file and the site's file.

**PDFs.** Run this in the Resume repository to rebuild both and copy them to `assets/pdf/`, then commit them here:

```bash
bash build-public.sh
```

The Word resume stays in the Resume repository (`main/Resume.docx`) and is not on the site.

## Run and publish

```bash
bundle install
```

```bash
bundle exec jekyll serve
```

Open `http://localhost:4000`. Pushing to `main` publishes through GitHub Pages in about a minute.

## Flexoki palette

A reference for choosing colors, from [Flexoki](https://stephango.com/flexoki) by Steph Ango (MIT).

### Backgrounds and text

Eight roles carry every page. Flexoki's own light and dark themes are on the left; the two themes on this site are on the right.

| Role | Used for | Flexoki light | Flexoki dark | Green | Red |
| --- | --- | --- | --- | --- | --- |
| `bg` | Main background | paper | black | `#2B5A45` | black |
| `bg-2` | Secondary background | base-50 | base-950 | cream 6% | base-950 |
| `ui` | Borders | base-100 | base-900 | cream 15% | red-900 |
| `ui-2` | Hovered borders | base-150 | base-850 | cream 22% | red-850 |
| `ui-3` | Active borders | base-200 | base-800 | cream 30% | red-800 |
| `tx-3` | Faint text | base-300 | base-700 | cream 55% | red-700 |
| `tx-2` | Muted text | base-600 | base-500 | cream 80% | red-600 |
| `tx` | Primary text | black | base-200 | `#ECE9DC` | red-600 |

Accents use 600 on a light theme and 400 on a dark one. Base values can be blended with opacity; accents cannot, because that desaturates them.

### Extended palette

If you wish to use Flexoki for more complex applications beyond syntax highlighting and basic color schemes, the extended palette includes a complete set of values for every accent color from 50 to 950.

Paper (`#FFFCF0`) and black (`#100F0F`) are special values that represent the lightest and darkest colors in the palette, equivalent to 0 and 1000.

Flexoki emulates the feeling of pigment on paper by exponentially increasing intensity as colors get lighter or darker. This makes the colors feel vibrant and warm, like watercolor inks.

| Stop | Base | Red | Orange | Yellow | Green | Cyan | Blue | Purple | Magenta |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 50 | `#F2F0E5` | `#FFE1D5` | `#FFE7CE` | `#FAEEC6` | `#EDEECF` | `#DDF1E4` | `#E1ECEB` | `#F0EAEC` | `#FEE4E5` |
| 100 | `#E6E4D9` | `#FFCABB` | `#FED3AF` | `#F6E2A0` | `#DDE2B2` | `#BFE8D9` | `#C6DDE8` | `#E2D9E9` | `#FCCFDA` |
| 150 | `#DAD8CE` | `#FDB2A2` | `#FCC192` | `#F1D67E` | `#CDD597` | `#A2DECE` | `#ABCFE2` | `#D3CAE6` | `#F9B9CF` |
| 200 | `#CECDC3` | `#F89A8A` | `#F9AE77` | `#ECCB60` | `#BEC97E` | `#87D3C3` | `#92BFDB` | `#C4B9E0` | `#F4A4C2` |
| 300 | `#B7B5AC` | `#E8705F` | `#EC8B49` | `#DFB431` | `#A0AF54` | `#5ABDAC` | `#66A0C8` | `#A699D0` | `#E47DA8` |
| 400 | `#9F9D96` | `#D14D41` | `#DA702C` | `#D0A215` | `#879A39` | `#3AA99F` | `#4385BE` | `#8B7EC8` | `#CE5D97` |
| 500 | `#878580` | `#C03E35` | `#CB6120` | `#BE9207` | `#768D21` | `#2F968D` | `#3171B2` | `#735EB5` | `#B74583` |
| 600 | `#6F6E69` | `#AF3029` | `#BC5215` | `#AD8301` | `#66800B` | `#24837B` | `#205EA6` | `#5E409D` | `#A02F6F` |
| 700 | `#575653` | `#942822` | `#9D4310` | `#8E6B01` | `#536907` | `#1C6C66` | `#1A4F8C` | `#4F3685` | `#87285E` |
| 800 | `#403E3C` | `#6C201C` | `#71320D` | `#664D01` | `#3D4C07` | `#164F4A` | `#163B66` | `#3C2A62` | `#641F46` |
| 850 | `#343331` | `#551B18` | `#59290D` | `#503D02` | `#313D07` | `#143F3C` | `#133051` | `#31234E` | `#4F1B39` |
| 900 | `#282726` | `#3E1715` | `#40200D` | `#3A2D04` | `#252D09` | `#122F2C` | `#12253B` | `#261C39` | `#39172B` |
| 950 | `#1C1B1A` | `#261312` | `#27180E` | `#241E08` | `#1A1E0C` | `#101F1D` | `#101A24` | `#1A1623` | `#24131D` |

## Credits

- Posters and covers (`assets/img/stuff/`): the artwork belongs to the artists, studios, and publishers.
- Lion Capital (`assets/models/lion-capital.glb`, and the light model made from it): a 3D scan of the Lion Capital of Ashoka by uttamg911 on [Polycam](https://poly.cam/explore/capture/50D2865D-9569-4280-B91D-70D927985F72/Lion+Capital+of+Ashoka), bought and used under its license. Credited here only, not on the site.
- Banner (`assets/img/jumping-spider.webp`): a jumping spider on a leaf, a purchased stock photo used under its license. Photographer and source: _to fill in_.

## License

[MIT](LICENSE).
