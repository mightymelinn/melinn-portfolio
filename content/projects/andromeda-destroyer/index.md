---
title: "Andromeda Destroyer"
award: "Best Overall Game · Quiver Games Jam 2024"
pitch: "A pinball-inspired arcade game where you steer the ball. Bounce off satellites to charge energy, crash into planets to score points, and climb the leaderboard."
summary: "Best Overall Game, Quiver Games Incubator Game Jam 2024. A pinball-inspired arcade game in which you steer the ball."
weight: 30
tags: ["Level Design", "Gameplay Design", "Award Winner", "Unity"]
play: { label: "Play on itch.io", url: "https://florasprig.itch.io/andromeda-destroyer-quivergame-team3" }
facts:
  - { k: "Role", v: "Gameplay, Level, UI & Sound Designer, Publisher" }
  - { k: "Genre", v: "Arcade / Pinball / 2D" }
  - { k: "Engine", v: "Unity · ProBuilder · Miro" }
  - { k: "Team", v: "Team 3 (8 people)" }
  - { k: "Duration", v: "Under 24 hours" }
highlights:
  - "**Won Best Overall Game** (the \"Best Hero Award\") at the Quiver Games Incubator Game Jam 2024, made in under 24 hours"
  - "**Blocked out the level in about 30 minutes** with ProBuilder, then tuned it through live playtests"
  - "**Designed accessible controls** that work one-handed or two-handed"
---

## My contributions

{{< split src="team.jpg" alt="Team 3 at the Quiver Games jam" caption="Team 3 at the Quiver Games Incubator jam" >}}
{{< check >}}
- Designed the core mechanics with two other designers
- Blocked out the level in Unity with ProBuilder
- Refined the controls so the ship handles smoothly
- Made the in-game audio to strengthen feedback
- Designed every UI screen to be clear and accessible
- Built and optimised the itch.io page
{{< /check >}}
{{< /split >}}

## 1. Core mechanics

{{< psr problem="Traditional pinball depends heavily on chance, which can make it repetitive." solution="Give the player direct control of the \"ball\" (a spaceship) so they can make precise decisions. Add a risk-reward mechanic and asteroid interactions to create changing challenges." result="Mechanics that remove common pinball frustrations. Participants and mentors praised the game's originality and balance." >}}

**Process.** I listed common problems with pinball games, then split the design into focused tasks (movement, asteroid behaviour, interaction loops) with the team. I watched how playtesters made decisions and used that alongside their comments to make the game more skill-based.

{{< figure src="gdd.png" alt="Game design document" caption="Our one-page GDD" >}}

## 2. Level design and tuning

{{< psr problem="The level had to support the mechanics, reward strategic play, and stay accessible." result="Asteroid interactions became more meaningful and the game gained strategic depth." >}}

{{< steps >}}
- **Fast blockout:** I blocked out the level in ProBuilder in about 30 minutes, so the other designer could iterate and the programmers could add the core mechanics early.
- **Tuning:** I tuned ship speed, satellite bounciness and asteroid gravity to make play more intense.
- **Live playtests:** while a teammate interviewed playtesters, I watched their reactions and decisions in real time. Then I adjusted the layout and balance.
{{< /steps >}}

{{< cols n="3" >}}
{{< figure src="level-sketch.png" alt="Level sketch" caption="Level sketch with notes from playtests" >}}
{{< figure src="blockout.jpg" alt="ProBuilder blockout" caption="Blocking out the level in ProBuilder" >}}
{{< figure src="tuning-values.png" alt="Tuning values" caption="Tuning values for speed, bounciness and gravity" >}}
{{< /cols >}}

## 3. Accessible controls

{{< split src="controls.png" alt="Controls screen" caption="The final controls screen, with one-handed and two-handed options" flip="true" >}}
{{< psr problem="Players had to pick up the controls instantly, while experienced players still had room for depth." >}}

**My solution.** Base the controls on familiar pinball inputs, then refine them in playtests. We used the arrow keys for navigation, plus an ability mechanic that lets you switch between **one-handed and two-handed play**.

**Result.** Controls that work for every skill level with almost no learning curve.
{{< /split >}}

## Postmortem

{{< cols n="3" >}}
{{< card title="What went well" tone="good" >}}
- Won Best Overall, which reflects polish across gameplay and presentation.
- The fast blockouts left time for many rounds of iteration, which gave us a well-balanced final level.
{{< /card >}}
{{< card title="Challenges" tone="hard" >}}
- My laptop, mouse and headphones all broke on the same day during the jam.
- The tight deadline left some bugs and optimisation unfinished.
{{< /card >}}
{{< card title="Takeaways" tone="learn" >}}
- Playtesting still matters most, even in a 24-hour jam.
- When several designers work together, clear communication keeps everyone working towards the same vision.
{{< /card >}}
{{< /cols >}}
