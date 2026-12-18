/* melinn portfolio effects (the site still works without this file)
   sections: 0 falling petals · 1 scroll bar · 2 search label · 3 typing role
   4 reveal and count-up · 5 gif play · 6 game filters · 7 konami code · 8 contents highlight
   every effect is skipped when the visitor turns on reduce motion */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("mg-js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var home = document.querySelector(".mg-page");

  /* 0. falling petals, leaves and flowers, plus swaying edge sprigs (every page) */
  ["mg-bgsprig mg-bgsprig--top", "mg-bgsprig mg-bgsprig--bottom"].forEach(function (cls) {
    var s = document.createElement("div");
    s.className = cls;
    s.setAttribute("aria-hidden", "true");
    document.body.prepend(s);
  });
  if (!reduceMotion && window.HTMLCanvasElement) {
    var cv = document.createElement("canvas");
    cv.className = "mg-petals";
    cv.setAttribute("aria-hidden", "true");
    document.body.prepend(cv);
    var ctx = cv.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, bits = [];
    var PETALS = ["232,138,155", "214,92,112", "244,176,188"]; // rose, berry, blush
    var LEAVES = ["95,143,111", "141,181,154", "70,120,90"];    // moss, sage, fern
    var wind = 0, windTarget = 0, nextGust = 4000 + Math.random() * 4000;
    function spawn(anywhere) {
      var r = Math.random();
      var kind = r < 0.4 ? "leaf" : r < 0.82 ? "petal" : "bloom";
      var leaf = kind === "leaf";
      var pal = leaf ? LEAVES : PETALS;
      return {
        kind: kind,
        leaf: leaf,
        x: Math.random() * W,
        y: anywhere ? Math.random() * H : -20,
        s: leaf ? 4 + Math.random() * 4 : 3 + Math.random() * 3,
        vy: 0.25 + Math.random() * 0.45,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.006 + Math.random() * 0.01,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.03,
        a: 0.35 + Math.random() * 0.4,
        c: pal[Math.floor(Math.random() * pal.length)]
      };
    }
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(34, (W * H) / 38000));
      while (bits.length < n) bits.push(spawn(true));
      bits.length = n;
    }
    function drawBit(b, alpha) {
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      ctx.fillStyle = "rgba(" + b.c + "," + alpha + ")";
      ctx.beginPath();
      if (b.kind === "bloom") { // tiny five-petal flower with a gold centre
        for (var k = 0; k < 5; k++) {
          var ang = k * Math.PI * 2 / 5;
          ctx.moveTo(Math.cos(ang) * b.s * 0.9 + b.s * 0.55, Math.sin(ang) * b.s * 0.9);
          ctx.arc(Math.cos(ang) * b.s * 0.9, Math.sin(ang) * b.s * 0.9, b.s * 0.55, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.fillStyle = "rgba(240,190,80," + alpha + ")";
        ctx.beginPath(); ctx.arc(0, 0, b.s * 0.42, 0, Math.PI * 2); ctx.fill();
      } else if (b.leaf) { // pointed leaf with a centre vein
        ctx.moveTo(-b.s * 1.6, 0);
        ctx.quadraticCurveTo(0, -b.s, b.s * 1.6, 0);
        ctx.quadraticCurveTo(0, b.s, -b.s * 1.6, 0);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255," + alpha * 0.5 + ")";
        ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(-b.s * 1.3, 0); ctx.lineTo(b.s * 1.3, 0); ctx.stroke();
      } else { // rounded petal with a notch
        ctx.moveTo(0, b.s);
        ctx.bezierCurveTo(-b.s * 1.4, b.s * 0.2, -b.s * 0.8, -b.s * 1.2, 0, -b.s * 0.6);
        ctx.bezierCurveTo(b.s * 0.8, -b.s * 1.2, b.s * 1.4, b.s * 0.2, 0, b.s);
        ctx.fill();
      }
      ctx.restore();
    }
    var running = true, last = 0;
    function draw(t) {
      if (!running) return;
      var dt = last ? Math.min((t - last) / 16.7, 3) : 1;
      last = t;
      ctx.clearRect(0, 0, W, H);
      var dark = root.classList.contains("dark");
      // breeze every few seconds
      nextGust -= dt * 16.7;
      if (nextGust <= 0) {
        windTarget = windTarget ? 0 : (Math.random() < 0.5 ? -1 : 1) * (0.8 + Math.random() * 0.9);
        nextGust = windTarget ? 2500 + Math.random() * 2000 : 6000 + Math.random() * 6000;
      }
      wind += (windTarget - wind) * 0.02 * dt;
      for (var i = 0; i < bits.length; i++) {
        var b = bits[i];
        b.y += b.vy * dt;
        b.sway += b.swaySpeed * dt;
        b.x += (Math.sin(b.sway) * 0.5 + wind * (b.leaf ? 0.8 : 1.1)) * dt;
        if (b.x < -30) b.x = W + 20; else if (b.x > W + 30) b.x = -20;
        b.rot += (b.vr + wind * 0.01) * dt + Math.cos(b.sway) * 0.004 * dt;
        if (b.y > H + 20) bits[i] = b = spawn(false);
        drawBit(b, b.a * (dark ? 0.55 : 0.6));
      }
      requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", function () {
      running = !document.hidden;
      if (running) { last = 0; requestAnimationFrame(draw); }
    });
    requestAnimationFrame(draw);
  }

  /* 1. scroll bar: thin bar at the top that fills as you scroll */
  var bar = document.createElement("div");
  bar.className = "mg-xpbar";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var ticking = false;
  function updateBar() {
    var max = root.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
  }, { passive: true });
  updateBar();

  /* 2. search label: screen readers hear the same shortcut that is shown */
  var sb = document.getElementById("search-button");
  var hint = document.getElementById("search-shortcut-hint");
  if (sb && hint) {
    var label = function () {
      var want = "Search, shortcut " + hint.textContent.trim();
      if (sb.getAttribute("aria-label") !== want) sb.setAttribute("aria-label", want);
    };
    label();
    // the theme changes these after load, so keep them matched
    new MutationObserver(label).observe(hint, { childList: true, characterData: true, subtree: true });
    new MutationObserver(label).observe(sb, { attributes: true, attributeFilter: ["aria-label"] });
  }

  if (!home) return; // below runs only on portfolio pages

  /* 3. typing role line in the hero */
  var typeEl = home.querySelector(".mg-type");
  if (typeEl && !reduceMotion) {
    var words = [];
    try { words = JSON.parse(typeEl.getAttribute("data-words")); } catch (e) { words = []; }
    if (words.length > 1) {
      var w = 0, c = words[0].length, deleting = true;
      var step = function () {
        if (deleting) {
          c--;
          if (c <= 0) { deleting = false; w = (w + 1) % words.length; }
        } else {
          c++;
          if (c >= words[w].length) { deleting = true; typeEl.textContent = words[w]; return setTimeout(step, 1800); }
        }
        typeEl.textContent = words[w].slice(0, Math.max(c, 0));
        setTimeout(step, deleting ? 40 : 80);
      };
      setTimeout(step, 2200);
    }
  }

  /* 4. cards fade in on scroll, numbers count up */
  var reveals = home.querySelectorAll(".mg-reveal");
  var counters = home.querySelectorAll(".mg-count");
  function countUp(el) {
    var to = parseInt(el.getAttribute("data-to"), 10) || 0;
    if (reduceMotion || to < 2) { el.textContent = to; return; }
    var start = null, dur = 900;
    function frame(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(frame);
    }
    el.textContent = 0;
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (e.target.classList.contains("mg-count")) countUp(e.target);
        else e.target.classList.add("is-visible");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
    counters.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* 5. gifs play while on screen, show a still frame when off screen */
  var cards = home.querySelectorAll(".mg-playable");
  function setup(card) {
    var img = card.querySelector("img.mg-gif");
    if (!img || !/\.gif($|\?)/i.test(img.getAttribute("src"))) return null;
    var gif = img.getAttribute("src");
    var api = { poster: null, playing: true, visible: false };
    api.play = function () { if (!reduceMotion && api.poster && !api.playing) { img.src = gif; api.playing = true; } };
    api.stop = function () { if (api.poster && api.playing) { img.src = api.poster; api.playing = false; } };
    function makePoster() {
      if (api.poster || !img.naturalWidth) return;
      try {
        var cvs = document.createElement("canvas");
        var scale = Math.min(1, 900 / img.naturalWidth);
        cvs.width = Math.round(img.naturalWidth * scale);
        cvs.height = Math.round(img.naturalHeight * scale);
        cvs.getContext("2d").drawImage(img, 0, 0, cvs.width, cvs.height);
        api.poster = cvs.toDataURL("image/jpeg", 0.82);
        if (reduceMotion || !api.visible) api.stop();
      } catch (e) { /* keep the gif playing if no still frame */ }
    }
    if (img.complete && img.naturalWidth) makePoster();
    else img.addEventListener("load", makePoster, { once: true });
    return api;
  }
  var players = [];
  cards.forEach(function (card) { var a = setup(card); if (a) { a.card = card; players.push(a); } });
  if ("IntersectionObserver" in window) {
    var playIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var p = players.find(function (x) { return x.card === e.target; });
        if (!p) return;
        p.visible = e.isIntersecting;
        (p.visible ? p.play : p.stop)();
      });
    }, { rootMargin: "100px 0px", threshold: 0 });
    players.forEach(function (p) { playIO.observe(p.card); });
  } else {
    players.forEach(function (p) { p.visible = true; });
  }

  /* 6. all games filter buttons */
  var filterBtns = home.querySelectorAll(".mg-filter");
  var games = home.querySelectorAll(".mg-game");
  var status = home.querySelector(".mg-filter-status");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      var shown = 0;
      games.forEach(function (g) {
        var match = key === "all" || (" " + g.getAttribute("data-tags") + " ").indexOf(" " + key + " ") > -1;
        g.hidden = !match;
        if (match) { shown++; g.classList.add("is-visible"); }
      });
      if (status) status.textContent = key === "all"
        ? "Showing all " + shown + " games"
        : "Showing " + shown + " of " + games.length + " games: " + btn.textContent.replace(/^\W+/, "").trim();
    });
  });

  /* 7. konami code secret: up up down down left right left right b a */
  var toast = document.querySelector(".mg-toast");
  var seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  var pos = 0;
  document.addEventListener("keydown", function (e) {
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = k === seq[pos] ? pos + 1 : (k === seq[0] ? 1 : 0);
    if (pos === seq.length && toast) {
      pos = 0;
      toast.innerHTML = '<svg class="mg-icon" viewBox="0 0 24 24" aria-hidden="true" style="width:1.8rem;height:1.8rem;color:#f0c75e"><path d="M7.5 7h9a4 4 0 0 1 3.9 3.1l.9 4.3a2.6 2.6 0 0 1-4.5 2.2L15.2 15H8.8l-1.6 1.6a2.6 2.6 0 0 1-4.5-2.2l.9-4.3A4 4 0 0 1 7.5 7z"/><path d="M8 10v3M6.5 11.5h3"/></svg><span><strong>Secret achievement</strong>Cheat code found. You clearly play games too. Let\'s talk!</span>';
      toast.hidden = false;
      clearTimeout(toast._t);
      toast._t = setTimeout(function () { toast.hidden = true; }, 6000);
    }
  });

  /* 8. breakdown pages: highlight the section you are reading in the contents list */
  var tocLinks = home.querySelectorAll(".mg-toc a[href^=\"#\"]");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var targets = [];
    tocLinks.forEach(function (a) {
      var el = document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
      if (el) targets.push({ el: el.closest("h2, h3") || el, link: a });
    });
    var setActive = function (link) {
      tocLinks.forEach(function (a) { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
      link.classList.add("is-active"); link.setAttribute("aria-current", "true");
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var hit = targets.find(function (x) { return x.el === e.target; });
        if (hit) setActive(hit.link);
      });
    }, { rootMargin: "-10% 0px -65% 0px" });
    targets.forEach(function (x) { spy.observe(x.el); });
  }

})();
