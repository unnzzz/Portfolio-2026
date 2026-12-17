# Portfolio 2026 — Unnati Bukhariya

**Author:** Unnati Bukhariya
**Created:** 2026-12-11
**Last updated:** 2026-12-16

An interactive 3D room portfolio. Scroll and the camera moves from object to object: about me, work, projects, achievements, writing, films, music and more. Drag to rotate the room, click objects to open them, and switch between day and night (it follows the visitor's local time by default).

## Run it

It's a single static page, so there's no build step. Open `index.html` through any static server:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

It also works on GitHub Pages: set Pages to deploy from the `main` branch, root folder.

## Built with

- [three.js](https://threejs.org) r160 (loaded from jsDelivr), with every model built in code
- Google Fonts: Instrument Serif, Instrument Sans, JetBrains Mono, Inter

## Notes

- The idea tower stores shared likes and ideas only when the page runs as a Claude artifact. Anywhere else, likes and ideas are saved in each visitor's own browser.
- Characters, furniture and textures are original, made for this portfolio.

## Change history

| Date | Change |
|---|---|
| 2026-12-11 | v1–v4: first 3D room, flat and toon styles, real file folders |
| 2026-12-12 | v5–v8: snap scrolling, poster wall, drag to rotate, day and night modes with a real window, warm night lighting |
| 2026-12-12 | v9: new first screen, mirror and dress-up stop, idea tower, roomier record cabinet |
| 2026-12-12 | v10–v11: faster rendering, ID cards moved clear of the window, chunkier character |
| 2026-12-12 | v12–v14: new type and panels, one accent colour, custom cursor and hover interactions, smaller panels, serif name |
| 2026-12-12 | Repository created |
| 2026-12-12 | v15: two pettable cats (Null and Void), eyes follow the cursor, project file with flipping pages, bigger desk, red beanbag, calmer text |
| 2026-12-12 | v16: featured projects open as big folders with pictures of each project (replaces the flip-book) |
| 2026-12-12 | v17: depth of field on object stops; face refined, no bangs (open forehead, middle part), eyebrows |
| 2026-12-13 | v18: side-swept hair from Unnati's sketch; depth-of-field blur removed |
| 2026-12-13 | v19: full sleeves, square glasses, smooth cat tails, Null and Void animate differently, cat names on hover only, cats visible in the mirror, smaller project folder |
| 2026-12-13 | v20: remodelled cats with sitting and loafing poses, room tour flows one way round the room, slower folder opening, working camera flash |
| 2026-12-13 | v21: rounder cat legs and paws, cleaner wall over the desk, rounded square glasses, bigger and higher window, centred project folder, bedside stand for the camera, bigger bed |
| 2026-12-13 | v22: higher window, taller mirror, ID cards on a corkboard, record cabinet along the right side with a big lava lamp, new cat legs |
| 2026-12-13 | v23: cursor drawn in plain ink, no colour inverting |
| 2026-12-13 | v24: inverting cursor only over the room, plain dot elsewhere; cat legs blend into the body |
| 2026-12-13 | v25: menu bars stay still |
| 2026-12-13 | v26: level, centred view of the open project folder; toy-style trophies that spin only on hover; calendar and polaroids over the bed |
| 2026-12-13 | v27: calendar clear of the posters, site fonts on all 3D text, silver trophies |
| 2026-12-13 | v28: rounder, cuter face with full hair on top, baggy chunky jeans, idea tower next to the record cabinet |
| 2026-12-13 | v29: soft matte hair, no shiny spots |
| 2026-12-13 | v30: nothing sinks into the floor (cat poses, tails, plant vines) |
| 2026-12-13 | v31: loading screen with a walking cat, progress bar and messages; faster start |
| 2026-12-13 | v32: "Welcome to my internet bedroom" loader, minified three.js, unused effects removed, loader can't get stuck |
| 2026-12-13 | v33: loader cat's tail attached, welcome line in Instrument Sans |
| 2026-12-13 | v34: loading screen explains what went wrong instead of hanging |
| 2026-12-13 | v36: fixed the room not loading (change notes at the top of index.html had pushed `<head>` past the first 8 KB; history moved to the end of the file) |
| 2026-12-13 | v37: loading screen is a peeking black cat you can pet (hearts + purr); waits for "Come in →" once the room is ready |
| 2026-12-13 | v38: back to the little walking cat (tail attached) on the loading screen; purr, peeking cat and Come in button removed; tail redrawn as one curve starting inside the body so it never detaches |
| 2026-12-13 | v39: removed the wavy fairy-light string and the plant under the study table; two more neon stars (amber over the bed wall, blue on the back wall) |
| 2026-12-13 | v40: all three neon stars pink and glowing much brighter |
| 2026-12-13 | v41: neon stars 30% less bright; soft warm spotlight follows the character at night |
| 2026-12-13 | v42: LED strips light the walls as one even band (long flat strip lights) instead of round blobs |
| 2026-12-13 | v43: no dark gap under the LED strips (lights level with the strip + soft glow fading down the wall) |
| 2026-12-13 | v44: LED lights under the study table, following the LED colour |
| 2026-12-13 | v45: pink-tinted spotlight on the character; under-desk light 30% dimmer; plant by the idea tower removed; small cactus on the study table |
| 2026-12-13 | v46: soft light beam from the window (edges and ends fade out) instead of a hard-edged box |
| 2026-12-13 | v47: scroll-position dots moved to the left edge |
| 2026-12-13 | v48: mirror moved under the window so the study table no longer blocks it |
| 2026-12-13 | v49: cleaner projects (title, one line, tags, two highlights; open folder fills the view; night reading light) and a separate all-projects page |
| 2026-12-13 | v50–51: Back to the start jumps straight to page 1; hand-drawn heading underline; deeper blue night sky with a matching page background; twinkling lights on the idea tower at night |
| 2026-12-13 | v52: darker, richer night blue (page, panels and sky) |
| 2026-12-13 | v53: night blue changed to a very dark, muted navy |
| 2026-12-13 | v54: night navy given a little more blue tint |
| 2026-12-13 | v55: movie poster text no longer overlaps (year above title, clean band); bigger, bold folder tab names; text redrawn after fonts load |
| 2026-12-13 | v56: new outfit (rose satin bomber over a black star tee); cat tails stay above the floor; no plant vines through shelves; About camera clear of the idea tower |
| 2026-12-13 | v57: outfit is now a pink V-neck crop top with long sleeves and a black star; window light hidden at the mirror stop |
| 2026-12-13 | v58: deep V-neck on the crop top |
| 2026-12-13 | v59: back to the earlier V-neck; thin shiny silver belt; silver sparkle-star earrings |
| 2026-12-13 | v60: smaller earrings on the earlobes (hair tucked behind the ears); thinner belt; an earlier internship removed from the site |
| 2026-12-13 | v61: always-visible Scroll button (next stop; Back to the start on the last stop) |
| 2026-12-13 | v62: performance — ~55% fewer triangles, half the shadow casters, shadows refreshed less often, no costly strip lights, no mid-scroll stall, no extra edge smoothing on high-res screens, faster low-quality fallback |
| 2026-12-13 | v63: soft reading light on the work corkboard at night |
| 2026-12-13 | v64: clicking an object jumps straight to it; Back to the room button jumps straight to the main screen |
| 2026-12-13 | v65: back button removed; zoom out (pinch, ctrl+scroll, two-finger pinch) or Esc goes back to the main screen |
| 2026-12-13 | v66: headline reads Product + Tech + Art |
| 2026-12-13 | v67: orange loading cat at night; window weather follows the visitor's local weather and the light-mode background matches |
| 2026-12-13 | v68: smooth on phones and weaker computers — static objects merged, light setup for weak GPUs, self-adjusting resolution, shaders prepared before reveal |
| 2026-12-13 | v69: character spotlight and reading lights on for all devices; lamps nearest the current stop switch on; cheap shadows on light setup fix the flat rug in day mode |
| 2026-12-13 | v70: sharp again on Retina — resolution adjustment now measures against the screen's refresh rate and never drops below 1.25x |
| 2026-12-13 | v71: baked lighting for everything that never moves (bake.txt), and pre-rendered pictures of each stop on phones (stills/) |
| 2026-12-13 | v71 (update): snake + money plants, hair open only around the ear, blush painted on cheeks, no hover tint on posters/calendar/photos, starry night sky, bake fixes |
| 2026-12-13 | v72: "Explore the room" — move around freely (drag, zoom, slide), then back to the tour |
| 2026-12-13 | v73: built-in zoom + look-around (no Explore button), glowier lights, bokeh night sky, orange loading cat |
| 2026-12-13 | v74: night sky is just little stars (bokeh removed) |
| 2026-12-14 | v75: live weather behind the room day and night, name no longer cut off, money plant moved |
| 2026-12-14 | v76: only the window shows the sun or moon |
| 2026-12-14 | v77: live-weather chip (city + temperature) with a menu to try rain, snow, thunderstorm and more |
| 2026-12-14 | v78: weather easy to see in light mode (rain/snow/lightning also in front of the room), yellow-tinted lightning |
| 2026-12-14 | v79: rain and snow stay outside (no rain indoors); lightning still lights the scene |
| 2026-12-14 | v80: trophies above the arcade (desk wall clear), natural-looking clouds |
| 2026-12-14 | v81: phone layout rebuilt (menu, short cards with More, controls row), trophy shelf off the curtain, mirror no longer black |
| 2026-12-14 | v82: phones get the live 3D room with touch controls (turn, pinch zoom, slide, tap), stills only as a fallback |
| 2026-12-14 | v83: smooth pinch zoom on phones (no jitter, no jump back to start, no page zoom fighting it) |
| 2026-12-14 | v84: new projects page and project pages (Arc, Rizz & Fall, Goal-Digger, Tinder Circles, Applynk, more) |
| 2026-12-14 | v85: project videos from own files (assets/video), Rizz & Fall opens the story directly |
| 2026-12-14 | v86: interactive project pages: section navigator, reading progress, zoomable images, Arc product tour, consent flow, try-the-blur demo, animated charts |
| 2026-12-14 | v87: snow easy to see in day mode (deeper winter sky, bigger flakes with a soft shadow) |
| 2026-12-14 | v88: realistic snow (small soft flakes in depth layers, each drifting at its own speed) |
| 2026-12-14 | v89: smoother on built-in graphics: joins parts that move together (~45% fewer slow GPU calls), half-rate redraw when idle |
| 2026-12-14 | v90: project pages rebuilt as case studies: top bar with Back + site menu, sticky contents with section count, media-first sections |
| 2026-12-14 | v91: room goes folder to folder (6 projects, zoomed-in open folders with real screens), folder-style projects page, sticker title on project pages |
| 2026-12-14 | v92: clean look site-wide (no outlined boxes or hard shadows); project stops open full-screen files with big product screens and demos |
| 2026-12-14 | v93: one clean type system (Archivo headings, Instrument Sans text), contents bottom-right, Rizz & Fall gets top bar + contents |
| 2026-12-14 | v94: Inter Tight headings, plain-text contents list, no emojis in projects |
| 2026-12-14 | v95: headings back to Instrument Serif with italic accents |
| 2026-12-14 | v96: no Up next, contents on the left, Arc flow reel + full product tour, Rizz & Fall consistent, folder opens before the file |
| 2026-12-14 | v97: Rizz & Fall layout restored + contents button; project pages pinned contents from 900px, scroll-in motion, hover, draggable reel |
| 2026-12-14 | v98: pictures and videos without frames/boxes; project pictures instead of cats on folders, stickers and badges |
| 2026-12-15 | v100: Arc restored, then Helio-style stage media, design-decision walkthrough, live demo of the redesigned app (projects/arc-app), tested on real video |
| 2026-12-15 | v101: every Arc picture and video shows the redesigned app; new HD screen recordings, 2x screenshots, sharper pipeline clips |
| 2026-12-15 | v102: Arc footprint feature (your photos on the web and where) in the app and case study |
| 2026-12-15 | v103: more playful Arc UI, footprint in the flow, feed + recognition videos |
| 2026-12-15 | v104: Arc = AR Consent; five more internet test videos; app uses different footage per screen |
| 2026-12-15 | v105: Digital Gallery replaced by the WRTH Event Organizer Platform case study + organizer and vendor redesigns (projects/eo-app) |
| 2026-12-15 | v106: EO + vendor redesigns restyled from the reference boards; media redone |
| 2026-12-15 | v107: Events Platform case study expanded (research, team, prioritization, design, gallery flow, media); Arc illustrations + logo; ID cards with logos; card-deck previews; clean project covers + categories; hackathon wins; fixes |
| 2026-12-15 | v108: notebook (journal, photo calendar, bucket list, trips map), Letterboxd wall, films & stage page, top songs; WRTH wording: designed, not redesigned |
| 2026-12-15 | v109 | Prototype mobile fix, scaled live demos, digital gallery section, re-shot WRTH media, centred ID cards, black movie frames, back returns to previous stop, cinema films page with showreel, Rizz & Fall video preview, full preview text |
| 2026-12-15 | v110 | Hover an ID card to open that job's highlights in the Experience panel; roles and dates from the resume |
| 2026-12-15 | v111 | Films & stage page in the portfolio style without the showreel; fixed the room's hover label sticking over cards |
| 2026-12-15 | v112 | Project preview videos and pictures shown whole, not cropped |
| 2026-12-15 | v113 | Arc app illustrated and screenshots re-shot; gallery tour video and platform-to-gallery data-flow video |
| 2026-12-15 | v114 | New Rizz & Fall cover on the all-projects page |
| 2026-12-15 | v115 | Rizz & Fall contents rail; folder tab fix; Events we ran (WRTH MRKT flyers) in the Events Platform case study |
| 2026-12-15 | v116 | Removed the Events we ran flyer section |
| 2026-12-15 | v117 | Events Platform in green; Projects in the menu shows the room folders, then the all-projects page |
| 2026-12-15 | v118 | Events Platform contents rail shortened to 10 entries |
| 2026-12-15 | v119 | Tinder Circles 4th file, Goal-Digger last, Imprint/Applynk removed; bigger covers; chips in night mode; Goal-Digger videos cropped; cactus; spinning record + Spotify; book spines + reading list + Substack; journal opens and flips; printer resume; signable slate; current obsessions; Y2K cursor |
| 2026-12-15 | v120 | Printer moved; cactus flicker fixed; books lit at night; obsessions as a retro handheld; Substack link removed; Spotify covers + preview player; "More" pop-over menu; backdrop-free covers for Events Platform, Arc and Tinder Circles |
| 2026-12-15 | v121 | Handheld moved to the record cabinet; printer and handheld scroll stops; LinkedIn + email on the last stop; phone stills for new stops |
| 2026-12-15 | v122 | Live features (Supabase): visit counts, contact form to email, shared slate signatures, ideas + votes, whiteboard doodles; owner dashboard admin.html; resume stop moved to the end |
| 2026-12-15 | v123 | Rolling whiteboard in the room (click to doodle); gameboy obsessions runner game + paragraph |
| 2026-12-15 | v124 | Whiteboard on the wall under the star, showing pinned doodles; Goal-Digger pictures hosted locally; Arc panels readable at night; Arc onboarding cover |
| 2026-12-15 | v125 | Whiteboard moved left of the pink star, above the polaroids and calendar |
| 2026-12-15 | v126 | Doodle button under Send; no Back to the start button; scrolling past the end loops to the start |
| 2026-12-15 | v127 | Printer hover label fixed; equal-width contact buttons; no emojis anywhere |
| 2026-12-15 | v128 | Pink gameboy, girl runner, real obsessions with fun facts, room pauses behind overlays |
| 2026-12-15 | v129 | Supabase setup fix: visits column "returning" renamed to "is_return" |
| 2026-12-15 | v130 | Obsessions list beside the gameboy |
| 2026-12-15 | v131 | Phone layout for project files; no reload when switching to/from Rizz & Fall; smoother scrolling; songs play on click; real calendar; photo slots for polaroids |
| 2026-12-15 | v132 | More menu: Pages group removed |
| 2026-12-15 | v133 | Email alerts for new doodles, slate signatures and ideas |
| 2026-12-16 | v134 | Song switching fixed; site analytics (run supabase/analytics.sql once) with an Analytics tab in admin.html |
| 2026-12-16 | v135 | Places I've been page (photos + videos by GPS, photo-swarm shapes), sticker recap calendar for Nov/Dec, no hover haze |
| 2026-12-16 | v136 | Hobbies board with photo stickers; hometown Indore in About and on the Places page; Places shapes flow on their own |
| 2026-12-16 | v137 | Trips tab = Places page; map always on the left, pick a pin to swap photos, dock-style hover magnify; Nov/Dec calendar filled with Ann Arbor photos + stickers |
| 2026-12-16 | v138 | Privacy: Places page has no photo list, no full-size viewer, no hover zoom; calendar photos don't open big |
| 2026-12-16 | v139 | Removed look-alike photos (same setting, one after another): 630 → 409 photos and videos |
| 2026-12-16 | v140 | Scrapbook photo calendar for Nov/Dec (paper, binder clip, photos filling days, stickers, doodles, polaroids, sticky note); hobby photos as snapshots, not stickers; no Current obsessions button on Hobbies; Trips: hover enlarge back, blue-and-cream map with pins, travel-journal sheet look |
| 2026-12-16 | v141 | Travel log fits the notebook screen with no scrolling; city name removed from the calendar and About me |
| 2026-12-16 | v142 | Travel log is an open passport (stamps, map, entry stamp per place), bigger photo shapes, no tape; no Places button on the calendar stop |
| 2026-12-16 | v143 | Locked Starry Night journal cover; reading list books open to reviews; calendar limited to Nov-Dec 2026; sharper travel photos, easier pins, repeats and one photo removed |
| 2026-12-16 | v144 | Journal padlock is silver and 3D |
| 2026-12-16 | v145 | Journal has thickness; strap wraps from the back cover over the pages, lock sits on the page edge |
| 2026-12-16 | v146 | Catchy one-line intro on the start page; no hometown or cats note in About me; More menu trimmed to one link per thing in three groups |
| 2026-12-16 | v147 | Van Gogh quote replaces the tagline on the start page; the y no longer clips; faster on phones (painted mirror, rarer shadows, no blur); one-sentence stop text on phones; mirror warmed up at load and redrawn every other frame on laptops |
| 2026-12-16 | v148 | Real mirror reflection back everywhere (sharper on laptops, lighter on phones); Van Gogh quote in the plain sans font; cat ears attached and simpler cat faces |
| 2026-12-16 | v149 | MemoAR case study (research), poems and essays reader, Substack coming soon, Nov/Dec photos on the polaroids and calendar |
| 2026-12-16 | v150 | Computer is research only (MemoAR, Rizz & Fall); poems and essays on the bookshelf (My poems, My essays) with Substack coming soon; no resume button on the Research stop |
| 2026-12-16 | v151 | MemoAR last in the project list; All projects filters fixed |
| 2026-12-16 | v152 | MemoAR cover image shows on its project card |
| 2026-12-16 | v153 | Bucket list filled from her notebooks: 2027, things to do (grouped, rewritten as an adult), places to see |
| 2026-12-16 | v154 | Bucket list redesigned (2027 list, goal chips, postcards), professional wording, nothing marked done |
| 2026-12-16 | v155 | 2027 and Goals shown as a checklist (tick boxes, numbers, ruled rows); places unchanged |
| 2026-12-16 | v156 | Ticked: short films, acting in a film, tattoo art, psychology, zip line, northern lights, NGO, donating books and toys |
| 2026-12-16 | v157 | Logo (u + neon star), favicons, manifest and a share thumbnail of the room at night |
| 2026-12-16 | v158 | Trophy shelf moved above the computer desk; photo on the NYC hackathon card |
| 2026-12-16 | v159 | Travel map labels in the site's sans font |
| 2026-12-16 | v160 | Sharper large travel photos; removed photos with guessed places and a few personal ones; two paintings moved to Hobbies |
| 2026-12-16 | v161 | Idea tower: slang research removed (done); learning app and luck surface area app added; mythology and folklore removed from obsessions |
| 2026-12-16 | v162 | Fixed flicker: the room is hidden and paused while a project is open; top bar buttons solid instead of blurred; room sharpness no longer bounces while scrolling |
| 2026-12-16 | v163 | New logo: "ub" inside a neon pink star (favicon, app icons, link preview image) |
| 2026-12-16 | v164 | Phone fixes: More/Less removed (cards never scroll inside, solid, hidden between stops); Work card lists all jobs, tap opens a bottom sheet; notebook top bar on one line, bucket list no sideways drift; passport twice as big with swipe; films page grid, filters and thumbnails |
| 2026-12-16 | v165 | Responsive pass on 16 screen sizes: cards never scroll inside themselves (finger, wheel or trackpad always moves the room), fit by trimming long lists then tightening; project files fit with buttons in view; compact contact form on short screens; passport stacked on phones (map above, photos below) |
| 2026-12-16 | v166 | Calendar: every photo day has its own picture and November and December never share one (month photos on their real dates, the rest from the whole camera roll); a few silent looping video days |
| 2026-12-16 | v167 | Calendar rebuilt by hand from Ann Arbor photos only; every photo, video and sticker used once across November and December; Chicago photo and mirror selfies left out |
| 2026-12-17 | v168 | Bookshelf: Unhooking the Moon by Gregory Hughes (title was misspelled) with a rewritten review |
| 2026-12-14 | v99: letter stickers removed from the project folders |


## Live features (v122)

Visitor counts, the contact form, slate signatures, ideas and votes, and whiteboard doodles are stored in a free
Supabase project. They work on the GitHub Pages site; the Claude artifact can't reach other sites, so there they stay
local (the contact form falls back to an email link).

Setup, once:
1. Create a free project at supabase.com.
2. SQL Editor → New query → paste `supabase/setup.sql` → Run. Then do the same with `supabase/analytics.sql`.
3. Authentication → URL Configuration: set Site URL to `https://unnzzz.github.io/Portfolio-2026/admin.html` and add it
   under Redirect URLs.
4. Project Settings → API: copy the Project URL and the anon public key into `assets/live/config.js`.
5. Send one test message from the contact form, then click the activation link FormSubmit emails to
   ubukhariya@gmail.com. After that, every message arrives in that inbox.

Dashboard: open `admin.html`, enter ubukhariya@gmail.com, and click the sign-in link that arrives. You can see visits
(by day, where they came from, time zone, device; names when someone left one), messages, slate signatures, ideas with
who voted, and doodles, and hide or delete anything.

Privacy: visits are counted with a random id kept in the visitor's browser. No IP addresses or names are stored unless
the visitor types a name.
