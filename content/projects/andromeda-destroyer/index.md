---
title: "Andromeda Destroyer"
summary: "🏅 Best Overall Game, Quiver Games Incubator Game Jam 2024. A pinball-inspired arcade game in which you steer the ball."
weight: 30
tags: ["Level Design", "Gameplay Design", "Award Winner", "Unity"]
---

{{< lead >}}
**🏅 Winner of the "Best Hero Award" (Best Overall Game), Quiver Games Incubator Game Jam 2024.** You launch and steer a spaceship with paddles and thrusters. Bounce off satellites to charge energy, crash into planets to score points, and climb the leaderboard.
{{< /lead >}}

| | |
|---|---|
| **Role** | Gameplay Designer, Level Designer, UI Designer, Sound Designer, Publisher |
| **Genre** | Arcade / Pinball / 2D |
| **Engine** | Unity · ProBuilder · Miro |
| **Team** | Team 3 (8 people) |
| **Duration** | Under 24 hours |

{{< button href="https://florasprig.itch.io/andromeda-destroyer-quivergame-team3" target="_blank" >}}Play on itch.io{{< /button >}}

## My contributions

{{< figure src="team.jpg" alt="Team 3 at the Quiver Games jam" caption="Team 3 at the Quiver Games Incubator jam" >}}

- Designed the core mechanics with two other designers, aiming for meaningful decisions and intuitive play
- Blocked out the level in Unity with ProBuilder, shaped around the mechanics
- Refined the controls so the ship handles smoothly and players have more than one way to play
- Made the in-game audio to match the theme and strengthen feedback
- Designed every UI screen to be clear and accessible
- Built and optimised the itch.io page

## 1. Core mechanics

**The problem.** Traditional pinball depends heavily on chance, which can make it repetitive.

**The solution.** Give the player direct control of the "ball" (a spaceship) so they can make precise decisions. Add a risk-reward mechanic and asteroid interactions to create changing challenges.

**Process.** I listed common problems with pinball games, then split the design into focused tasks (movement, asteroid behaviour, interaction loops) with the team. I watched how playtesters made decisions and used that alongside their comments to make the game more skill-based.

**Result.** Mechanics that remove common pinball frustrations. Participants and mentors praised the game's originality and balance.

{{< figure src="gdd.png" alt="Game design document" caption="Our one-page GDD" >}}

## 2. Level design and tuning

**The problem.** The level had to support the mechanics, reward strategic play, and stay accessible.

**Process**
- **Fast blockout:** I blocked out the level in ProBuilder in about 30 minutes, so the other designer could iterate and the programmers could add the core mechanics early.

{{< figure src="level-sketch.png" alt="Level sketch" caption="Level sketch with notes from playtests" >}}

{{< figure src="blockout.jpg" alt="ProBuilder blockout" caption="Blocking out the level in Unity with ProBuilder" >}}
- **Tuning:** I tuned ship speed, satellite bounciness and asteroid gravity to make play more intense.

{{< figure src="tuning-values.png" alt="Tuning values" caption="The tuning values for speed, bounciness and gravity" >}}
- **Live playtests:** while a teammate interviewed playtesters, I watched their reactions and decisions in real time. Then I adjusted the layout and balance.

**Result.** Asteroid interactions became more meaningful and the game gained strategic depth.

## 3. Accessible controls

**The problem.** Players had to be able to pick up the controls instantly, while experienced players still had room for depth.

**The solution.** Base the controls on familiar pinball inputs, then refine them in playtests. We used the arrow keys for navigation, plus an ability mechanic that lets you switch between **one-handed and two-handed play**.

**Result.** Controls that work for every skill level with almost no learning curve.

{{< figure src="controls.png" alt="Controls screen" caption="The final controls screen, with one-handed and two-handed options" >}}

## Postmortem

**🏆 What went well**
- Won Best Overall, which reflects polish across gameplay and presentation.
- The fast blockouts left time for many rounds of iteration, which gave us a well-balanced final level.

**⛰️ Challenges**
- My laptop, mouse and headphones all broke on the same day during the jam.
- The tight deadline left some bugs and optimisation unfinished.

**📚 Takeaways**
- Playtesting still matters most, even in a 24-hour jam.
- When several designers work together, clear communication keeps everyone working towards the same vision.
