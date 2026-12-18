---
# new design breakdown. put feature.gif (main picture) and other images in this folder
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
# award ribbon, leave out if none
award: ""
# one or two sentences under the title
pitch: ""
summary: ""
# order on the list page (lower = first)
weight: 50
tags: []
# play button, leave out if none
play: { label: "Play on itch.io", url: "" }
# fact tiles
facts:
  - { k: "Role", v: "" }
  - { k: "Genre", v: "" }
  - { k: "Engine", v: "" }
  - { k: "Team", v: "" }
  - { k: "Duration", v: "" }
# at a glance: three short points, **bold** the key part
highlights:
  - ""
draft: true
---

## My contributions

{{< check >}}
- 
{{< /check >}}

## 1. First design problem

{{< psr problem="" solution="" result="" >}}

{{< steps >}}
1. **Step:** what i did
{{< /steps >}}

## Postmortem

{{< cols n="3" >}}
{{< card title="What went well" tone="good" >}}
- 
{{< /card >}}
{{< card title="Challenges" tone="hard" >}}
- 
{{< /card >}}
{{< card title="Takeaways" tone="learn" >}}
- 
{{< /card >}}
{{< /cols >}}
