<h1 align="center"><a href="https://agentdimensions.com"><img src="screenshots/banner.jpg" alt="Agent Dimensions, a Claude Code mod"></a></h1>

<p align="center"><b><a href="https://agentdimensions.com">Website</a> · <a href="#install">Install</a> · <a href="#dimensions">Dimensions</a> · <a href="#cards">Cards</a> · <a href="#settings">Settings</a> · <a href="#privacy">Privacy</a></b></p>

<p align="center">A Claude Code mod that turns your sessions into an RTS-style map. Every session and its agents walk around as characters, heading to the area for what they're doing: reading code, editing files, running commands, web and MCP, or planning. Idle agents wander.</p>

<table>
<tr>
<td width="33%" valign="top">🗺️ <b>Living map</b><br>Agents walk to the area for what they’re doing, and say it in a bubble.</td>
<td width="33%" valign="top">🌀 <b>Portals</b><br>Agents step in and out of them, and so do you, between dimensions.</td>
<td width="33%" valign="top">❗ <b>Needs you</b><br>An agent waiting on you is flagged, with a chime, and a notification where your terminal or app shows them.</td>
</tr>
<tr>
<td width="33%" valign="top">📜 <b>Character sheets</b><br>Level, health (context), focus (cache), usage left and estimated cost.</td>
<td width="33%" valign="top">🐉 <b>Boss fights</b><br>A failing test run summons a boss. Passing tests slay it.</td>
<td width="33%" valign="top">💎 <b>Loot and badges</b><br>Finished helpers drop their reports as loot. Eight badges to earn.</td>
</tr>
<tr>
<td width="33%" valign="top">💬 <b>Chat built in</b><br>Read a session’s last line and reply from its card.</td>
<td width="33%" valign="top">🧪 <b>Potions</b><br>Compact your own chat from its card when health runs low.</td>
<td width="33%" valign="top">🌿 <b>Git at a glance</b><br>Saved, uncommitted, unpushed or in conflict, by color.</td>
</tr>
</table>

## Install

Paste this into Claude Code:

```
Install the Claude Code mod at https://github.com/Piped-Creations/agent-dimensions by following the "For agents" section of its README.
```

<details>
<summary><b>Install it yourself</b></summary>

At the prompt of a terminal Claude Code session:

```
/plugin install agent-dimensions --marketplace Piped-Creations/agent-dimensions
```

Answer `y` to add the marketplace, then press Enter for the user scope.

From a shell:

```
claude plugin install agent-dimensions --marketplace Piped-Creations/agent-dimensions
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Piped-Creations/agent-dimensions`, then **Add plugin**.

</details>

### Updates

Claude Code doesn't update mods from other marketplaces by itself. To update now:

```
claude plugin marketplace update agent-dimensions
claude plugin update agent-dimensions
```

then `/reload-plugins`, or start a new session. To get updates from now on without asking: `/plugin`, **Marketplaces**, **agent-dimensions**, turn on auto-update. The map also says when a new version is out (see [Privacy](#privacy)).

### For agents

1. Run this in a shell:

   ```
   claude plugin install agent-dimensions --marketplace Piped-Creations/agent-dimensions
   ```

2. If it reports `Successfully installed plugin: agent-dimensions`, tell the user it's installed and loads in sessions started from now on. In a new session, `/portal` opens the map.
3. If it fails, show the user the error. Don't retry with different flags.

## How to play

Agent Dimensions isn't a game you steer. You play it by working in Claude Code, and the map reacts to what your sessions and agents do. Your part is to watch, and to step in when an agent needs you.

1. **Open the map.** In the desktop app (Code tab) it opens by itself. In a terminal, run `/portal`. Nothing shows in the VS Code extension, mobile or claude.ai (see [Where it works](#where-it-works)).
2. **Start working.** Every open Claude Code session becomes a character, and every subagent it launches becomes a smaller helper beside it. Each walks to the area for what it's doing: reading code, editing files, running commands, web and MCP, or planning. Idle agents wander. A bubble over each one says what it's up to.
3. **Watch the cards.** Each session has a character sheet under the map with its level, health, focus, usage and cost. See [Cards](#cards) for what every bar means.
4. **Answer the "!".** An agent waiting on you (a permission prompt or a question) gets an amber "!" over its head, a chime, and a system notification. Switch to that session and answer it.
5. **Use the card buttons.**
   - **💬 Chat** shows a session's last line and lets you reply from the card.
   - **🧪 Potion** appears on your own card at 75% ❤ or less. Click it, then **Drink**, to compact the chat before health runs out.
   - **More ▾** opens a medium card to its full sheet.
   - **🏺 Artifacts** and the **🖼️ Published** tab open pages your sessions published.
6. **Switch dimensions.** Run `/portal <name>` (for example `/portal neon`), or pick one in **⚙ Settings**. A portal plays as you step through. `/portal dimensions` lists them all.
7. **Earn things.** Sessions gain XP and levels from tokens worked. A failing test run summons a boss, and passing tests slay it and drop loot. Finished helpers leave their reports as loot. Eight [badges](#cards) are there to earn.

### Quick start

```
/portal                 open the map
/portal dimensions      list the dimensions
/portal medieval        step through to one
/portal cards full      show full character sheets
/portal layout map      show the map alone
/portal window          the map in a window of its own
/portal help            every command
```

### Tips

- A low **🔮 Focus** isn't a problem. It's the prompt cache cooling while a session sits idle, and it refills as you work.
- The map shows folder names and branches. Check before you share a screenshot.
- Sounds and notifications are separate settings. `/portal sound minimal` and `/portal notify minimal` keep only the ones that need you.
- Desktop and terminal each remember their own dimension, and tall and wide desktop panes each remember their own layout.

## Dimensions

Twelve of them. Click a picture to see it full size, cards and all.

<table>
<tr>
<td align="center" width="33%"><a href="screenshots/neon.jpg"><img src="screenshots/maps/neon.jpg" alt="The Neon City map"></a><br><b>Neon City</b><br><code>/portal neon</code></td>
<td align="center" width="33%"><a href="screenshots/tribe.jpg"><img src="screenshots/maps/tribe.jpg" alt="The Tribe map"></a><br><b>Tribe</b><br><code>/portal tribe</code></td>
<td align="center" width="33%"><a href="screenshots/cats.jpg"><img src="screenshots/maps/cats.jpg" alt="The Cats map"></a><br><b>Cats</b><br><code>/portal cats</code></td>
</tr>
<tr>
<td align="center" width="33%"><a href="screenshots/space.jpg"><img src="screenshots/maps/space.jpg" alt="The Space Station map"></a><br><b>Space Station</b><br><code>/portal space</code></td>
<td align="center" width="33%"><a href="screenshots/pirates.jpg"><img src="screenshots/maps/pirates.jpg" alt="The Pirates map"></a><br><b>Pirates</b><br><code>/portal pirates</code></td>
<td align="center" width="33%"><a href="screenshots/reef.jpg"><img src="screenshots/maps/reef.jpg" alt="The Reef map"></a><br><b>Reef</b><br><code>/portal reef</code></td>
</tr>
<tr>
<td align="center" width="33%"><a href="screenshots/medieval.jpg"><img src="screenshots/maps/medieval.jpg" alt="The Medieval map"></a><br><b>Medieval</b><br><code>/portal medieval</code></td>
<td align="center" width="33%"><a href="screenshots/aliens.jpg"><img src="screenshots/maps/aliens.jpg" alt="The Aliens map"></a><br><b>Aliens</b><br><code>/portal aliens</code></td>
<td align="center" width="33%"><a href="screenshots/trippy.jpg"><img src="screenshots/maps/trippy.jpg" alt="The Trippy map"></a><br><b>Trippy</b><br><code>/portal trippy</code></td>
</tr>
<tr>
<td align="center" width="33%"><a href="screenshots/bytes.jpg"><img src="screenshots/maps/bytes.jpg" alt="The Bytes map"></a><br><b>Bytes</b><br><code>/portal bytes</code></td>
<td align="center" width="33%"><a href="screenshots/office.jpg"><img src="screenshots/maps/office.jpg" alt="The Office map"></a><br><b>Office</b><br><code>/portal office</code></td>
<td align="center" width="33%"><a href="screenshots/dashboard.jpg"><img src="screenshots/maps/dashboard.jpg" alt="The Dashboard map"></a><br><b>Dashboard</b><br><code>/portal dashboard</code></td>
</tr>
</table>

**Make your own:** a dimension is a folder of pictures and settings, no code. Describe one and Claude makes it (`/agent-dimensions:make-dimension a moon base`), or draw it yourself; share it, or send it in a pull request. See [dimensions/README.md](dimensions/README.md).

## Cards

<img src="screenshots/cards.jpg" width="640" alt="A full card with a boss fight, loot, badges and quests, beside two medium cards: one leveling up, one waiting for you">

<details>
<summary><b>How to read a card</b></summary>

Each session gets a character sheet under the map. Hover anything on it to see what it means.

- **Top:** model, level and 💰 estimated cost. Levels come from tokens worked.
- **❤ Health:** context left. It drains past 200k and empties where the chat auto-compacts, if that's on.
- **🔮 Focus:** how warm the prompt cache is, meaning the share of recent work served from cache. It drains while the session sits idle (the cache lasts about 5 minutes, or an hour on some plans) and refills as you work.
- **⚡ Stamina and ✦ Mana:** 5-hour and 7-day usage left. With no 5-hour limit, the 7-day limit shows as ⚡.
- Full cards always show ❤, 🔮 and ⚡ so they line up. Before the first reading they sit at 100%, 0% and 0%.
- **Medium cards** (the default) show the top, health, focus and agents. **More ▾** opens one card at a time to its full sheet.

Along the bottom of each card:

- **💬 Chat:** see the session's last line and reply. A reply to your own session goes in as your prompt; a reply to another session arrives there as a message from this one.
- **🧪 Potion:** shows on your own card at 75% ❤ or less. Click it, then **Drink**, to compact the chat between turns. A session can only compact itself, so other sessions' cards don't show it.
- **Git:** the branch icon at the left of a full or medium card's last line, before its artifacts. Green when all is saved, amber with files not committed, blue with commits not pushed, red with conflicts. Hover it for the branch, worktree, folder, what isn't committed or pushed, and the last commit.
- **🏺 Artifacts:** your session's five newest published artifacts. Click one to open it.

</details>

<details>
<summary><b>Loot, bosses, quests and badges</b></summary>

- **Speech bubbles:** agents say what they're doing ("Editing rts.ts", "Googling …").
- **Helpers:** subagents get small dashed cards in their main agent's color, with a class like [Scout], [Strategist] or [Adventurer].
- **Level ups:** a small note pops over the card's model line (the card doesn't grow), and sparkles appear over the agent on the map.
- **Loot:** a finished helper leaves its report in a loot slot (📜 Scout, 🗺️ Strategist, ⚔️ Adventurer …). Hover a slot to read whose it was, the task and the report. New reports stay lit for 10 minutes so you know to look.
- **Boss fights:** a failing test run (`npm test`, `pytest`, `cargo test` …) summons the dimension's own boss beside the session on the map and on its card (a dragon in Medieval, a kraken in Pirates, a paper jam in Office), growing with each failed run. Passing tests slay it, drop loot and earn the 🗡️ Bugslayer badge.
- **Quests:** the main agent's to-do list, with a done count. Hover it to read the list.
- **Achievements:** 🖼️ Publisher, 🎉 Full party, 💎 Millionaire, ⭐ Veteran, ✅ Questmaster, 🦉 Night owl, 🧪 Alchemist and 🗡️ Bugslayer. A full card shows all eight and lights the ones its session earned. Hover any badge to see how to earn it.
- **Published artifacts:** a newly published artifact puts a blue picture bubble over its agent for about a minute. The **🖼️ Published** tab, under the cards and under the terminal board, links to the six newest across all your sessions.
- **Sounds:** each dimension has its own chimes for *waiting for you*, *level up*, *done* and *loot*.

</details>

## Where it works

| Where | What you get |
|---|---|
| Claude Code desktop app (Code tab) | The full map, in every dimension above |
| Claude Code in a terminal | A board of panels for each dimension (see below), and the full map in [a window of its own](#window) |
| VS Code extension, mobile, claude.ai | Nothing: they don't show mod panes |

<details>
<summary><b>Terminal mode</b></summary>

In a terminal, the map opens only when you run `/portal` (on the desktop it opens by itself). Your terminal sessions show on the desktop's map either way. Each dimension draws as a board with one panel per area. Agents show in their session's color: busy ones spin, resting ones show `zz`, and any agent waiting on you (a permission prompt or a question) is flagged in amber at the top.

<img src="screenshots/terminal.png" width="640" alt="Terminal mode: the Medieval dimension as six panels">

The terminal also has two pixel towns of its own: **Cozy Town** (`town`) and **Crab Beach** (`beach`). Desktop and terminal each remember their own dimension and only list the dimensions they can draw.

On the desktop map, an agent waiting on you gets an amber "!" over its head.

</details>

## Window

`/portal window` opens the map in a window of its own, from the desktop app or a terminal. Put it on a second screen, or keep it small in a corner.

- **It only shows.** Nothing in the window talks to Claude Code: no chat, no potions, no settings. It has no server and opens no port. The mod writes what the map shows to files on your computer, and the window reads them again every couple of seconds.
- **Small first.** The map fills the window. Under it is one chip per session; click a chip or an agent to see what that session's agents are doing now, its full sheet, or the feed of what happened lately.
- **Layouts.** Pick how the map and the cards share the window: the map alone, cards beside or under it, a drawer of cards that slides out from the side or the bottom, or cards alone. **Cards** sets how much each card shows: basic, medium or full. Auto picks for the window's size.
- **One place.** Opening the window closes the map in Claude Code, to give it the room back. `/portal` brings it back there.
- **Needs you.** When an agent waits on you, the window's title and icon show a count, and the session's chip pulses.
- **Mini map.** **Mini map** shrinks the window to a small map; click its bar to enlarge it again.
- **On top.** On Windows the window stays on top of other windows. `/portal window top off`, or **📌 Window on top** in Settings, lets it go behind them.
- **Its own dimension.** The window follows the desktop's dimension until you pick another in its menu. Your own dimensions are there too; run `/portal window` again after you change one.
- **Stopping.** `/portal window off` stops the mod writing to it. Closing the window alone does not: the mod can't see that it closed.

<details>
<summary><b>Where the window works</b></summary>

| Where | What happens |
|---|---|
| Windows | Edge opens it as a window with no tabs; else Chrome; else your default browser, in a tab |
| macOS, Linux | The same with Chrome or Edge, else your default browser. New in 1.2.0 and little tested: if nothing opens, the command names the file to open yourself |
| WSL | No window yet |
| Over SSH, in a container, or a hosted session | No window: there is no screen there. `/portal` still shows the board |

- The window shows the map dimensions. The terminal's two pixel towns are not in it.
- A browser may put a window nobody looks at to sleep, and the count on its icon then comes late. The mod's own sound and notification still fire.
- After an update of the mod, an open window loads the new version by itself; if it asks, run `/portal window` again.

</details>

## Troubleshooting

<details>
<summary><b>Common problems</b></summary>

- **`/portal` says it opened, but I see nothing.** You're in the VS Code extension, mobile or claude.ai, which don't show mod panes. Use the Claude Code desktop app (Code tab) for the full map, or a terminal for the board of panels.
- **I want it on another screen.** `/portal window` opens the map in [a window of its own](#window). The pane itself stays inside Claude Code; on the desktop, `/portal layout map` gives the map the whole pane.
- **`/portal window` opened nothing.** It says why: over SSH, in a container or in WSL there is no window. Elsewhere it names the file it would have opened, so you can open that in a browser yourself.
- **The command isn't found.** Check that the plugin is installed with `claude plugin list`. It loads in sessions started after the install, so start a new session.
- **Focus is low.** That's the prompt cache cooling while a session is idle. Work in the session and it refills.
- **A session is missing from the map.** Sessions show up once Claude Code has written their session files, so give a brand-new session a moment. On Windows, open sessions are found through PowerShell.
- **Too noisy.** Use `/portal sound minimal`, `/portal notify minimal`, `/portal chat quiet` or `/portal intro off`.
- **Cards crowd the map.** Try `/portal cards basic` or `/portal layout map`.

</details>

## Settings

`/portal` opens the map. The rest are in **⚙ Settings** under the cards, or as commands.

<details>
<summary><b>All commands</b></summary>

Under the cards are three tabs, one open at a time: **⚙ Settings** (dimension, cards, chat, sound, notifications, layout, key, portal), **🖼️ Published** and **❓ Guide**. The same settings work as commands:

| Command | What it does |
|---|---|
| `/portal` | Open the map |
| `/portal window` | Open the map in [a window of its own](#window); `/portal window off` stops the mod writing to it |
| `/portal dimensions` | List the dimensions |
| `/portal <name>` | Step through to a dimension, e.g. `/portal neon` |
| `/portal key on\|off` | Show or hide the key |
| `/portal updates on\|off` | Once a day, ask agentdimensions.com whether a newer version is out, and say so on the map (on by default), or never |
| `/portal intro on\|off` | Portals when the map opens, when you switch dimensions, and when agents arrive and leave (desktop), or none |
| `/portal cards full\|medium\|basic` | Full sheets, medium cards, or basic ones |
| `/portal sound all\|minimal\|off` | Every sound, only the ones that need you (waiting, done), or none |
| `/portal notify all\|minimal\|off` | Every system notification, only an agent waiting on you or a turn of over 2 minutes done (the default), or none. Claude Code shows them, so a terminal set to ring a bell shows no text |
| `/portal layout auto\|side\|stacked\|map\|agents` | On the desktop: as suits the pane (a full-width map with the cards under it in a tall pane, whatever fits best in a wide one), cards beside the map, cards under a full-width map, the map alone, or the agents alone. Tall and wide panes each keep their own layout, so a portrait and a landscape screen can differ |
| `/portal menu on\|off` | Unfold or fold the settings |
| `/portal chat auto\|chatty\|normal\|quiet\|off` | How much agents say in bubbles (auto talks less in a crowd) |

</details>

## Privacy

The mod collects no analytics. Its one network request: once a day it asks this project's site for the latest version (`https://agentdimensions.com/latest.json`), to tell you when there's an update. Nothing about you or your sessions is sent. Full policy: [agentdimensions.com/privacy](https://agentdimensions.com/privacy/). `/portal updates off`, or **⬆ Update check** in Settings, stops it.

<details>
<summary><b>What it does on your computer</b></summary>

- **Reads** Claude Code's session files under `~/.claude/projects`, to find open sessions and count the tokens that give XP; a session's latest messages, for its bubbles and chat; and the start of a page you publish as an artifact, for its title.
- **Runs** `git` (read-only: status, last commit) in the folder a session works in. On Windows it also runs PowerShell, to see which Claude sessions are open (from their command lines) and to play sounds. `/portal window` starts your browser on a page on your own computer. The page itself makes no requests: it can load only the local files below. (Your browser is its own program, and does what it always does when it starts.)
- **Writes** one report per session to `~/.claude/village`, so the sessions on your computer can show each other: folder, agent names, what they're doing and the short lines in their bubbles, to-do items, stats, links to published artifacts, and Git state (branch, counts, last commit message). A report untouched for a week is deleted the next time a session starts. Settings and badges go in Claude Code's plugin storage. From `/portal window` until `/portal window off`, it also writes the window's files there: the page and the dimensions' art in `~/.claude/village/viewer`, and `window-state.js` and `window-dims.js` beside the reports, holding the same things the reports hold. One session rewrites the state when something changes, or every 10 seconds.
- **Sends** a message to a session only when you send one from a card's chat, which uses tokens like any other prompt. A potion compacts the session only after you confirm.

Claude Code itself talks to Anthropic as usual. The map and cards show folder names and branches, so check before you share a screenshot.

</details>

## License

Agent Dimensions is an independent mod for Claude Code. It is not made by or affiliated with Anthropic.

Free to use at home and at work. No one may sell it, or anything made from or for it, dimensions included. You may not redistribute or rebrand it; you may share dimensions you make, free. See [LICENSE](LICENSE). Pull requests are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).
