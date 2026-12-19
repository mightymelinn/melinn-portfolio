/* melinn portfolio effects (the site still works without this file)
   sections: 1 falling petals · 2 scroll bar · 3 search label · 4 typing role
   5 reveal and count-up · 6 gif play · 7 games: show all and filters · 8 konami code · 9 contents highlight
   moving effects are skipped when the visitor turns on reduce motion */
(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.add("mg-js"); // css uses this to hide cards until they fade in
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.querySelector(".mg-page"); // portfolio pages only

  /* 1. falling petals, leaves and flowers, plus swaying edge sprigs (every page) */
  function addSprigs() {
    ["mg-bgsprig mg-bgsprig--top", "mg-bgsprig mg-bgsprig--bottom"].forEach(function (className) {
      const sprig = document.createElement("div");
      sprig.className = className;
      sprig.setAttribute("aria-hidden", "true");
      document.body.prepend(sprig);
    });
  }

  function startPetals() {
    const PETAL_COLOURS = ["232,138,155", "214,92,112", "244,176,188"]; // rose, berry, blush
    const LEAF_COLOURS = ["95,143,111", "141,181,154", "70,120,90"]; // moss, sage, fern
    const MAX_PIECES = 34;
    const FRAME_MS = 16.7; // one frame at 60 fps

    const canvas = document.createElement("canvas");
    canvas.className = "mg-petals";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);
    const ctx = canvas.getContext("2d");
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    const pieces = [];
    let wind = 0;
    let windTarget = 0;
    let msToNextGust = 4000 + Math.random() * 4000;
    let running = true;
    let lastTime = 0;

    function random(min, max) {
      return min + Math.random() * (max - min);
    }

    // a new piece, at the top of the screen (or anywhere when the page first loads)
    function newPiece(anywhere) {
      const roll = Math.random();
      const kind = roll < 0.4 ? "leaf" : roll < 0.82 ? "petal" : "bloom";
      const colours = kind === "leaf" ? LEAF_COLOURS : PETAL_COLOURS;
      return {
        kind: kind,
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -20,
        size: kind === "leaf" ? random(4, 8) : random(3, 6),
        fallSpeed: random(0.25, 0.7),
        sway: Math.random() * Math.PI * 2,
        swaySpeed: random(0.006, 0.016),
        angle: Math.random() * Math.PI * 2,
        spin: random(-0.015, 0.015),
        opacity: random(0.35, 0.75),
        colour: colours[Math.floor(Math.random() * colours.length)],
      };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const count = Math.round(Math.min(MAX_PIECES, (width * height) / 38000)); // fewer on small screens
      while (pieces.length < count) pieces.push(newPiece(true));
      pieces.length = count;
    }

    function drawPiece(p, alpha) {
      const s = p.size;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = "rgba(" + p.colour + "," + alpha + ")";
      ctx.beginPath();
      if (p.kind === "bloom") {
        // tiny five-petal flower with a gold centre
        for (let k = 0; k < 5; k++) {
          const a = (k * Math.PI * 2) / 5;
          ctx.moveTo(Math.cos(a) * s * 0.9 + s * 0.55, Math.sin(a) * s * 0.9);
          ctx.arc(Math.cos(a) * s * 0.9, Math.sin(a) * s * 0.9, s * 0.55, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.fillStyle = "rgba(240,190,80," + alpha + ")";
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === "leaf") {
        // pointed leaf with a centre vein
        ctx.moveTo(-s * 1.6, 0);
        ctx.quadraticCurveTo(0, -s, s * 1.6, 0);
        ctx.quadraticCurveTo(0, s, -s * 1.6, 0);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255," + alpha * 0.5 + ")";
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(-s * 1.3, 0);
        ctx.lineTo(s * 1.3, 0);
        ctx.stroke();
      } else {
        // rounded petal with a notch
        ctx.moveTo(0, s);
        ctx.bezierCurveTo(-s * 1.4, s * 0.2, -s * 0.8, -s * 1.2, 0, -s * 0.6);
        ctx.bezierCurveTo(s * 0.8, -s * 1.2, s * 1.4, s * 0.2, 0, s);
        ctx.fill();
      }
      ctx.restore();
    }

    // a breeze picks up every 6-12 seconds, blows for 2-4 seconds, then settles
    function updateWind(step) {
      msToNextGust -= step * FRAME_MS;
      if (msToNextGust <= 0) {
        const blowing = windTarget !== 0;
        windTarget = blowing ? 0 : (Math.random() < 0.5 ? -1 : 1) * random(0.8, 1.7);
        msToNextGust = blowing ? random(6000, 12000) : random(2500, 4500);
      }
      wind += (windTarget - wind) * 0.02 * step;
    }

    function frame(time) {
      if (!running) return;
      const step = lastTime ? Math.min((time - lastTime) / FRAME_MS, 3) : 1; // 1 = one normal frame
      lastTime = time;
      ctx.clearRect(0, 0, width, height);
      updateWind(step);
      const alphaScale = root.classList.contains("dark") ? 0.55 : 0.6;

      for (let i = 0; i < pieces.length; i++) {
        let p = pieces[i];
        p.y += p.fallSpeed * step;
        p.sway += p.swaySpeed * step;
        p.x += (Math.sin(p.sway) * 0.5 + wind * (p.kind === "leaf" ? 0.8 : 1.1)) * step;
        if (p.x < -30) p.x = width + 20;
        else if (p.x > width + 30) p.x = -20;
        p.angle += (p.spin + wind * 0.01) * step + Math.cos(p.sway) * 0.004 * step;
        if (p.y > height + 20) p = pieces[i] = newPiece(false);
        drawPiece(p, p.opacity * alphaScale);
      }
      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    // pause while the tab is in the background
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) {
        lastTime = 0;
        requestAnimationFrame(frame);
      }
    });
    requestAnimationFrame(frame);
  }

  addSprigs();
  if (!reduceMotion && window.HTMLCanvasElement) startPetals();

  /* 2. scroll bar: thin bar at the top that fills as you scroll */
  const scrollBar = document.createElement("div");
  scrollBar.className = "mg-xpbar";
  scrollBar.setAttribute("aria-hidden", "true");
  document.body.appendChild(scrollBar);
  let barQueued = false;

  function updateScrollBar() {
    const scrollable = root.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    scrollBar.style.transform = "scaleX(" + progress + ")";
    barQueued = false;
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!barQueued) {
        barQueued = true;
        requestAnimationFrame(updateScrollBar);
      }
    },
    { passive: true },
  );
  updateScrollBar();

  /* 3. search label: screen readers hear the same shortcut that is shown */
  const searchButton = document.getElementById("search-button");
  const shortcutHint = document.getElementById("search-shortcut-hint");
  if (searchButton && shortcutHint) {
    const syncLabel = function () {
      const label = "Search, shortcut " + shortcutHint.textContent.trim();
      if (searchButton.getAttribute("aria-label") !== label)
        searchButton.setAttribute("aria-label", label);
    };
    syncLabel();
    // the theme changes these after load, so keep them matched
    new MutationObserver(syncLabel).observe(shortcutHint, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    new MutationObserver(syncLabel).observe(searchButton, {
      attributes: true,
      attributeFilter: ["aria-label"],
    });
  }

  if (!page) return; // everything below is for portfolio pages only

  /* 4. typing role line in the hero (words come from data-words) */
  const typingEl = page.querySelector(".mg-type");
  if (typingEl && !reduceMotion) {
    let words = [];
    try {
      words = JSON.parse(typingEl.getAttribute("data-words")) || [];
    } catch (err) {
      words = [];
    }
    if (words.length > 1) {
      let wordIndex = 0;
      let letters = words[0].length;
      let deleting = true;
      const typeNext = function () {
        if (deleting) {
          letters--;
          if (letters <= 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
          }
        } else {
          letters++;
          if (letters >= words[wordIndex].length) {
            deleting = true;
            typingEl.textContent = words[wordIndex];
            setTimeout(typeNext, 1800); // pause on the full word
            return;
          }
        }
        typingEl.textContent = words[wordIndex].slice(0, Math.max(letters, 0));
        setTimeout(typeNext, deleting ? 40 : 80);
      };
      setTimeout(typeNext, 2200);
    }
  }

  /* 5. cards fade in on scroll, numbers count up */
  const revealEls = page.querySelectorAll(".mg-reveal");
  const counterEls = page.querySelectorAll(".mg-count");

  function countUp(el) {
    const target = parseInt(el.getAttribute("data-to"), 10) || 0;
    if (reduceMotion || target < 2) {
      el.textContent = target;
      return;
    }
    const duration = 900;
    let startTime = null;
    const tick = function (time) {
      if (!startTime) startTime = time;
      const t = Math.min((time - startTime) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))); // ease out
      if (t < 1) requestAnimationFrame(tick);
    };
    el.textContent = 0;
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (entry.target.classList.contains("mg-count")) countUp(entry.target);
          else entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
    counterEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* 6. gifs play while on screen, show a still frame when off screen */
  function makeGifPlayer(card) {
    const img = card.querySelector("img.mg-gif");
    if (!img || !/\.gif($|\?)/i.test(img.getAttribute("src"))) return null;
    const gifSrc = img.getAttribute("src");
    const player = { card: card, still: null, playing: true, onScreen: false };

    player.play = function () {
      if (!reduceMotion && player.still && !player.playing) {
        img.src = gifSrc;
        player.playing = true;
      }
    };
    player.stop = function () {
      if (player.still && player.playing) {
        img.src = player.still;
        player.playing = false;
      }
    };

    // save the first frame as a still image
    function saveStill() {
      if (player.still || !img.naturalWidth) return;
      try {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, 900 / img.naturalWidth);
        canvas.width = Math.round(img.naturalWidth * scale);
        canvas.height = Math.round(img.naturalHeight * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        player.still = canvas.toDataURL("image/jpeg", 0.82);
        if (reduceMotion || !player.onScreen) player.stop();
      } catch (err) {
        // keep the gif playing if no still frame
      }
    }
    if (img.complete && img.naturalWidth) saveStill();
    else img.addEventListener("load", saveStill, { once: true });
    return player;
  }

  const players = [];
  page.querySelectorAll(".mg-playable").forEach(function (card) {
    const player = makeGifPlayer(card);
    if (player) players.push(player);
  });
  if ("IntersectionObserver" in window) {
    const playObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          const player = players.find(function (p) {
            return p.card === entry.target;
          });
          if (!player) return;
          player.onScreen = entry.isIntersecting;
          if (player.onScreen) player.play();
          else player.stop();
        });
      },
      { rootMargin: "100px 0px", threshold: 0 },
    );
    players.forEach(function (player) {
      playObserver.observe(player.card);
    });
  } else {
    players.forEach(function (player) {
      player.onScreen = true;
    });
  }

  /* 7. all games: featured first, "show all" button, skill and engine filters
     with no filter, featured games show until "show all" is pressed. with a filter, every match shows */
  const filterButtons = page.querySelectorAll(".mg-filter");
  const engineSelect = page.querySelector(".mg-filters__engine");
  const gameCards = Array.from(page.querySelectorAll(".mg-game"));
  const filterStatus = page.querySelector(".mg-filter-status");
  const moreBox = page.querySelector(".mg-games__more");
  const moreButton = moreBox ? moreBox.querySelector("button") : null;
  const hasExtras = page.querySelector(".mg-game--extra") !== null;
  const picked = { skill: "all", engine: "all" };
  let showAll = !hasExtras;

  function matches(card, skill, engine) {
    const skills = card.getAttribute("data-skills").split(" ");
    return (
      (skill === "all" || skills.includes(skill)) &&
      (engine === "all" || card.getAttribute("data-engine").startsWith(engine))
    );
  }

  function hasMatch(skill, engine) {
    return gameCards.some(function (card) {
      return matches(card, skill, engine);
    });
  }

  // mark the picked skill, and switch off choices that would show no games
  function updateFilters() {
    filterButtons.forEach(function (button) {
      const skill = button.getAttribute("data-filter");
      button.setAttribute("aria-pressed", String(picked.skill === skill));
      button.disabled = !hasMatch(skill, picked.engine);
    });
    Array.from(engineSelect.options).forEach(function (option) {
      option.disabled = !hasMatch(picked.skill, option.value);
    });
  }

  function showGames() {
    const filtering = picked.skill !== "all" || picked.engine !== "all";
    let shown = 0;
    gameCards.forEach(function (card) {
      const match = filtering
        ? matches(card, picked.skill, picked.engine)
        : showAll || !card.classList.contains("mg-game--extra");
      card.hidden = !match;
      if (match) {
        shown++;
        card.classList.add("is-visible");
      }
    });
    updateFilters();
    // the button only makes sense without a filter
    if (moreBox) moreBox.hidden = !hasExtras || filtering;
    if (moreButton) {
      moreButton.setAttribute("aria-expanded", String(showAll));
      moreButton.textContent = moreButton.getAttribute(showAll ? "data-label-less" : "data-label-more");
    }
    if (filterStatus) {
      const labels = [];
      if (picked.skill !== "all")
        labels.push(page.querySelector('.mg-filter[aria-pressed="true"]').textContent.trim());
      if (picked.engine !== "all") labels.push(picked.engine);
      filterStatus.textContent =
        !filtering && shown === gameCards.length
          ? "Showing all " + shown + " games"
          : "Showing " + shown + " of " + gameCards.length + " games: " + (labels.join(" + ") || "my picks");
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      picked.skill = button.getAttribute("data-filter");
      showGames();
    });
  });
  if (engineSelect) {
    engineSelect.value = "all"; // some browsers keep the old choice after a refresh
    engineSelect.addEventListener("change", function () {
      picked.engine = engineSelect.value;
      showGames();
    });
  }

  if (moreButton) {
    moreButton.addEventListener("click", function () {
      showAll = !showAll;
      showGames();
      // after closing, bring the grid back into view
      if (!showAll) page.querySelector("#games").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  if (gameCards.length) showGames();

  /* 8. konami code secret: up up down down left right left right b a */
  const toast = document.querySelector(".mg-toast");
  const toastMessage = document.getElementById("mg-toast-message");
  const CODE = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];
  let codeProgress = 0;
  let toastTimer = null;
  document.addEventListener("keydown", function (event) {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (key === CODE[codeProgress]) codeProgress++;
    else codeProgress = key === CODE[0] ? 1 : 0;
    if (codeProgress === CODE.length && toast && toastMessage) {
      codeProgress = 0;
      toast.replaceChildren(toastMessage.content.cloneNode(true));
      toast.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        toast.hidden = true;
      }, 6000);
    }
  });

  /* 9. breakdown pages: highlight the section you are reading in the contents list */
  const tocLinks = page.querySelectorAll('.mg-toc a[href^="#"]');
  if (tocLinks.length && "IntersectionObserver" in window) {
    const sections = [];
    tocLinks.forEach(function (link) {
      const anchor = document.getElementById(
        decodeURIComponent(link.getAttribute("href").slice(1)),
      );
      // the theme puts the id on an empty anchor inside the heading, so watch the heading
      if (anchor) sections.push({ heading: anchor.closest("h2, h3") || anchor, link: link });
    });
    const setActive = function (activeLink) {
      tocLinks.forEach(function (link) {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      });
      activeLink.classList.add("is-active");
      activeLink.setAttribute("aria-current", "true");
    };
    const tocObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const hit = sections.find(function (s) {
            return s.heading === entry.target;
          });
          if (hit) setActive(hit.link);
        });
      },
      { rootMargin: "-10% 0px -65% 0px" },
    );
    sections.forEach(function (s) {
      tocObserver.observe(s.heading);
    });
  }
})();
