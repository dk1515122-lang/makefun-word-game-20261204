# WORDSPROUT
Grow the word. Don't break it.

## How to play

- Start with a 3-letter seed word, such as **CAT**.
- Each turn deals one face-up letter tile. Insert that letter somewhere in the word — front, middle or end — so the result is in the garden word list.
- Placement is the skill: every intermediate has to be a word, and where you put a letter decides what can grow next.
- If no insertion works, the tile is a weed. **Compost** it: spend 1 of your 3 tokens to discard it and draw again. If no gap fits and no tokens remain, the vine withers and the game ends.
- A successful growth scores `letter value × new word length + 5 × streak`. The streak counts consecutive growths; composting resets it to 0.
- Every 4 growths restores +1 compost token (never above 3).
- Reaching a 10-letter word is **FULL BLOOM**: +250 bonus points and a victory.
- Ranks at game over: under 100 **Seedling**, 100–249 **Sprout**, 250–449 **Bloom**, 450–699 **Wordtree**, 700+ **Grand Wordtree**.
- **Browser controls:** click any gap in the word, or type the whole new word and press `Enter`.
- **Terminal controls:** type the new word, `compost`, or `quit`.

## The wordplay

WORDSPROUT is a word game about position, not anagrams. You never rearrange the vine: you add one letter at a time, and every intermediate must be in the garden word list. That means where you drop a letter decides which letters can grow next. A tempting word can paint you into a corner while a humbler branch keeps the garden open, so the strategy is choosing the route, not just finding a word.

## Run it

**Browser:** open `game.html`. It is one self-contained file with inline CSS, inline JavaScript and an embedded garden word list — no setup, no network, no external assets.

**Terminal / demo:** run `node main.ts`. On a terminal it starts the interactive game. With stdin closed — the way a grader runs it — it plays one deterministic demo game from CAT (RNG seed `20261204`) and exits 0. Use `node main.ts --demo` to force the demo, or `--seed N` to choose another demo seed. Two runs with the same seed print byte-identical output.

Running `node main.ts` also copies `game/` (whose `index.html` is the same self-contained page as `game.html`) and `screenshots/` into the output directory (`$MAKEFUN_OUTPUT_DIR`, or `/output` in the grader) and writes `dossier.json` there using the vendored library in `vendor/`.

`main.ts` is plain-JavaScript-syntax TypeScript for Node 22+ type stripping (and Node 24).

## Built for make.fun

[![make.fun entry](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dk1515122-lang/makefun-word-game-20261204/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dk1515122-lang/makefun-word-game-20261204/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

[Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) on [make.fun](https://make.fun).

## License

MIT. See [LICENSE](LICENSE).
