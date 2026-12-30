# makefun-the-ice-remembers

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/CWH6666/makefun-the-ice-remembers/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/CWH6666/makefun-the-ice-remembers/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**The Ice Remembers** is a three-end curling exhibition. You play red against yellow. You have the opening hammer, so yellow throws first and you get the last stone.

## How to play

Press **Space** or click **Start Match**. Each side throws four stones per end.

| Action | Mouse | Keyboard |
| --- | --- | --- |
| Aim | Move over the ice, click to lock, click again to reposition | ↑ / ↓ |
| Weight | Wheel, drag the slider, or click a preset | ← / → |
| Curl | Select a turn | Q / E, X for straight |
| Deliver | Click Deliver | Space |
| Sweep | Press again and hold during travel | Release Space, then hold it again |
| Fast-forward yellow | Hold the yellow action button | Hold F |
| Pause or mute | Top right buttons | Esc or M |
| Continue or rematch | Next End or Play Again | Space, or R after the match |

Hold Shift for finer aim or weight. A guard stops short of the rings, a draw reaches the button, and a hit can knock another stone out. The dashed line predicts your unswept shot up to first contact.

**Spend your 2.2 seconds of sweeping carefully.** Sweeping straightens your shot and carries it farther. Once everything stops, the turquoise groove can steer any later stone and reduce drag. Follow a groove at a shallow angle to ride it, or cross it sharply to avoid it. The gray forecast shows clean ice when the difference is measurable. All grooves clear between ends.

Only stones touching the house count. The closest team scores one for each stone nearer the button than the other team's best. The team conceding points gets the next hammer. An empty house or equal nearest distances leave the score and hammer unchanged. Tied matches continue with two stones per side in each extra end.

## Run it

Open [game/index.html](game/index.html) in a modern browser. The game runs offline without a server or installation. Add `#shot1` through `#shot4` to the URL for frozen replay scenes. Remove the hash to play.

With Node.js 24, run `MAKEFUN_OUTPUT_DIR=/tmp/out-curling30 node main.ts` to package the game, four captures and dossier.

---
<sub>Entered on [make.fun](https://make.fun/?ref=mt21yeqc&utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
