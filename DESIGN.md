# Isla and the Tangled Times — design notes (sequel to Isla and the Five Worlds)

Source: ~/Desktop/Isla_and_the_Tangled_Times_Complete_Series.pdf (10 parts, 225 pages).
Engine: copied from ../Isla and the Five Worlds (Three.js r128, no build step). Port 7866.
localStorage keys: `isla6-settings`, `isla6-progress`, `isla6-missed`, `isla6-recent`, `isla6-stats`.
Default word mix: One 0 / Two 50 / Three 50 (Ryan asked for a Two/Three Bee focus).

## Levels (8 x 3 challenges = 24 x 10 words)
| # | id | Name | Letters | Challenges |
|---|----|------|---------|-----------|
| 1 | school | BASIS Scottsdale (Part 1) | BEIGE | Library prank · The Chalkboard (orbit) · The Wobbly Doors |
| 2 | forest | The Silver Forest (Part 2) | WAVES | Run from the Time Wave · The Genius Quiz · Kuromi's Plan (faces on guards) |
| 3 | hall | Hogwarts at Thanksgiving (Parts 3-4) | FEAST | Sorting Hat · The Woven Day (choice) · The Great Kuromi Catch (clue puzzles) |
| 4 | kierland | Kierland & the Quarter (Part 5) | SHOPS | Kuromi Loose · The Kuromi Show · Untying the Giant Knot (knot) |
| 5 | house | Isla's House, two stories (Parts 6-7) | GHOST | Living Room Goes Wobbly · Words Come Off the Page · Soup for Breakfast |
| 6 | snow | Hogwarts in the Snow (Part 7) | COUNT | Counting to Stay Solid · Homework Gobbler (choice) · The Web Closes In (basement) |
| 7 | tapestry | Into the Tapestry (Parts 8-9) | WOVEN | Stuck in the Parade · Gray Guards Attack · Katie in the Picture (knot) |
| 8 | gym | December 8th (Part 10) | WORDS | The Great Wave (choice: let go) · The Last Knot (knot) · The Spelling Bee |

## New gameplay
- **Knot challenges**: loops carry math expressions; tap the loop tied LAST (biggest value), then spell to untie it.
- **Catch puzzles**: read Luna/Dovewing/Jayfeather clues, tap where Kuromi will land.
- **Story choices**: a dialog line can be a choice; the wrong pick shows what happens and asks again.
- **Helper power**: each correct word fills 1 of 3; full = "Second Look" (the word flashes again).
- **Review words**: up to 2 of the 10 words come from the tricky-word list (spaced practice).
- **Stars**: 3 = no misses, 2 = up to 2 misses, 1 = finished. Best kept per challenge.
- **Souvenirs**: one of Kuromi's souvenir hats hidden in each world; wear them from the Wardrobe.

## Cutscenes (CINE)
intro, lab, weaver, wave, wrist, pulled, tail, baku, knot, notebook, visitors, evilclub,
netfall, nothing, miffy, taken, loom, nextto, goinghome, bee-end.

## Graphics upgrades
Bloom + vignette/grade post-processing (high quality only), swaying instanced grass,
glowing thread curves, richer characters.

## Music
New sequencer with written melodies: tangled (main), mischief (Kuromi), feast, show (pop),
web (spooky needles), guards (action), gobbler (chase), woven (music box), snow, goodbye, bee.
