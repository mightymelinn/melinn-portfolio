---
title: "Glass Smile"
summary: "A solo stealth-horror level built for Level Design Jam 10. Three orthogonal enemy types, made from a single Geisha theme, combine into emergent encounters."
weight: 10
tags: ["Level Design", "Encounter Design", "Horror", "Unreal Engine 5"]
---

{{< lead >}}
A solo stealth-horror prototype made for **Level Design Jam 10** (hosted by Steve Lee). It focuses on orthogonal enemy design, encounter pacing and environmental storytelling.
{{< /lead >}}

| | |
|---|---|
| **Role** | Level Designer (solo: design and all programming) |
| **Genre** | Stealth / Psychological Horror |
| **Engine** | Unreal Engine 5 |
| **Team** | Solo |
| **Duration** | 1 month |

{{< button href="https://florasprig.itch.io/glass-smile-level-design-jam-10" target="_blank" >}}Play on itch.io{{< /button >}}

## Level walkthrough

{{< youtube 3UpQVHkTP8s >}}

## How others play

{{< youtube aT830qQ-hgY >}}

## Enemy pacing and encounter design

**The problem.** I had very few resources. I wanted varied, escalating tension without raising enemy stats or drawing lots of new enemy art. *How could one enemy theme (the Geisha) feel like three completely different threats?*

**The solution: orthogonal design.** Each enemy has its own behaviour and its own rule for how the player deals with it. I didn't make enemies stronger. I made them different from each other, so you have to change your tactics depending on which enemy, or which mix of enemies, you're facing.

{{< figure src="three-enemies.gif" alt="The three Geisha enemies" caption="One theme, three threats: each Geisha has a different rule for how you survive her" >}}

### Results

- **3 enemy types from 1 theme**, each with its own behaviour and counter-strategy
- **Emergent scenarios**: simple combinations of enemies create complex challenges that aren't scripted
- **A clear difficulty curve**, built by layering the enemy rules over the course of the level
- **High-tension encounters** that test observation, timing and spatial awareness, using only enemy placement and pacing

### Design process

Each encounter is a *beat* that either teaches, tests or combines the enemy rules.

{{< figure src="work-process.png" alt="My work process" caption="My work process: paper draft, blockout, encounter design, polish" >}}

**Beat 4: Teach the core threat.**
*Goal:* introduce the "Hunter" (Oi Onna) and teach patrol timing.
*How:* two Oi Onna patrol one corridor on staggered timings. The player has to watch, wait for the first to pass, then move quickly to avoid the second. That brief moment of exposure sets the baseline level of panic.

**Beat 6: Combine conflicting rules.**
*Goal:* show orthogonal design in action.
*How:* a Hunter patrols a room that also holds a "Stalker" (Misume Onna). The player has to keep looking at the Stalker to freeze it while also tracking the Hunter to time their move. **The player's attention becomes the resource they have to manage.**

**Beat 8: Make a rhythm puzzle from one enemy type.**
*Goal:* show that placement alone can make a familiar enemy feel new.
*How:* three Stalkers. You freeze one by staring at it while the other two move closer. Then you sprint through the gap and turn around to freeze all three. Stealth turns into a tense, timing-based puzzle.

## Postmortem

**🏆 What went well**
- I programmed the whole game myself and shipped a stable build with no major bugs.
- The Misume Geisha has a "walk backwards while staring" mechanic that players remembered.
- Community feedback kept me motivated and on schedule through the month-long jam.

**⛰️ Challenges**
- I spent the first week without a clear level objective and lost production time exploring.
- I built the level directly in the engine, which made changing and testing encounter layouts slow.
- I worked too many hours with no breaks and burned out near the end.

**📚 Takeaways**
- Set a core design pillar and clear win and loss conditions during pre-production.
- I can take an idea from concept to a finished prototype on my own, covering both design and programming.
- Next time: plan time off into the schedule, and use a dedicated level editor so I can iterate faster.
