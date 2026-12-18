---
title: "Glass Smile"
pitch: "A solo stealth-horror level for Level Design Jam 10. Three orthogonal enemy types, made from a single Geisha theme, combine into emergent encounters."
summary: "A solo stealth-horror level built for Level Design Jam 10. Three orthogonal enemy types, made from a single Geisha theme, combine into emergent encounters."
weight: 10
tags: ["Level Design", "Encounter Design", "Horror", "Unreal Engine 5"]
play: { label: "Play on itch.io", url: "https://florasprig.itch.io/glass-smile-level-design-jam-10" }
facts:
  - { k: "Role", v: "Level Designer (solo: design and all programming)" }
  - { k: "Genre", v: "Stealth / Psychological Horror" }
  - { k: "Engine", v: "Unreal Engine 5" }
  - { k: "Team", v: "Solo" }
  - { k: "Duration", v: "1 month" }
highlights:
  - "**Designed 3 enemy types from one Geisha theme**, each with its own rule for how the player survives it"
  - "**Built and programmed the whole game alone** in Unreal Engine 5 in one month"
  - "**Paced encounters as beats** that teach, test, then combine the enemy rules"
---

## Watch it played

{{< cols >}}
{{< card tag="Level walkthrough" >}}
{{< youtube 3UpQVHkTP8s >}}
{{< /card >}}
{{< card tag="How others play" >}}
{{< youtube aT830qQ-hgY >}}
{{< /card >}}
{{< /cols >}}

## Enemy pacing and encounter design

{{< psr problem="I had very few resources. I wanted varied, escalating tension without raising enemy stats or drawing lots of new enemy art. *How could one enemy theme (the Geisha) feel like three completely different threats?*" solution="**Orthogonal design.** Each enemy has its own behaviour and its own rule for how the player deals with it. I made enemies different from each other instead of stronger, so you have to change tactics depending on which enemy, or mix of enemies, you face." >}}

{{< figure src="three-enemies.gif" alt="The three Geisha enemies" caption="One theme, three threats: each Geisha has a different rule for how you survive her" >}}

### Results

{{< check >}}
- **3 enemy types from 1 theme**, each with its own behaviour and counter-strategy
- **Emergent scenarios:** simple combinations of enemies create complex challenges that aren't scripted
- **A clear difficulty curve**, built by layering the enemy rules over the course of the level
- **High-tension encounters** that test observation, timing and spatial awareness, using only enemy placement and pacing
{{< /check >}}

## Design process

Each encounter is a *beat* that either teaches, tests or combines the enemy rules.

{{< figure src="work-process.png" alt="My work process" caption="My work process: paper draft, blockout, encounter design, polish" >}}

{{< cols n="3" >}}
{{< card tag="Beat 4 · Teach" title="Teach the core threat" >}}
**Goal:** introduce the "Hunter" (Oi Onna) and teach patrol timing.

**How:** two Oi Onna patrol one corridor on staggered timings. The player watches, waits for the first to pass, then moves quickly to avoid the second. That brief moment of exposure sets the baseline level of panic.
{{< /card >}}
{{< card tag="Beat 6 · Combine" title="Combine conflicting rules" >}}
**Goal:** show orthogonal design in action.

**How:** a Hunter patrols a room that also holds a "Stalker" (Misume Onna). The player keeps looking at the Stalker to freeze it while tracking the Hunter to time their move. **The player's attention becomes the resource they manage.**
{{< /card >}}
{{< card tag="Beat 8 · Remix" title="A rhythm puzzle from one enemy" >}}
**Goal:** show that placement alone can make a familiar enemy feel new.

**How:** three Stalkers. You freeze one by staring at it while the other two move closer. Then you sprint through the gap and turn around to freeze all three. Stealth turns into a tense, timing-based puzzle.
{{< /card >}}
{{< /cols >}}

## Postmortem

{{< cols n="3" >}}
{{< card title="What went well" tone="good" >}}
- I programmed the whole game myself and shipped a stable build with no major bugs.
- The Misume Geisha has a "walk backwards while staring" mechanic that players remembered.
- Community feedback kept me motivated and on schedule through the month-long jam.
{{< /card >}}
{{< card title="Challenges" tone="hard" >}}
- I spent the first week without a clear level objective and lost production time exploring.
- I built the level directly in the engine, which made changing and testing encounter layouts slow.
- I worked too many hours with no breaks and burned out near the end.
{{< /card >}}
{{< card title="Takeaways" tone="learn" >}}
- Set a core design pillar and clear win and loss conditions during pre-production.
- I can take an idea from concept to a finished prototype on my own, covering both design and programming.
- Next time: plan time off into the schedule, and use a dedicated level editor so I can iterate faster.
{{< /card >}}
{{< /cols >}}
