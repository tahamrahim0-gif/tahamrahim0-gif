<a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/horizon-still.svg"><img width="100%" alt="Taham Rahim · Orbital Arcade · Game development, web and automation" src="./assets/horizon.svg"></picture></a>

<p align="center"><b><a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/">Portfolio</a>　 /　 <a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/#mission">Play a mission</a>　 /　 <a href="https://github.com/tahamrahim0-gif?tab=repositories">Repositories</a>　 /　 <a href="https://github.com/tahamrahim0-gif/tahamrahim0-gif/issues/new">Contact</a></b></p>

<table><tr><td width="21%"><a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/"><img width="100%" src="assets/leo-avatar.jpg" alt="Leo, a midnight cat framed by a golden orbit"></a></td><td>

### Taham Rahim

I build C++ games that turn algorithms into decisions you can play through. I also build web apps for everyday life in Pakistan and automations for the morning routine.

[**Ask Leo about my work →**](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#launch) · [Browse all 13 projects](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#projects)

</td></tr></table>

**Pick a planet to tour three projects with Leo**

<p align="center"><a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/?tour=games#projects"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/tour-games-still.svg"><img width="32%" src="./assets/tour-games.svg" alt="Explore games and algorithms"></picture></a> <a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/?tour=apps#projects"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/tour-apps-still.svg"><img width="32%" src="./assets/tour-apps.svg" alt="Explore web apps for daily life"></picture></a> <a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/?tour=ai#projects"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/tour-ai-still.svg"><img width="32%" src="./assets/tour-ai.svg" alt="Explore AI and automation"></picture></a></p>

## 01　The getaway

<table><tr>
<td width="54%"><a href="https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network"><img width="100%" alt="Vault Heist title screen" src="./assets/escape-menu.jpg"></a></td>
<td valign="middle"><sub>C++17　/　SFML</sub><br><strong><a href="https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network">Vault Heist · The Escape Network</a></strong><p>The vault is open. Every street costs time. Which district should you visit next? Across ten missions, you choose routes, connect districts and work out how many cars can escape. The game shows how each move changes the algorithm’s state.</p></td>
</tr></table>

[**Try the five-minute escape →**](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#mission)　 ·　 [Source code](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network)　 ·　 [Campaign report](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/PLAYTHROUGH_TEST.md)

<details>
<summary>Try the route puzzle here on GitHub</summary>

The vault alarm just went off. Each road works in both directions. The numbers show travel time in minutes. **Can you reach the exit in five minutes?**

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/escape-still.svg">
  <img src="./assets/escape.svg" width="100%" alt="Two-way routes in minutes. Vault to A takes 4, Vault to B takes 2, A to B takes 1, A to Exit takes 2, and B to Exit takes 6.">
</picture>

<details>
<summary>Reveal the escape route</summary>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/route-still.svg">
  <img width="100%" alt="The fastest route goes from the vault to B, crosses to A, then reaches the exit." src="./assets/route.svg">
</picture>

**Vault → B → A → Exit** takes **2 + 1 + 2 = 5 minutes**. Going straight through A takes six. The shortcut between B and A saves that last minute.

[Explore the full ten-mission game](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network)

</details>

</details>

## 02　Inside the projects

<a href="https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/TEST_REPORT.md"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/instrument-still.svg"><img width="100%" alt="13 projects across six games, four web apps, two workflows and one design. Vault Heist passed 67 algorithm checks and three campaign playthroughs." src="./assets/instrument.svg"></picture></a>

[Algorithm test results](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/TEST_REPORT.md)　 ·　 [Keyboard and mouse playthroughs](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/PLAYTHROUGH_TEST.md)　 ·　 [Browse all 13 projects](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#projects)

<details>
<summary>Engineering notes · Four decisions and the code behind them</summary>

| Design question | Implementation |
| --- | --- |
| **How does a graph algorithm become a game?** | In Vault Heist, the [step controller](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/StepController.h#L60-L100) stops at a decision and waits for the player. The [route planner](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/StepAlgorithms.h#L1665-L1673) also explains why Dijkstra’s algorithm rejects negative street costs. |
| **How do the planets rotate?** | [Orbital Arcade’s renderer](https://github.com/tahamrahim0-gif/tahamrahim0-gif/blob/main/orbit.js#L32-L78) calculates the visible surface of a sphere once, then shifts its texture as it spins. [Try dragging a planet](https://tahamrahim0-gif.github.io/tahamrahim0-gif/). |
| **What if a wallet is created without a ledger entry?** | [CampusTrade](https://github.com/tahamrahim0-gif/CampusTrade-FAST-Marketplace/blob/main/product/escrow/services.py#L93-L117) creates the demo wallet and records its opening balance in one database transaction. If either write fails, both roll back. |
| **How do group chats keep separate histories?** | [Relay AI’s local checks](https://github.com/tahamrahim0-gif/Relay-AI-n8n/blob/main/demo.cjs#L16-L27) verify that different Telegram users and topics get separate sessions and replies return to the original chat. |

</details>

## 03　Selected work

<table>
<tr>
<td width="43%"><a href="https://github.com/tahamrahim0-gif/Matinee-Pakistan"><img width="100%" alt="Matinee Pakistan featuring Dune Part Two" src="https://raw.githubusercontent.com/tahamrahim0-gif/Matinee-Pakistan/main/docs/screenshots/home.jpg"></a></td>
<td valign="middle"><sub>WEB  /  Node.js · SQLite</sub><br><strong><a href="https://github.com/tahamrahim0-gif/Matinee-Pakistan">Matinee Pakistan →</a></strong><p>Find a showtime in your city, compare ratings and save a watchlist for movie night.</p></td>
</tr>
<tr>
<td width="43%"><a href="https://github.com/tahamrahim0-gif/NESCON-26-The-Warriors-Path"><picture>  <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/tahamrahim0-gif/NESCON-26-The-Warriors-Path/main/docs/screenshots/village.png">  <img width="100%" alt="Exploring the village in The Warrior’s Path" src="./assets/warrior.gif"></picture></a></td>
<td valign="middle"><sub>NESCON 26  /  C++17 · raylib</sub><br><strong><a href="https://github.com/tahamrahim0-gif/NESCON-26-The-Warriors-Path">The Warrior’s Path →</a></strong><p>Reveal the village map and switch between four swords as you fight your way to the Stone Golem.</p></td>
</tr>
<tr>
<td width="43%"><a href="https://github.com/tahamrahim0-gif/Frostbound-SFML"><img width="49%" alt="Frostbound intro" src="./assets/frost-intro.jpg"> <img width="49%" alt="Level 10 boss" src="./assets/frost-boss.jpg"></a></td>
<td valign="middle"><sub>GAME  /  C++ · SFML</sub><br><strong><a href="https://github.com/tahamrahim0-gif/Frostbound-SFML">Frostbound →</a></strong><p>Freeze enemies and roll them into snowballs. Play solo or share a keyboard to take on the bosses in stages 5 and 10.</p></td>
</tr>
<tr>
<td width="43%"><a href="https://github.com/tahamrahim0-gif/CampusTrade-FAST-Marketplace"><img width="100%" alt="CampusTrade buyer dashboard" src="./assets/campus-home.png"></a></td>
<td valign="middle"><sub>TEAM PROJECT  /  Django · PostgreSQL</sub><br><strong><a href="https://github.com/tahamrahim0-gif/CampusTrade-FAST-Marketplace">CampusTrade →</a></strong><p>FAST students can message sellers and arrange handovers. A simulated escrow wallet holds demo funds during disputes.</p></td>
</tr>
<tr>
<td width="43%"><a href="https://github.com/tahamrahim0-gif/Orbit-Ask"><img width="100%" alt="Orbit Ask prompt below a ringed planet" src="https://raw.githubusercontent.com/tahamrahim0-gif/Orbit-Ask/main/docs/screenshots/home.jpg"></a></td>
<td valign="middle"><sub>AI  /  FastAPI · Gemini</sub><br><strong><a href="https://github.com/tahamrahim0-gif/Orbit-Ask">Orbit Ask →</a></strong><p>Try sample prompts offline or stream live responses from Gemini in a space-themed interface.</p></td>
</tr>
<tr>
<td width="43%"><a href="https://github.com/tahamrahim0-gif/Vault-Heist-ARIA"><img width="100%" src="./assets/aria-tree.jpg" alt="The Living Vault level 16 tree challenge"></a></td>
<td valign="middle"><sub>GAME  /  C++17 · SFML</sub><br><strong><a href="https://github.com/tahamrahim0-gif/Vault-Heist-ARIA">Vault Heist · The Living Vault →</a></strong><p>Repair AVL trees and rebuild heaps with ARIA’s guidance in the first 20 missions of the Vault Heist series.</p></td>
</tr>
</table>

### All 13 projects

| Repository | Built with | Explore |
|---|---|---|
| [Daybreak Brief](https://github.com/tahamrahim0-gif/Daybreak-Brief) | n8n · Gemini | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Daybreak-Brief#launch) |
| [Relay AI](https://github.com/tahamrahim0-gif/Relay-AI-n8n) | n8n · Telegram | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Relay-AI-n8n#launch) |
| [Otaku X](https://github.com/tahamrahim0-gif/Otaku-X-Design) | Figma | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Otaku-X-Design#launch) |
| [Frostbound](https://github.com/tahamrahim0-gif/Frostbound-SFML) | C++ · SFML | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Frostbound-SFML#launch) |
| [The Warrior’s Path](https://github.com/tahamrahim0-gif/NESCON-26-The-Warriors-Path) | C++ · raylib · NESCON 26 | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=NESCON-26-The-Warriors-Path#launch) |
| [Nexus Arcade](https://github.com/tahamrahim0-gif/Nexus-Arcade) | C++ · SFML | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Nexus-Arcade#launch) |
| [Salvo Fleet](https://github.com/tahamrahim0-gif/Salvo-Fleet) | C++ · Terminal | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Salvo-Fleet#launch) |
| [Vault Heist · The Living Vault](https://github.com/tahamrahim0-gif/Vault-Heist-ARIA) | C++ · SFML | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Vault-Heist-ARIA#launch) |
| [Vault Heist · Escape Network](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network) | C++ · SFML | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Vault-Heist-Escape-Network#launch) |
| [CampusTrade](https://github.com/tahamrahim0-gif/CampusTrade-FAST-Marketplace) | Django · PostgreSQL | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=CampusTrade-FAST-Marketplace#launch) |
| [Matinee Pakistan](https://github.com/tahamrahim0-gif/Matinee-Pakistan) | Node.js · SQLite | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Matinee-Pakistan#launch) |
| [Orbit Ask](https://github.com/tahamrahim0-gif/Orbit-Ask) | FastAPI · Gemini | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Orbit-Ask#launch) |
| [Tab Cat](https://github.com/tahamrahim0-gif/Tab-Cat) | Chrome extension | [Ask Leo ↗](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=Tab-Cat#launch) |

<details>
<summary>Tools, milestones and a hidden keyboard shortcut</summary>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/skills-still.svg">
  <img width="100%" alt="C++, SFML, Python, Django, JavaScript, Node.js, Figma, n8n, FastAPI and PostgreSQL" src="./assets/skills.svg">
</picture>

<img width="100%" src="./assets/medals.svg" alt="Five project milestones, from Nexus Arcade to Orbital Arcade">

| Level | Milestone | Evidence |
| --- | --- | --- |
| **01** · Arcade | Three games in one launcher | [Nexus Arcade](https://github.com/tahamrahim0-gif/Nexus-Arcade) |
| **02** · Explorer | Ten platforming stages | [Frostbound](https://github.com/tahamrahim0-gif/Frostbound-SFML) |
| **03** · Vault breaker | Twenty tree and heap missions | [The Living Vault](https://github.com/tahamrahim0-gif/Vault-Heist-ARIA) |
| **04** · Navigator | 67 of 67 algorithm checks passed | [Escape Network test report](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/TEST_REPORT.md) |
| **05** · Flight director | Thirteen projects and a playable bonus mission | [Orbital Arcade](https://tahamrahim0-gif.github.io/tahamrahim0-gif/) |

Type **ARIA** on the [portfolio](https://tahamrahim0-gif.github.io/tahamrahim0-gif/) to bring The Living Vault to the front of the games collection.

</details>

## 04　Ask Leo

<a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/#launch"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/leo-dialog-still.svg"><img width="100%" src="./assets/leo-dialog.svg" alt="Ask Leo for a Vault Heist hint, a two-player game or a movie night recommendation"></picture></a>

**Pick a question to explore with Leo**

[How do the two Vault Heist games differ?](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=vault#launch)　·　[How does CampusTrade handle payments?](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=campus#launch)　·　[Which tools do I use?](https://tahamrahim0-gif.github.io/tahamrahim0-gif/?ask=tools#launch)

[Chat with Leo](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#launch) · [Open the portfolio radio](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#radio)

<a href="https://open.spotify.com/playlist/0HzUoaXUOstEyMg3uyMFxD"><picture><source media="(prefers-reduced-motion: reduce)" srcset="./assets/radio-wave-still.svg"><img width="100%" src="./assets/radio-wave.svg" alt="Orbital Radio · Open Taham’s playlist on Spotify"></picture></a>

Have an idea for a game or a question about the code? [Leave a public note](https://github.com/tahamrahim0-gif/tahamrahim0-gif/issues/new) or open an issue in the project’s repository.
