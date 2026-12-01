# Isla and the Tangled Times

The sequel to *Isla and the Five Worlds*: a 3D spelling adventure built on the family's ten-part story *Isla and the Tangled Times*. It's a static site with no build step, so open `index.html` through any web server.

```bash
python3 -m http.server 7868
```

## Story and chapters
Fifteen days before the all-school Spelling Bee, things from every time and every world start showing up in Scottsdale. Something with far too many arms, the Tangler, is weaving every time into one great knot, and it wants the Keeper.

The team grows as the story goes. It starts with just Isla and Kuromi. Then come Marie Curie and Katherine Johnson (later little Manya and Katie), Hermione, Luna and the ThunderClan warriors, Baku, George the Terrible and Shoe-mi, the Zero, Miffy and Bilbo.

There are 24 challenges of 10 words each:

| # | Chapter | Challenges |
|---|---------|-----------|
| 1 | BASIS Scottsdale | Kuromi in the Library · The Woman at the Chalkboard · The Wobbly Doors |
| 2 | The Forest of the Clans | The Time Wave · The Genius Quiz · Kuromi's Plan |
| 3 | Hogwarts at Thanksgiving | The Sorting Hat · The Woven Day · The Great Kuromi Catch |
| 4 | Kierland and the Quarter | Kuromi Loose in Kierland · The Kuromi Show · Untying the Giant Knot |
| 5 | Isla's House (two stories; bedroom and playroom upstairs) | The Living Room Goes Wobbly · The Words Come Off the Page · Soup for Breakfast |
| 6 | Hogwarts in the Snow | Counting to Stay Solid · The Homework Gobbler · The Web Closes In |
| 7 | Into the Tapestry | Stuck in the Parade · The Gray Guards Attack · Katie in the Picture |
| 8 | December 8th | The Great Wave · The Last Knot · The Spelling Bee |

There are 21 cutscenes, roughly 40 to 75 seconds each. All can be skipped and replayed from **Chapters**.

## Gameplay
- **Words:** Two Bee and Three Bee by default (One Bee 0%, adjustable in Settings). About half of each challenge's words come from that scene's own story words, and up to 2 are review words you missed before.
- **Clues:** what a word means (shown under the card, like Manya and Katie's quizzes).
- **Helper power:** every right word fills it. When it's full, the word can be shown again ("Second Look").
- **Stars:**
  - 3 stars for no misses.
  - 2 stars for up to 2 misses.
  - 1 star for finishing.
- **Knots:** tap the loop tied *last* (the biggest math answer), then spell to untie it (last in, first out).
- **The Great Kuromi Catch:** read the clues, then tap where Kuromi will land.
- **Story choices:** the Woven Day, the Homework Gobbler and the Great Wave. A wrong choice plays out, then the question is asked again.
- **Kuromi's souvenirs:**
  - A hat is hidden in each chapter.
  - Two more hats are earned with stars: 40 stars for Kuromi's hood, all 72 for the space helmet.
  - Wear them from the **Wardrobe**.

## Graphics and music
- **Graphics:** bloom and a soft vignette/colour grade (off in Battery saver), swaying instanced grass, glowing thread tubes and woven (stitched) materials.
- **Music:** synthesized with Web Audio, with written melodies, pads, bass lines and drums. The themes include:
  - tangled (main)
  - mischief (Kuromi)
  - feast
  - show
  - web (spooky, clicking needles)
  - guards (action)
  - gobbler (chase)
  - woven (music box)
  - snow, home, soup, school, forest
  - goodbye
  - bee

## Files
- `js/story.js`: dialog, challenges, captions, word clues and themed word pools.
- `js/cast.js`: the new characters and the hats.
- `js/team.js`: people and cats.
- `js/characters.js`: Isla.
- `js/kit.js`: shared world pieces, plus knots, crowds and the challenge stage.
- `js/w_*.js`: one file per chapter, including that chapter's cutscenes.
- `js/cinema.js`: the cutscene player.
- `js/spell.js`: spelling.
- `js/game.js`: the game flow.
- `js/audio.js`: sound and music.
- `js/core.js`: the renderer and the glow pass.

Saves are kept in localStorage (`isla6-progress`, `isla6-settings`). Bump the `?v=` on the script tags when the JS changes.

Testing: open `?test` for `js/dev-test.js`. It provides a fake clock, `__run(world, stage, steps)` and `__step(n)`, and works even with a hidden tab. `window.__cineSpeed = 25` fast-forwards cutscenes.

Kuromi, Baku and Miffy, Hermione, Luna and McGonagall, the Warriors cats, Bilbo, and Marie Curie and Katherine Johnson as storybook characters belong to their owners and histories. Keep this as a private family game.
