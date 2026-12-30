# Munchkaebi

## The game

Pick a little monster inspired by Korean folklore, see what it’s craving, prepare a real-world snack, and serve it one bite or sip at a time. The monster’s face, body language, and eating sounds tell you how it feels about your choice. The mood is cozy, with a little deduction as you connect clues to recipes and discover what each monster loves.

The reference image guides the art direction. Use big expressive faces, thick sticker-like outlines, pastel kitchen colors, and glossy food close-ups. Make the monsters colorful and cuddly, with distinct silhouettes and eating animations. Keep the monster’s face and the serving tray in view together. Center the kitchen scene on desktop and let it reflow for iPhone and Android tablet layouts later. Use original monster designs and a kitchen-table interface. Leave out livestreaming, audience counters, and livestream earnings.

## Proposed first playable

Start with one kitchen, two selectable monsters, three snacks, and one complete meal that can be replayed with either monster. The first playable runs in a desktop browser with mouse and trackpad controls. Use clicks to select, short drags to prepare, and drag or click to serve. Aim for a meal that takes roughly one to three minutes. Roster, recipes, and session length are prototype proposals.

1. **Pick a monster.** The chooser shows both monsters and a hint for the selected monster’s current craving, such as “Something crunchy, please!” Previously discovered tastes appear in its profile.
2. **Prepare a dish.** Pick a recipe and finish it with two or three tactile actions. For example, slice cucumber, roll rice and nori, and cut the roll into bites. Each step visibly changes the food and has a distinct sound.
3. **Feed and watch.** Serve individual bites or sips and see anticipation, eating or drinking, and a reaction. A favorite might prompt wide eyes and a little bounce. A snack the monster dislikes might get a polite nibble and a small shake of the head.
4. **Remember and replay.** End the meal by revealing any taste learned from the food served. Save that discovery to the monster’s profile and let the player choose another monster or prepare another meal.

### How preferences affect play

Give each monster lasting preferences and a craving for the current meal. Show a few readable traits on each recipe card, such as `crunchy`, `chewy`, `bouncy`, `sweet`, and `savory`. A craving matches when the snack has all the traits in its hint. Use three baseline reactions for lasting tastes: delighted for a favorite, hesitant for a dislike, and content otherwise. If a snack matches both a favorite and a dislike, the dislike determines the baseline reaction. A separate gesture can acknowledge a craving match. Save a favorite to the profile when the monster shows its delighted reaction. Let every meal finish so experimenting is low-stakes.

For example, “Something sweet with a little bounce” points to boba by combining two visible recipe traits. A chewy chocolate chip cookie shares the sweet trait. Either choice lets the meal continue. Reactions reveal lasting favorite traits so a player can learn something even when a snack misses the craving.

### Proposed starter monsters

- **Dokkaebi (도깨비).** A plump tangerine-colored sprite with a crooked grin and a delighted hop when it bites into its favorite savory snack. The character borrows its playful streak from the mischievous dokkaebi of Korean folklore. [National Folk Museum of Korea](https://folkency.nfm.go.kr/en/topic/detail/11917)
- **Imugi (이무기).** A mint-and-lilac water serpent that coils like a plush toy and uncurls when it spots a favorite chewy snack. The character draws on the imugi’s connection with water and dragons. [National Folk Museum of Korea](https://folkency.nfm.go.kr/en/topic/detail/10415)

### Proposed starter snacks

| Snack | Preparation | Serving and sound |
| --- | --- | --- |
| Boba milk tea | Scoop pearls, pour milk tea, and push in a wide straw. | Serve in sips. Animate pearls moving up the straw, then play a slurp and a soft chew. |
| Chocolate chip cookie | Press a dough ball flat and add chocolate chips. Animate a short bake. | Serve bite-sized pieces with a soft snap and a chewy center. |
| Cucumber kimbap | Lay out the filling, roll the seaweed and rice, and slice the roll. | Serve individual slices with a cucumber crunch. |

Use these three to test pouring, pressing, rolling, and the difference between drinking and eating. Cupcakes, chips, candy, and other junk-food favorites are candidates for the next menu pass once the prep and feeding loop feels good.

## Build order

| Phase | Build | Ready to move on when |
| --- | --- | --- |
| 1. Prove the first bite | Build the desktop browser kitchen with one placeholder monster and one piece of kimbap. Wire feeding to anticipation, bite, chew, and reaction. Sync one bite sound with the animation and include mute. | Feeding feels responsive with mouse and trackpad, the bite reads clearly, and audio starts after interaction. |
| 2. Connect the kitchen to the table | Add kimbap preparation and carry the resulting slices to the feeding tray. Add the monster chooser and an end-of-meal replay action. | A first-time player can choose, prepare, feed, and start another meal without a walkthrough. |
| 3. Make choosing food matter | Add the second monster, boba, cookies, preference and craving rules, and a local record of discovered tastes. | The same snack produces visibly different reactions for the two monsters. A player can use a hint to choose a plausible recipe, discover a favorite, and find that discovery after reopening the game. |
| 4. Polish the desktop playable | Replace placeholders with original sticker art, layer prep and serving sound effects, and verify layout at varied desktop window sizes. | Prep and feeding are legible with sound muted. Audio and animation stay in sync with sound on. A player can serve both food and drinks and replay a full meal. |
| 5. Adapt for mobile and tablet | Reflow the scene for iPhone and larger Android tablet screens. Check touch controls, drag distances, layout, and sound on physical devices. | A full meal works comfortably on both devices and the face and serving tray remain visible together. |

## Implementation outline

- **Game states.** Monster choice → preparation → feeding → meal recap. Track the current recipe step and lock each bite or sip while its animation plays so repeated input cannot consume it twice.
- **Content.** Define monsters, recipes, and preparation steps as data. Each monster specifies tastes, eligible cravings, and reaction assets. Each recipe specifies its tags, steps, and plated bite art. New dishes can reuse preparation gestures and sound cues.
- **Art and audio.** Create layered monster art for idle, anticipation, bite, chew, and reaction poses. Give each recipe ingredient, intermediate, and plated art. Start with a small sound library for slicing, squishing, crunching, chewing, and plating. Pair sound cues with visible actions and include a persistent sound toggle.
- **Platform.** Build for the desktop browser first. Use input handling that can share gestures between mouse and touch, a responsive 2D layout, and local saving for discovered tastes and sound settings. Decide whether the iPhone and Android tablet versions need installation after the desktop playtest.
