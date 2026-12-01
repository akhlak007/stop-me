# Can You Stop Them? · Daily Siege

A 60-second lane-defense game made for Reddit. Robots are storming the campus gate across 5 lanes. Grab energy, deploy defenders and hold the line.

Everyone in the subreddit gets **the same waves every day**, plus a **daily twist** that changes how the siege plays. You can then compare scores on the daily leaderboard.

## How to play
The in-game **How to play** button (shown automatically before your first run) explains the controls and every defender's power.

- **Collect energy.** Tap the falling orbs.
- **Deploy defenders.** Pick a card, then tap a lane.
- **Rally.** Fill the bar, then hit Rally to power up your defenders.
- **Win** by surviving the waves without letting the robots through. Each lane has one rescue drone that saves you once.

## Modes
| Mode | What it is |
|---|---|
| Daily Drill | 60 seconds, 3 stages. Stop every robot in a stage and the next one starts at once: Stage 1 *Scouts*, Stage 2 brings today's **twist** (Stealth Shades, Jet Strike, Shield Wall, Drone Swarm or Gold Rush), Stage 3 is the **Final Wave** led by a Mega Maul. Stall and the next stage comes anyway. Clear all three to save the campus early for a time bonus. Same squad of 5 defenders for everyone today. |
| Full Daily Defense | The full siege with today's waves and twist. |
| Campaign: Campus Siege | 15 levels across 5 zones, each with its own rule, exclusive villain and a defender to unlock. Stars are saved on the device. |
| Endless | Fresh random waves every run (inside the campaign screen). |

## Campaign zones
The zones are real places at MIST. Professor Fizzbolt helps you all campaign… until level 5-3, where he reveals he sent the robots himself.

| Zone | Rule | Exclusive villain | Unlocks |
|---|---|---|---|
| MIST Plaza | Learn the basics; 1-3 is a Last Stand with fixed energy | — | Fahim, Tether, Zub, Mushi |
| Osmany Hall at Night | Dark hall; 2-3 is a Power Outage (energy only from KOs) | Shade: invisible until a defender is close | Portal |
| Twin Towers Rooftop | Skylights block tiles; 3-3 is an Air Raid | Jet Drone: flies over defenders, half damage from ground shots | Aj and Raks |
| Monpura Lake | Flooded lanes: build only on rafts; 4-3 adds storm lightning | Diver: ducks underwater; a hex stops it | Swag |
| The Secret Lab | Conveyor belts slide defenders forward; 5-3 is the Breaker boss | Shield Bearer: frontal shield blocks shots | — |

## A new arena and twist every day
Arena and twist rotate separately, so the same combination only returns every 70 days. **On weekends two twists stack.**

**Arenas:** Main Gate (classic) · Night Raid (glowing orbs give 35 energy) · Monsoon Storm (lightning strikes the lead robot every 8 s, orbs wash away fast) · Heatwave (robots overheat and lose health, cards recharge slower) · Winter Fog (fog hides the far half of the road; watch for red eyes)

**Seasons:** the real-world season (Winter, Spring, Monsoon, Autumn) changes the Main Gate's light and weather (falling leaves, blossom, mist or drizzle) and starts a new season leaderboard.

**Twists (14):** Rush Hour · Energy Storm · Armored Robots · Supercharged · Combo Frenzy · Supply Drop · Glass Cannon · Swarm · Golden Robots · Giant Robots · Mini Swarm · Lucky Orbs · Overclock · Meteor Shower

## Professor Fizzbolt
The professor who built the robots for the science fair (they escaped) is your guide. Before each round he briefs the arena and twist in a dialogue that waits for the player (OK for the next line, GO to start, or Skip), then reacts during battles (big waves, the boss, lightning, meteors, close calls) and comments on your result, with typed speech bubbles and a chirpy electronic voice. He is an original character drawn in SVG.

## The menu
A self-playing battle runs behind the menu in today's arena. Today's twist is revealed with a slot-machine spin, a threat meter rates the day from Chill to Brutal, tomorrow's arena is teased, and tips rotate underneath. Every arena has its own ambient soundscape, and every defender has their own attack and power sounds.

## Reddit features
- **Your name:** players are greeted by their Reddit username and their row is highlighted on the leaderboard.
- **Daily post:** a new "Daily Siege #N" post is created automatically every day at 00:05 UTC. Moderators can also create one from the subreddit menu ("Can You Stop Them? · New daily siege post").
- **Leaderboard:** your best Drill and Defense score of the day is saved. You see your rank, "better than X% of defenders" and today's top 5.
- **Siege meter:** every robot anyone in the subreddit stops fills a shared daily meter. Reach 600 and everyone starts tomorrow with a Campus Shield (+50 energy).
- **Season leaderboard:** each player's best Drill score of every day adds up over the season. Switch between Today and Season on the result screen.
- **Yesterday's champion** is shown on the menu, and players' daily streaks (🔥) appear on the leaderboard.
- **Poll:** before playing, vote on "Who would you deploy first?" and see how the subreddit voted.
- **Share:** post your result (stars, score, twist) as a comment on the day's thread, once per day.

## Developing
```bash
npm install
npx devvit login          # log in with your Reddit account
npx devvit upload         # first upload creates the app on developers.reddit.com
npx devvit playtest r/YOUR_TEST_SUB   # installs it on your test subreddit with live reload
npm test                  # type check and build
npm run test:unit         # server tests
npm run upload            # upload a new version
```

Project layout:
- `public/`: the game (HTML, CSS, JS modules, art, music). `index.html` is the in-feed view; `drill.html`, `daily.html` and `campaign.html` open in the expanded view.
- `src/client/bridge.ts`: connects the game to Reddit (expanded view, opening the thread).
- `src/server/server.ts`: the API (daily info, poll, leaderboard, comments) and the daily post scheduler.
- `src/shared/rules.ts`: the twist and siege-number rules, shared with the game.

## Credits
- Game design, code and art: the "Can You Stop Them?" team. The game started as a university project inspired by tower-defense classics like Plants vs. Zombies, and was built with help from AI tools.
- Title font: Russo One by Jovanny Lemonad (SIL Open Font License, see public/assets/RussoOne-OFL.txt).
- Background art upscaled 2× with the EDSR super-resolution model.
- Battle music: "Battle Theme A" by cynicmusic (CC0, OpenGameArt.org).
- Zone and stage themes (`track-*.mp3`: plaza, night, rooftop, lake, lab, final wave): original, synthesized for this game. The music changes with the arena or campus zone, with the Drill's twist stage and daily Level 2, and switches to the final-wave theme for final waves and bosses.
- Menu music: the team's own.
