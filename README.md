<a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/"><picture>  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/orbital-arcade-still.svg">  <img width="100%" alt="Taham Rahim · Developer and game maker · Explore the four planets of Orbital Arcade" src="./assets/orbital-arcade.svg"></picture></a>

<p align="center"><strong><a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/">Explore the portfolio</a>　 ·　 <a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/#mission">Play the puzzle</a>　 ·　 <a href="#engineering-notes">Read the code</a>　 ·　 <a href="https://github.com/tahamrahim0-gif/tahamrahim0-gif/issues/new">Get in touch</a></strong></p>

**I’m Taham Rahim.** I build C++ games, web apps and automations. My favorite design problem is turning an algorithm into a choice a player can make. In [Vault Heist](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network), picking the next district means deciding which route is shortest.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/terminal-still.svg">
  <img width="100%" alt="I turn graphs into getaway routes, build web apps for Pakistan and automate mornings with n8n." src="./assets/terminal.svg">
</picture>

## Selected projects

<table>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network"><picture>  <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/tahamrahim0-gif/Vault-Heist-Escape-Network/main/docs/screenshots/03_decision.jpg">  <img width="100%" alt="Vault Heist mission briefing, route decision and result" src="./assets/heist.gif"></picture></a>
<br><strong><a href="https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network">Vault Heist · The Escape Network</a></strong><br>
<code>C++17 · SFML</code>
<p>Choose a getaway route through ten graph missions. Each move updates the queue, distance table or flow network.</p>
</td>
<td width="50%" valign="top">
<a href="https://github.com/tahamrahim0-gif/Matinee-Pakistan"><img width="100%" alt="Matinee Pakistan featuring Dune Part Two" src="https://raw.githubusercontent.com/tahamrahim0-gif/Matinee-Pakistan/main/docs/screenshots/home.jpg"></a>
<br><strong><a href="https://github.com/tahamrahim0-gif/Matinee-Pakistan">Matinee Pakistan</a></strong><br>
<code>Node.js · SQLite</code>
<p>Find a film by city, compare ratings and save a watchlist. Browse cinema showtimes and streaming options in Pakistan.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/tahamrahim0-gif/CampusTrade-FAST-Marketplace"><img width="100%" alt="Student listings on CampusTrade" src="https://raw.githubusercontent.com/tahamrahim0-gif/CampusTrade-FAST-Marketplace/main/docs/screenshots/browse.png"></a>
<br><strong><a href="https://github.com/tahamrahim0-gif/CampusTrade-FAST-Marketplace">CampusTrade</a></strong><br>
<code>Django · PostgreSQL</code>
<p>A FAST student team project with seller messaging, campus handovers and a simulated escrow wallet for disputed trades.</p>
</td>
<td width="50%" valign="top">
<a href="https://github.com/tahamrahim0-gif/Orbit-Ask"><img width="100%" alt="Orbit Ask prompt below a ringed planet" src="https://raw.githubusercontent.com/tahamrahim0-gif/Orbit-Ask/main/docs/screenshots/home.jpg"></a>
<br><strong><a href="https://github.com/tahamrahim0-gif/Orbit-Ask">Orbit Ask</a></strong><br>
<code>FastAPI · JavaScript · Gemini</code>
<p>Try a sample question offline or connect Gemini to stream an answer through a FastAPI backend.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/tahamrahim0-gif/NESCON-26-The-Warriors-Path"><picture>  <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/tahamrahim0-gif/NESCON-26-The-Warriors-Path/main/docs/screenshots/village.png">  <img width="100%" alt="Exploring the village in The Warrior’s Path" src="./assets/warrior.gif"></picture></a>
<br><strong><a href="https://github.com/tahamrahim0-gif/NESCON-26-The-Warriors-Path">The Warrior’s Path · NESCON 26</a></strong><br>
<code>C++17 · raylib</code>
<p>An action RPG built for NESCON 26. Reveal the village map, switch between four swords and take on the Stone Golem.</p>
</td>
<td width="50%" valign="top">
<a href="https://github.com/tahamrahim0-gif/Vault-Heist-ARIA"><img width="100%" src="https://raw.githubusercontent.com/tahamrahim0-gif/Vault-Heist-ARIA/main/docs/screenshots/gx_map.jpg" alt="The Living Vault galaxy map"></a>
<br><strong><a href="https://github.com/tahamrahim0-gif/Vault-Heist-ARIA">Vault Heist · The Living Vault</a></strong><br>
<code>C++17 · SFML</code>
<p>Repair an AVL tree or rebuild a heap in a 20-mission campaign. ARIA offers hints as you play.</p>
</td>
</tr>
</table>

[Browse all 13 projects](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#projects) · [Explore the source repositories](https://github.com/tahamrahim0-gif?tab=repositories)

## Engineering notes

| Design question | Implementation |
| --- | --- |
| **How does a graph algorithm become a game?** | In Vault Heist, the [step controller](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/StepController.h#L60-L100) stops at a decision and waits for the player. The [route planner](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/StepAlgorithms.h#L1665-L1673) also explains why Dijkstra’s algorithm rejects negative street costs. |
| **How do the planets rotate?** | [Orbital Arcade’s renderer](https://github.com/tahamrahim0-gif/tahamrahim0-gif/blob/main/orbit.js#L32-L78) calculates the visible surface of a sphere once, then shifts its texture as it spins. [Try dragging a planet](https://tahamrahim0-gif.github.io/tahamrahim0-gif/). |
| **What if a wallet is created without a ledger entry?** | [CampusTrade](https://github.com/tahamrahim0-gif/CampusTrade-FAST-Marketplace/blob/main/product/escrow/services.py#L93-L117) creates the demo wallet and records its opening balance in one database transaction. If either write fails, both roll back. |
| **How do group chats keep separate histories?** | [Relay AI’s local checks](https://github.com/tahamrahim0-gif/Relay-AI-n8n/blob/main/demo.cjs#L16-L27) verify that different Telegram users and topics get separate sessions and replies return to the original chat. |

**Testing Vault Heist** · [67 algorithm checks passed](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/TEST_REPORT.md). The [campaign test report](https://github.com/tahamrahim0-gif/Vault-Heist-Escape-Network/blob/main/PLAYTHROUGH_TEST.md) covers three automated playthroughs on both SFML 2.6.1 and 3.1.0.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/transit-still.svg">
  <img width="100%" alt="" src="./assets/transit.svg">
</picture>

## Five minutes to escape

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

[**Play the interactive puzzle →**](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#mission)

Solve it to launch the escape rocket, or [go straight to the flight deck](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#launch).

<a href="https://tahamrahim0-gif.github.io/tahamrahim0-gif/#launch"><picture>  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/ascii-launch-still.svg">  <img width="100%" alt="ASCII rocket TR-01 counts down and flies into orbit. Open the interactive launch sequence." src="./assets/ascii-launch.svg"></picture></a>

## Tools and projects

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/skills-still.svg">
  <img width="100%" alt="C++, SFML, Python, Django, JavaScript, Node.js, Figma, n8n, FastAPI and PostgreSQL" src="./assets/skills.svg">
</picture>

- **Games** · [Nexus Arcade](https://github.com/tahamrahim0-gif/Nexus-Arcade) · [Frostbound](https://github.com/tahamrahim0-gif/Frostbound-SFML) · [Salvo Fleet](https://github.com/tahamrahim0-gif/Salvo-Fleet)
- **Automation** · [Relay AI for Telegram](https://github.com/tahamrahim0-gif/Relay-AI-n8n) · [Daybreak Brief for Islamabad](https://github.com/tahamrahim0-gif/Daybreak-Brief)
- **Design and extensions** · [Otaku X in Figma](https://github.com/tahamrahim0-gif/Otaku-X-Design) · [Tab Cat for Chrome](https://github.com/tahamrahim0-gif/Tab-Cat)

<details>
<summary>Project milestones and a hidden shortcut</summary>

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

## Contact

Have a question about a project or an idea for a game? [Leave a public note](https://github.com/tahamrahim0-gif/tahamrahim0-gif/issues/new) or open an issue in the relevant repository.

[Portfolio](https://tahamrahim0-gif.github.io/tahamrahim0-gif/) · [ASCII launch](https://tahamrahim0-gif.github.io/tahamrahim0-gif/#launch) · [My Spotify playlist](https://open.spotify.com/playlist/0HzUoaXUOstEyMg3uyMFxD)
