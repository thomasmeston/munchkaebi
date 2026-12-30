# Munchkaebi · Snack Kitchen

Open or reload `index.html` in a desktop browser. No build or dependencies are required.

On Windows, double-click `Start-Munchkaebi.cmd` to run the local dev server with Python 3. The launcher checks the game and opens the default browser. To play in Chrome, use the exact URL printed in the console (normally `http://127.0.0.1:8000/`). If port 8000 is unavailable, it chooses a free port. Keep the console open while playing. Browser saves are separate for different ports or hostnames.

1. Choose **Start game** or **Continue** on the title. The title also has the tutorial, separate music and effects volume controls, and a confirmed reset option. The gear icon button in the bottom-right corner of the kitchen returns to the title and keeps your batch during the current visit.
2. Choose Dokkaebi or Imugi and read the craving on their card. Open the ringed **Menu** book drawer from the right side of the kitchen room (or click the active snack badge) to pick a recipe; for foods with multiple flavors, choose a flavor tab inside the menu book. Follow the prep prompts.
3. Drag a serving to the monster’s mouth. A missed serving returns to the plate. Use **Change monster** to pick another guest with a fresh plate. The Journal records what each monster thought.

You can click the prep tools instead of dragging them. All actions also work with Tab and Enter or Space.

On the feeding screen, click the monster’s belly or focus it with Tab and press Enter to tickle it. The monster blinks as it waits and starts a small dance after a little over three idle seconds when music is playing. Reduced-motion mode turns off the idle dance.

### Android tablet browser (Tablet Mode)

On tablets and touchscreens (or desktop preview via `?tablet=1`), Munchkaebi switches into a full-viewport, zero-scroll Tablet Mode that maximizes the kitchen room in both portrait and landscape and adds a **Fullscreen** button in the top bar (where supported). Drag or swipe the right-edge **Menu** bookmark tab left to slide open the ringed menu book, and swipe right on the open book to close it. You can swipe directly across the cutting board or Ramune bottle on slicing and peeling steps, drag ingredients or tap the prep control, and tap oven/fridge doors or stove knobs directly. While feeding by touch, the serving lifts 44 px above your fingertip so you can see the mouth target; rotating during a drag cancels safely without losing prep.

Use Chrome on the tablet. For a local Wi-Fi playtest, run `python -B serve_game.py --lan` on your desktop and open the printed `http://<LAN-IP>:8000/` URL on the tablet. The tablet browser keeps its own journal and unlocks.

### Unlocking the roster

The chooser shows all 12 monsters in one grid. Only Dokkaebi and Imugi are available on a fresh save. Satisfying both starter cravings unlocks Gumiho. Serve each newly unlocked monster a favorite to reveal the next guest in grid order. Locked cards are gray and show a padlock.

Dokkaebi’s craving matches crunchy snacks such as kimbap, chips, nuggets, and tempura. Imugi’s craving matches chewy snacks such as boba pearls, cookie centers, gummies, and tteokbokki. Existing tastings still count once the relevant monster is reached in the unlock order. The cards show portraits, names, craving hints, and padlocks for locked guests. The Journal holds tasting notes.

Open **Journal** from the right-edge **Journal** tab in the kitchen room to slide out the ringed Monster Journal notebook and see every monster and its unlock status. Select an unlocked monster to see which snacks it loves, likes, or doesn’t care for and which ones it still needs to taste. The journal reads the existing saved tastings and updates when a bite or sip finishes. Browsing it leaves the current monster and prep step in place.

## Prototype notes

- `prep-stations.js` defines the kitchen appliance stations (`board`, `oven`, `pan`, `pot`, `fridge`, `coaster`) and custom pastel SVG tool icons used across the shared worktop and cookie oven. Baking dishes use an interactive openable countertop oven, fried and simmered dishes use a gas stovetop with frying pan or simmering pot, fruit gummies chill inside an openable retro mini-fridge, and sliced/assembled dishes use a wooden cutting board or drink coaster, transitioning directly into each dish’s final food sprite before plating.
- The expanded menu has 20 recipes across 15 cards. The additions are extra-spicy ramen, salmon nigiri, cucumber maki, star and dinosaur chicken nuggets, shrimp and sweet potato tempura, egg salad and cucumber cream cheese sandwiches, Ramune Japanese soda, spicy tteokbokki, and ahi tuna and salmon poke bowls. Each variation has its own art, prep progress, servings, and Journal entry. Variations in the same family share cooking and bite sounds (poke shares the sushi prep and bite sounds). Ramen and tteokbokki have a heat reaction, and Ramune uses the sip animation.
- `title-menu.js` stores audio settings and the Start/Continue flag. **Reset game** requires confirmation. It clears this game’s tastings and active prep, and leaves audio settings and unrelated browser storage intact.
- The background playlist starts on the first click or keyboard button activation. It plays **Bouncy Korean Pop** (`public/music/bouncy-korean-pop.mp3`) followed by **간식 파티** (`public/music/snack-party.mp3`), then repeats. The Sound toggle pauses music and mutes the effects. Turning sound back on resumes the current track from where it paused.
- `game.js` tracks prep and unserved food separately for each recipe while visiting a monster. Switching recipes preserves progress until a reload, and clicking **Change monster** resets the plate and active prep for the next guest. Tasting notes are stored per monster and per recipe in browser local storage when available. If the browser blocks local storage, the notes last until the page is reloaded.
- Dokkaebi has a louder bite followed by a hop at 610 ms. Imugi uses the same crunch at a lower volume, then tilts and blows a bubble at 420 ms. Each mouth target is aligned to its sprite in `styles.css`.
- `public/gen/kimbap-crunch-v2.wav` is the current kimbap bite. It combines a new cucumber snap with a quieter chew from the previous take. The original playable crunch remains at `public/gen/kimbap-crunch.wav`.
- `public/sfx/prep/` contains 42 Sound-generated cues for the original recipes and the seven expanded food families. The game preloads a recipe’s cues when entering prep and plays them on a successful gesture or keyboard activation. The Sound toggle also mutes prep effects. The original Sound files and private continuations are stored outside the public game assets.
- `public/gen/boba-sip.wav` is the Sound-generated boba sip, trimmed and level-adjusted for playback as the cup reaches the monster’s mouth. The original WAV and private continuation file are stored outside the public game assets.
- `public/gen/cookie-bite.wav` is the Sound-generated cookie bite. Its quiet lead-in is trimmed so the snap starts with the chew animation. The original WAV and private continuation file are stored outside the public game assets.
- `public/gen/tickle-giggle.wav` is the Sound-generated tickle laugh. Tickling pauses the idle dance and briefly locks feeding while the monster laughs. The idle dance uses the approximate beat timing configured for each song in `musicTracks`.
- `snack-recipes.js` defines the prep steps and tasting responses for strawberry cupcakes, potato chips, fruit gummies, and mini corn dogs. Each makes two servings. Their Sound-generated bite effects are trimmed for immediate playback and stored as `public/gen/<recipe>-bite.wav`. Originals and continuation files are stored outside the public game assets.
- `monster-roster.js` defines the starter craving matches and the ten guest profiles. The roster unlock is derived from saved tasting notes, so qualifying tastings from earlier builds are recognized. The guest sprites are original game interpretations of Korean folklore and traditional imagery.

### Guest references

- Gumiho and Haetae draw on the nine-tailed fox and mythical lion. [Academy of Korean Studies](https://encykorea.aks.ac.kr/Article/E0036433) · [National Museum of Korea](https://www.museum.go.kr/ENG/contents/E0201050400.do?relicId=19771&schM=view&showHallId=758&showroomCode=DM0030)
- Bulgasari and Samjokgu draw on the metal-eating creature and three-legged dog. [National Folk Museum of Korea](https://folkency.nfm.go.kr/en/topic/detail/5491)
- Oktokki draws on the moon rabbit, and Yeongno on the creature from masked dance dramas. [National Folk Museum of Korea, moon rabbit](https://folkency.nfm.go.kr/en/topic/detail/9782) · [National Folk Museum of Korea, Yeongno](https://folkency.nfm.go.kr/en/topic/detail/1376)
- Baekho, Cheongnyong, Jujak, and Hyeonmu draw on the Four Guardian Deities depicted in Goguryeo tomb murals. [National Museum of Korea](https://www.museum.go.kr/ENG/contents/E0202010000.do?exhiSpThemId=4179&menuId=current&schM=view)
- The kitchen, monster, rice sheet, intact roll, and slice PNGs were generated with the built-in ImageGen tool. Filling strips and the bamboo mat are drawn in CSS so the placement and roll gestures can animate independently. `styles.css` aligns the mouth overlay to the closed smile on the dokkaebi sprite. If the sprite changes, check the overlay and the drop target together.
- Run `node --check game.js` for a syntax check. Open `index.html` to check the drag interaction and animation in a desktop browser.

## ImageGen prompts

### Expanded menu sprites

The built-in ImageGen tool used each description below with this shared art direction.

> One original isolated sprite for a cozy Korean snack-feeding desktop game. Polished chibi anime food sticker illustration, plum-brown bold soft outlines, colorful bright but warm pastels, cel shaded glossy texture, appetizing and recognizable. Centered, tight even margin, entire subject visible and clear as a small icon. True transparent alpha. No people, hands, words, packaging logos, extra props, floor shadow, white sticker backing or backdrop.

- `public/gen/spicy-ramen.png` — A small navy ceramic bowl brimming with red-orange spicy ramen broth, curly noodles, sliced scallions, a soft egg half and a red chili, slightly overhead view.
- `public/gen/salmon-nigiri.png` — One salmon nigiri, glossy coral salmon with pale fat lines over a compact oval bed of white sushi rice, slight overhead angle.
- `public/gen/cucumber-maki.png` — One bite-sized cucumber maki sushi slice, bright green cucumber center, white rice ring and glossy black nori edge, angle showing the cut face clearly.
- `public/gen/star-nuggets.png` — Two overlapping golden crispy breaded star-shaped chicken nuggets, clear five rounded blunt points, warm tiny crumbs on the surface.
- `public/gen/dino-nuggets.png` — Two overlapping breaded chicken nuggets shaped like little long-neck dinosaur silhouettes, a short tail, four stubby legs and a rounded raised head, golden crisp breading.
- `public/gen/shrimp-tempura.png` — One Japanese shrimp tempura, golden delicate lacy fried batter and a bright red fanned shrimp tail, compact curved diagonal composition.
- `public/gen/sweet-potato-tempura.png` — Two overlapping thin round Japanese sweet-potato tempura slices, purple skin edge and soft yellow flesh peeking through airy golden batter.
- `public/gen/egg-sandwich.png` — One Japanese-style triangular egg salad sandwich with thick soft crustless white bread and creamy golden egg filling in a neat cutaway.
- `public/gen/cucumber-sandwich.png` — One small triangular cucumber and cream cheese sandwich, pale green layered cucumber rounds and a thin layer of white cream cheese between fluffy brown-edged bread.
- `public/gen/ramune.png` — A single unbranded classic glass Ramune soda bottle, pale fizzy blue soda, rounded glass silhouette, narrow neck with its transparent marble and a pastel aqua rim. Straight-on full bottle visible.
- `public/gen/spicy-tteokbokki.png` — A small pale ceramic bowl of bright red spicy tteokbokki, white cylindrical rice cakes coated in glossy crimson sauce, a few scallion rings and sesame seeds, overhead three quarter view.
- `public/gen/tuna-poke.png` — A small teal ceramic poke bowl seen from a slight overhead three-quarter view, brimming with white sushi rice topped with glossy ruby-red diced ahi tuna cubes, bright green avocado slices, shelled edamame beans, thin cucumber slices, and sesame seeds.
- `public/gen/salmon-poke.png` — A small warm cream-and-sage ceramic poke bowl seen from a slight overhead three-quarter view, brimming with white sushi rice topped with glossy coral-orange diced salmon cubes with pale marbling, bright green avocado slices, shelled edamame beans, diced mango bits, and sesame seeds.

### Kitchen appliance sprites

Generated with Nano Banana (`image-generator`) matching Munchkaebi’s warm pastel chibi anime sticker style and bold plum-brown outlines, converted to tight-cropped transparent PNGs:

- `public/gen/appliance-oven.png` — Straight-on retro rounded pastel mint-and-cream countertop mini baking oven with an open baking chamber, wire rack, and two pastel coral rotary dials.
- `public/gen/appliance-stovetop-pan.png` — High three-quarter pastel cream-and-peach single-burner countertop stove with a wide dark plum-charcoal frying pan, wooden handle, and coral stove knob.
- `public/gen/appliance-stovetop-pot.png` — High three-quarter pastel cream-and-buttercup single-burner stove with a wide open navy-and-cream ceramic simmering pot and coral stove knob.
- `public/gen/appliance-fridge.png` — Straight-on chunky rounded pastel sky-blue and cream retro countertop mini-fridge with an icy pale-blue interior and glass shelf.
- `public/gen/appliance-board.png` — Wide horizontal warm honey-maple wooden cutting board with softly rounded corners and a right-side handle tab.

### Guest sprites

All ten guest sprites use the existing Dokkaebi image as a style reference. Each was generated with the built-in ImageGen tool, using the character description below as the subject in this prompt.

> New single game sprite for the same cozy Korean snack game. The reference is for sticker art style, scale and face placement only. Subject: [description below] Original character, very cute and cuddly, colorful 2D polished chibi anime sticker with bold dark plum outlines, satin cel shading, bright glossy oval eyes and blush. Straight-on, symmetric face, centered full body with very small margins. Match the reference layout closely: the face occupies the upper middle of the body, centered CLOSED little mouth at about 47% of image height, the two open eyes centered near 37% and 63% of image width at about 40% of image height, wide belly below the mouth. Only one character with arms/paws still. No props, text, backdrop, ground, cast shadow, white backing or border. True transparent alpha.

- `public/gen/gumiho.png` — Plush blush-pink nine-tailed fox cub, cream muzzle and ears, little rose bow, nine fluffy coral-and-cream tail tips fan out BEHIND the body.
- `public/gen/haetae.png` — Plump golden-apricot mythical lion cub with muted teal scalloped mane, one tiny ivory horn above forehead, rounded ears, squishy paws, teal bell collar.
- `public/gen/bulgasari.png` — Pudgy dusty-purple metal-loving fantasy bear cub with a short upturned elephant-like snout above a visible tiny closed smile, soft bronze rounded scales on its arms, yellow mitt-like paws, a squat silhouette.
- `public/gen/samjokgu.png` — A fluffy sky-blue and cream three-legged puppy with round floppy ears, pale-blue neckerchief, two little forepaws and one central hind paw, rounded puppy muzzle.
- `public/gen/oktokki.png` — Silver-white moon rabbit with tall lavender-tipped ears, a violet crescent forehead mark, pink cheeks, lavender paws and buttery cream belly.
- `public/gen/baekho.png` — Chubby white tiger cub with ink-blue stripes, sky-blue tuft, round azure eyes, small pale-yellow bib, cream muzzle and fluffy curled tail.
- `public/gen/cheongnyong.png` — Pudgy bright-blue Korean cloud dragon with short pearly antler nubs, soft cloudlike cheek frills rather than wings, small stubby paws, fluffy blue tail and light gold belly.
- `public/gen/jujak.png` — Round vermilion mythical bird chick, sunset-red and golden layered fire-colored feathers, two small folded wings, tufted head, tiny CLOSED golden beak at the smile position, plush body.
- `public/gen/hyeonmu.png` — A snuggly navy-and-lavender turtle with a starry plum shell, round pale periwinkle face, stubby flippers and a tiny pale-mint snake curled around the shell entirely below the face. The turtle is the single centered subject.
- `public/gen/yeongno.png` — A round goofy lime-and-lilac sky monster inspired by Korean mask dance, a soft pale jade face with two tiny spiral cheek marks, woolly cloud body, fuzzy arms and a coral crest. Friendly childlike expression.

### Expanded roster art refresh

The 13 guests after Yeongno were redrawn with ImageGen using the original Dokkaebi sprite and a matching original guest sprite as style references, plus each guest's earlier sprite as the identity reference. The 1254 x 1254 transparent PNGs retain the existing monster IDs and save order. The original 12 sprites were not changed.

Shared generation prompt: redraw only the newer guest as a single original transparent-alpha game sprite, matching the original references' rich polished chibi anime sticker style, thick dark plum contours, nuanced layered satin cel shading, oversized glossy oval eyes with cream highlights, rosy cheeks, a broad expressive face, tucked paws or wings, a plush silhouette and a wide belly. Straight-on symmetrical full-body pose, small even margins, a tiny closed mouth for the feeding overlay, no text, backdrop, props, floor, cast shadow or white sticker border.

- Samjogo: plum-charcoal three-legged sun crow, golden sun halo and three tiny golden feet (Jujak reference).
- Bonghwang: rose-gold and turquoise royal phoenix, curling head plumes and layered feather wings (Jujak).
- Girin: buttercream and sage spotted unicorn-fawn, coral horn and leafy ruff (Haetae).
- Inmyeonjo: lavender songbird spirit, peach face, teal-gold crest (Yeongno).
- Jangsanbeom: white and icy-blue mountain lynx, tufted ears and pale blue streaks (Baekho).
- Sapsali: honey-caramel shaggy spirit dog, floppy ears and red bell collar (Samjokgu).
- Kkachi Horangi: marigold folk-art tiger, plum stripes, blue scarf and magpie feather (Baekho).
- Dukkeobi: sage-jade lucky toad, golden coin charm and webbed paws (Haetae).
- Eoduksini: twilight-indigo shadow spirit, golden star freckles and crescent collar (Hyeonmu).
- Cheonma: pearly-white heavenly winged horse, lavender cloud mane and pastel feather wings (Cheongnyong).
- Jara: aqua-mint Sea Palace turtle, golden-rimmed shell and pink ribbon bow (Hyeonmu).
- Bandalgom: plum-cocoa moon bear, golden crescent chest mark and leaf sprout (Bulgasari).
- Dokkaebibul: cerulean and mint will-o'-the-wisp flame spirit, lilac flame crest (Imugi).

Each new sprite has individual face alignment values in `monster-roster.js` for the feeding mouth, sip overlay and blink animation.

### Snack sprites

For the four paths below, combine the corresponding opening sentence with this shared prompt.

> Create a single original game food sprite for a cozy Korean snack game. Cute polished anime-sticker illustration, thick plum-brown contours, warm pastel highlights, intentional contours and appetizing detail, slightly angled view. Entire snack visible, centered with small even margins, crisp readable at 64 pixels. True transparent background. No text, face, hand, plate, backdrop, floor shadow, or white border.

- `public/gen/cupcake.png` — One isolated strawberry-frosted vanilla cupcake in a rose-pink pleated paper wrapper, with a glossy swirl of soft pink frosting and tiny rainbow sprinkles.
- `public/gen/chips.png` — One small stack of three curved ridged potato chips, golden amber, with glossy crisp texture and tiny salt flakes.
- `public/gen/candy.png` — One small cluster of three translucent gummy candies, one ruby pink round, one peach-orange oval and one lavender round, each slightly domed with glossy highlights and soft inner refraction.
- `public/gen/corn-dog.png` — One small golden breaded mini corn dog on a short pale wood stick, with a thin mustard zigzag on top. Tilt diagonally but fill a compact square, stick visible.

**`public/gen/chocolate-chip-cookie.png`**

> One single golden chocolate chip cookie as an isolated transparent food sprite for a cozy Korean snack game, clean glossy chibi anime sticker illustration with distinct plum-brown outline, inviting warm amber color, dark melted chocolate chips and a few small surface cracks. Round, thick, chunky cookie seen at a slight angle from overhead so the crisp golden edge and almost circular top are visible. Centered with small even margins, one cookie only, no extra crumbs, plate, hands, text, background, cast shadow, white sticker backing or props.

**`public/gen/boba.png`**

> Single isolated transparent 2D game food sticker sprite: clear takeaway cup of brown iced milk tea with round dark tapioca pearls clustered at the bottom, glossy translucent blush-pink domed lid and thick lilac drinking straw leaning slightly toward the upper right. Straight-on view, vertical full cup and straw visible, centered with minimal transparent margins. Stylized cozy chibi anime game illustration with bold plum outlines, pastel pink and caramel, warm highlights and clear readable shape. Real-world drink with recognizable tea, no face, no lettering, no logo, no label, no props, no ground or shadow.

**`public/gen/dokkaebi.png`**

> Transparent PNG game sprite, one centered full body original baby Korean dokkaebi creature for a cozy Korean snack feeding game. Absolutely no backdrop, floor, text, shadow or props. Style is Japanese chibi anime sticker game illustration with deeply plum bold rounded outlines and confident layered cel shading. The little monster is a soft pudgy tangerine-orange creature, big chocolate oval eyes with cream highlights, peach blush, a tiny CLOSED upturned W smile with no tongue, two small rounded pale yellow horns, fluffy dark-plum forelock, pointy soft ears, tiny paws held at chest height, pale butter-yellow round belly, and a lilac gingham bib BELOW the mouth. Symmetric straight-on front view, entire body visible, large head, very cute plush-toy proportions, snuggly, bright and colorful. Leave small even margins on all sides, no white backing. Make the tiny closed smile a simple line, centered, with clean uncluttered orange fur around it so the game can animate a mouth overlay.

**`public/gen/imugi.png`**

> Create a NEW isolated transparent game sprite of a single original baby Korean imugi water serpent, not the orange character shown. The input is only a reference for matching illustration style, finish, scale of face, color saturation and chibi linework. An adorable cuddly mint-green wingless water serpent curled into a thick soft lilac-and-mint spiral cushion beneath its big head, tiny lavender frills on the sides of its face, a sky blue forehead droplet marking, tiny hugging paws, pale mint belly, big glossy plum eyes, pink blush and a small closed curved smile. Soft purple and mint gradient accents. Front facing upright head, symmetric face, full body visible, subject centered horizontally, mouth centered horizontally and around half the sprite height. Cute plush animal proportions, bold deep plum lines and clean cel shading consistent with the reference. Game sprite with genuine transparent background, no text, no props, no floor or shadow, small uniform margins.

**`public/gen/kimbap.png`**

> A single glossy cucumber kimbap slice as an isolated transparent game sprite. One slice only, centered, large with small equal margins, no background, shadow, plate, utensils or text. Korean kimbap roll cross-section clearly showing dark green gim, white rice and geometric colorful strips of cucumber, carrot and yellow pickled radish. Slightly angled from front so a little of the dark green cylindrical edge is visible on the bottom right. Clean cute chibi anime food sticker illustration, professional 2D game sprite, deep plum outlines, cheerful saturated ingredient colors, glossy highlights. No white sticker backing.

**`public/gen/kitchen.png`**

> Wide landscape background for a polished cozy 2D kawaii anime sticker feeding game, full bleed art only, no characters, no foreground counter, no food or tray, no lettering, no UI. Straight-on mostly symmetrical warm cream Korean home kitchen with a large arch window at LEFT with soft pale warm sun through it and blurry peach rooftops, simple sage tiles across the lower wall, small floating wooden shelf of peach and pink ceramics on RIGHT, small potted plant. The center has a mostly empty light warm-cream wall because a large character sprite goes there. Soft flat pastel cel shading, delicate warm outlines, simple shapes in muted pale cream and mint, subtle paper grain, cozy late morning, professional illustrated game background.

**`public/gen/kimbap-sheet.png`**

> One isolated widescreen game food sprite, an open rectangular Korean gim seaweed sheet topped with a thin evenly spread layer of white short-grain rice, straight overhead view with zero perspective. Dark deep green nori border clearly visible on all four edges; scatter no rice outside. No filling whatsoever. Long edge horizontal. Occupy almost the entire canvas edge to edge with a little clean transparent margin. Sticker-like cozy hand-painted chibi anime food illustration with lightly textured individual rice grains and warm outlines; realistic enough to read immediately as ingredients for cucumber kimbap. Transparent background, no plate, board, words, wrapper, props, hands, extra shapes or ambient shadow.

**`public/gen/kimbap-roll.png`**

> One long intact Korean cucumber kimbap roll, horizontal straight side view with a very slight overhead angle, as an isolated transparent cozy chibi anime sticker sprite. Cylindrical sushi-like roll fully wrapped in glossy deep dark green nori; a tiny hint of white rice and cucumber orange carrot and golden pickled radish visible at the RIGHT end, rounded tips. Full roll uncut and straight, long cylinder approximately 4 to 1 length to diameter. Centered, nearly edge to edge on a wide landscape canvas with minimal margin. Draw in a cozy Korean snack game style with detailed nori highlights and rich green tones. Transparent background, no knife, plate, slice, mat, hands, text, props or shadow.
