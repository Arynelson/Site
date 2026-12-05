/* Gravity rain garden.
   Hero: three clouds rain toward the systems they feed; the pointer bends the pull.
   Rain laws: drops travel along each case's pipeline diagram while it is on screen.
   Pool: slow ripples behind the contact section. */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const css = getComputedStyle(document.documentElement);
  const token = (name) => css.getPropertyValue(name).trim();
  const COLORS = {
    blue: token("--blue") || "#7fb2ff",
    red: token("--red") || "#ff7a66",
    clear: token("--clear") || "#dfe7ea",
  };
  const INK_2 = token("--ink-2") || "#b8c3b4";
  const INK_3 = token("--ink-3") || "#8f9c8c";

  function rgba(hex, a) {
    const n = parseInt(hex.replace("#", ""), 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
  }

  /* Visitors can stop all ambient motion (WCAG 2.2.2); the choice persists for the visit. */
  const loops = [];
  const stills = []; // surfaces that redraw as a still picture when paused
  let paused = sessionStorage.getItem("rain-paused") === "1";
  const toggle = document.querySelector("[data-motion-toggle]");
  function syncToggle() {
    if (!toggle) return;
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.textContent = paused ? "Resume rain" : "Pause rain";
  }
  if (toggle) {
    syncToggle();
    toggle.addEventListener("click", () => {
      paused = !paused;
      sessionStorage.setItem("rain-paused", paused ? "1" : "0");
      syncToggle();
      loops.forEach((sync) => sync());
      if (paused) stills.forEach((draw) => draw());
    });
  }

  /* Runs `frame(dt)` only while `el` is on screen, the tab is visible and motion is allowed. */
  function loopWhileVisible(el, frame) {
    let raf = 0;
    let last = 0;
    let onScreen = false;
    const tick = (t) => {
      const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
      last = t;
      frame(dt);
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      const run = onScreen && !document.hidden && !reduceMotion.matches && !paused;
      if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
      if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }, { threshold: 0.05 }).observe(el);
    document.addEventListener("visibilitychange", sync);
    reduceMotion.addEventListener("change", sync);
    loops.push(sync);
    return sync;
  }

  function fitCanvas(canvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: width, h: height };
  }

  /* ---------------- Hero garden ---------------- */
  function heroGarden() {
    const hero = document.querySelector(".hero");
    const canvas = hero && hero.querySelector(".hero__garden");
    if (!canvas) return;

    const copy = hero.querySelector(".hero__copy");
    const legend = hero.querySelector(".legend");

    const CLOUDS = [
      { id: "blue", label: "automation", color: COLORS.blue },
      { id: "red", label: "AI", color: COLORS.red },
      { id: "clear", label: "product", color: COLORS.clear },
    ];
    // Which systems each rain actually fed (see the cases below the fold).
    const BEDS = [
      { name: "Post-sales reports", short: "Reports", note: "6 h → 20 min", feeds: ["blue"] },
      { name: "Ummix AI", short: "Ummix AI", note: "campaign assistant", feeds: ["red"] },
      { name: "IdeorAI", short: "IdeorAI", note: "beta in 90 days", feeds: ["red", "clear"] },
      { name: "Ummix Ads platform", short: "Platform", note: "built end to end", feeds: ["clear", "blue"] },
    ];

    let ctx, w, h, area;
    let drops = [];
    let ripples = [];
    let pointer = null;
    let small = false;

    function layout() {
      ({ ctx, w, h } = fitCanvas(canvas));
      const heroBox = hero.getBoundingClientRect();
      const copyBox = copy.getBoundingClientRect();
      const legendTop = legend.getBoundingClientRect().top - heroBox.top;
      small = w < 820;
      // the garden starts where the longest line of copy ends
      const boxes = [...copy.children].map((el) => el.getBoundingClientRect());
      const copyRight = Math.max(...boxes.map((b) => b.right)) - heroBox.left;
      const copyBottom = Math.max(...boxes.map((b) => b.bottom)) - heroBox.top;

      area = small
        ? { x0: 24, x1: w - 24, y0: copyBottom + 48, y1: legendTop - 44 }
        : {
            x0: Math.max(copyRight + 64, w * 0.5),
            x1: w - Math.max(56, (w - 1400) / 2),
            y0: 96,
            y1: legendTop - 86,
          };
      const aw = area.x1 - area.x0;
      const ah = Math.max(140, area.y1 - area.y0);

      const cloudXs = [0.18, 0.52, 0.84];
      const cloudYs = [0.16, 0.06, 0.2];
      CLOUDS.forEach((c, i) => {
        c.x = area.x0 + aw * cloudXs[i];
        c.y = area.y0 + ah * cloudYs[i];
        c.r = small ? 15 : 22;
      });

      const bedXs = small ? [0.1, 0.36, 0.62, 0.85] : [0.08, 0.38, 0.66, 0.93];
      const bedYs = small ? [0.84, 1, 0.84, 1] : [0.9, 0.98, 0.86, 0.96];
      BEDS.forEach((b, i) => {
        b.x = area.x0 + aw * bedXs[i];
        b.y = area.y0 + ah * bedYs[i];
        b.rx = small ? 24 : 38;
        b.ry = small ? 6 : 9;
      });

      const target = Math.round(Math.min(170, Math.max(45, (aw * ah) / 1700)));
      drops = Array.from({ length: target }, () => spawn(true));
      ripples = [];
      if (reduceMotion.matches || paused) drawStill();
    }

    function spawn(scatter) {
      const cloud = CLOUDS[(Math.random() * CLOUDS.length) | 0];
      const beds = BEDS.filter((b) => b.feeds.includes(cloud.id));
      const bed = beds[(Math.random() * beds.length) | 0];
      return {
        cloud,
        bed,
        x: cloud.x + (Math.random() - 0.5) * cloud.r * 2.2,
        y: cloud.y + cloud.r * 0.6,
        vx: (Math.random() - 0.5) * 10,
        vy: 30 + Math.random() * 40,
        age: 0,
        // stagger the first wave so the garden does not start as one sheet of rain
        wait: scatter ? Math.random() * 3.5 : Math.random() * 0.6,
      };
    }

    function step(d, dt) {
      if (d.wait > 0) { d.wait -= dt; return; }
      d.age += dt;
      const dx = d.bed.x - d.x;
      const dy = d.bed.y - d.y;
      const dist = Math.hypot(dx, dy) || 1;
      // local gravity: every drop falls toward the system its cloud feeds,
      // and the pull grows near the bed so a deflected drop still lands
      const g = 240 + Math.max(0, 140 - dist) * 6;
      let ax = (dx / dist) * g;
      let ay = (dy / dist) * g + 60;
      if (pointer) {
        const px = pointer.x - d.x;
        const py = pointer.y - d.y;
        const pd = Math.hypot(px, py);
        const R = small ? 120 : 190;
        if (pd < R && pd > 1) {
          const pull = 900 * (1 - pd / R);
          ax += (px / pd) * pull;
          ay += (py / pd) * pull;
        }
      }
      // narrow gardens get thicker air, so drops cannot overshoot the edge beds
      const drag = small ? 2.4 : 1.2;
      d.vx = (d.vx + ax * dt) * (1 - drag * dt);
      d.vy = (d.vy + ay * dt) * (1 - drag * dt);
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      // the garden has walls: drops never leave the canvas sideways
      if (d.x < 4) { d.x = 4; d.vx = Math.abs(d.vx) * 0.3; }
      if (d.x > w - 4) { d.x = w - 4; d.vx = -Math.abs(d.vx) * 0.3; }

      const ex = (d.x - d.bed.x) / d.bed.rx;
      const ey = (d.y - d.bed.y) / (d.bed.ry * 2.4);
      if (ex * ex + ey * ey < 1) {
        ripples.push({ x: d.x, y: d.bed.y, color: d.cloud.color, t: 0, rx: d.bed.rx });
        Object.assign(d, spawn(false));
      } else if (d.age > 7 || d.y > h + 20) {
        Object.assign(d, spawn(false));
      }
    }

    function drawCloud(c) {
      const r = c.r;
      const x = c.x;
      const y = c.y;
      // authored silhouette: three uneven crowns over a flat, rain-heavy belly
      const shape = () => {
        ctx.beginPath();
        ctx.moveTo(x - 1.15 * r, y + 0.55 * r);
        ctx.bezierCurveTo(x - 1.75 * r, y + 0.55 * r, x - 1.7 * r, y - 0.35 * r, x - 1.0 * r, y - 0.22 * r);
        ctx.bezierCurveTo(x - 0.95 * r, y - 1.05 * r, x + 0.05 * r, y - 1.25 * r, x + 0.25 * r, y - 0.6 * r);
        ctx.bezierCurveTo(x + 0.6 * r, y - 1.0 * r, x + 1.35 * r, y - 0.75 * r, x + 1.15 * r, y - 0.05 * r);
        ctx.bezierCurveTo(x + 1.7 * r, y + 0.05 * r, x + 1.7 * r, y + 0.55 * r, x + 1.1 * r, y + 0.55 * r);
        ctx.closePath();
      };
      shape();
      ctx.fillStyle = rgba(c.color, 0.94);
      ctx.fill();
      // the belly sits in its own shade, flat, no glow
      ctx.save();
      shape();
      ctx.clip();
      ctx.fillStyle = "rgba(20, 27, 23, 0.16)";
      ctx.fillRect(x - 2 * r, y + 0.18 * r, 4 * r, r);
      ctx.restore();

      // label riding a curved baseline above the cloud
      const text = c.label;
      const radius = r * 2.3;
      const cx = c.x;
      const cy = c.y + radius - r * 1.65;
      ctx.font = `500 ${small ? 12 : 14}px Figtree, system-ui, sans-serif`;
      ctx.fillStyle = rgba(c.color, 0.95);
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      const widths = [...text].map((ch) => ctx.measureText(ch).width + 0.8);
      const total = widths.reduce((a, b) => a + b, 0);
      let angle = -Math.PI / 2 - total / radius / 2;
      [...text].forEach((ch, i) => {
        const a = angle + widths[i] / radius / 2;
        ctx.save();
        ctx.translate(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius);
        ctx.rotate(a + Math.PI / 2);
        ctx.fillText(ch, 0, 0);
        ctx.restore();
        angle += widths[i] / radius;
      });
    }

    function drawBed(b) {
      ctx.strokeStyle = "rgba(214, 226, 214, 0.32)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, b.rx, b.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // labels sit above the rain layer, on a patch of ground, so no streak crosses them
    function drawBedLabel(b) {
      ctx.font = `600 ${small ? 11 : 13}px Figtree, system-ui, sans-serif`;
      const name = small ? b.short : b.name;
      const lw = ctx.measureText(name).width + 10;
      const lh = small ? 16 : 36;
      ctx.fillStyle = "rgba(27, 35, 31, 0.82)";
      ctx.fillRect(b.x - lw / 2, b.y + b.ry + 5, lw, lh);
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillStyle = INK_2;
      ctx.font = `600 ${small ? 11 : 13}px Figtree, system-ui, sans-serif`;
      ctx.fillText(small ? b.short : b.name, b.x, b.y + b.ry + 8);
      if (!small) {
        ctx.fillStyle = INK_3;
        ctx.font = "400 12px Figtree, system-ui, sans-serif";
        ctx.fillText(b.note, b.x, b.y + b.ry + 26);
      }
    }

    function drawDrop(d) {
      if (d.wait > 0) return;
      const len = 0.07;
      ctx.strokeStyle = rgba(d.cloud.color, 0.85);
      ctx.lineWidth = d.cloud.id === "clear" ? 1.2 : 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - d.vx * len, d.y - d.vy * len);
      ctx.stroke();
    }

    function drawRipples(dt) {
      ripples = ripples.filter((r) => (r.t += dt) < 1.1);
      for (const r of ripples) {
        const k = r.t / 1.1;
        ctx.strokeStyle = rgba(r.color, 0.6 * (1 - k));
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, 3 + k * r.rx * 0.55, 1 + k * 5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // The pull radius follows the pointer as a faint ring, so the signature interaction is discoverable.
    const ring = { x: 0, y: 0, a: 0 };
    function drawPull(dt) {
      if (pointer) { ring.x = pointer.x; ring.y = pointer.y; }
      ring.a += ((pointer ? 1 : 0) - ring.a) * Math.min(1, dt * 8);
      if (ring.a < 0.02) return;
      const R = small ? 120 : 190;
      ctx.strokeStyle = `rgba(214, 226, 214, ${0.16 * ring.a})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 7]);
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, R * (0.92 + 0.08 * ring.a), 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = `rgba(234, 238, 228, ${0.5 * ring.a})`;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    function frame(dt) {
      ctx.clearRect(0, 0, w, h);
      BEDS.forEach(drawBed);
      drawPull(dt);
      for (const d of drops) { step(d, dt); drawDrop(d); }
      drawRipples(dt);
      BEDS.forEach(drawBedLabel);
      CLOUDS.forEach(drawCloud);
    }

    // Reduced motion: the same garden as a still drawing of each rain's trajectory.
    function drawStill() {
      ctx.clearRect(0, 0, w, h);
      BEDS.forEach(drawBed);
      for (const cloud of CLOUDS) {
        for (const bed of BEDS.filter((b) => b.feeds.includes(cloud.id))) {
          for (let k = 0; k < 3; k++) {
            const d = { cloud, bed, x: cloud.x + (k - 1) * cloud.r * 0.6, y: cloud.y + cloud.r * 0.6, vx: (k - 1) * 8, vy: 40, age: 0, wait: 0 };
            ctx.strokeStyle = rgba(cloud.color, 0.45);
            ctx.lineWidth = 1;
            ctx.setLineDash([2, 6]);
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            for (let i = 0; i < 400 && d.bed === bed && d.cloud === cloud; i++) {
              const before = d.bed;
              step(d, 1 / 60);
              if (d.bed !== before || d.age === 0) break;
              ctx.lineTo(d.x, d.y);
            }
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }
      }
      BEDS.forEach(drawBedLabel);
      CLOUDS.forEach(drawCloud);
    }

    hero.addEventListener("pointermove", (e) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
    });
    hero.addEventListener("pointerleave", () => { pointer = null; });

    let resizeTimer = 0;
    new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layout, 120);
    }).observe(hero);

    const start = () => { layout(); loopWhileVisible(hero, frame); stills.push(drawStill); };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
    reduceMotion.addEventListener("change", () => { if (reduceMotion.matches) drawStill(); });
  }

  /* ---------------- Rain-law diagrams ---------------- */
  // Each figure carries a horizontal and a vertical diagram; only the visible one runs.
  // Geometry is read lazily, the first time a diagram is on screen.
  function rainLaws() {
    const NS = "http://www.w3.org/2000/svg";
    document.querySelectorAll(".law__svg").forEach((svg) => {
      const layer = svg.querySelector(".law__drops");
      const colors = (layer.dataset.color || "blue").split(",").map((c) => COLORS[c.trim()]);
      let paths = null;
      let starts, next;

      function measure() {
        paths = [...svg.querySelectorAll(".law__paths path")].map((p) => {
          const len = p.getTotalLength();
          return { p, len, a: p.getPointAtLength(0), b: p.getPointAtLength(len) };
        });
        const near = (u, v) => Math.hypot(u.x - v.x, u.y - v.y) < 2;
        starts = paths.filter((s) => !paths.some((o) => near(o.b, s.a)));
        next = (seg) => paths.filter((o) => near(seg.b, o.a));
      }

      function route() {
        const chain = [starts[(Math.random() * starts.length) | 0]];
        let options;
        while ((options = next(chain[chain.length - 1])).length) {
          chain.push(options[(Math.random() * options.length) | 0]);
        }
        return chain;
      }

      // A drop arriving at an outcome makes it ripple once (WAAPI: runs off the main loop).
      function pulse(at, color) {
        const ring = document.createElementNS(NS, "circle");
        ring.setAttribute("cx", at.x); ring.setAttribute("cy", at.y); ring.setAttribute("r", 8);
        ring.setAttribute("fill", "none"); ring.setAttribute("stroke", color); ring.setAttribute("stroke-width", 1.2);
        ring.style.transformBox = "fill-box";
        ring.style.transformOrigin = "center";
        layer.appendChild(ring);
        ring.animate(
          [{ transform: "scale(1)", opacity: 0.9 }, { transform: "scale(2.6)", opacity: 0 }],
          { duration: 700, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        ).onfinish = () => ring.remove();
      }

      if (reduceMotion.matches) {
        // still drawing: one drop resting halfway along every path
        new IntersectionObserver(([e], obs) => {
          if (!e.isIntersecting) return;
          obs.disconnect();
          measure();
          paths.forEach(({ p, len }, i) => {
            const pt = p.getPointAtLength(len / 2);
            const c = document.createElementNS(NS, "circle");
            c.setAttribute("cx", pt.x); c.setAttribute("cy", pt.y); c.setAttribute("r", 3.5);
            c.setAttribute("fill", colors[i % colors.length]);
            layer.appendChild(c);
          });
        }).observe(svg);
        return;
      }

      let drops = null;
      const SPEED = 170;
      loopWhileVisible(svg, (dt) => {
        if (!drops) {
          measure();
          drops = Array.from({ length: 9 }, (_, i) => {
            const el = document.createElementNS(NS, "circle");
            el.setAttribute("r", 4);
            el.setAttribute("fill", colors[i % colors.length]);
            el.style.opacity = "0";
            layer.appendChild(el);
            return { el, chain: route(), seg: 0, at: 0, delay: i * 0.55 };
          });
        }
        for (const d of drops) {
          if (d.delay > 0) { d.delay -= dt; continue; }
          d.at += SPEED * dt;
          let seg = d.chain[d.seg];
          while (d.at > seg.len) {
            d.at -= seg.len;
            d.seg += 1;
            if (d.seg >= d.chain.length) {
              pulse(d.chain[d.chain.length - 1].b, d.el.getAttribute("fill"));
              d.chain = route(); d.seg = 0; d.at = 0; d.delay = Math.random() * 0.8;
              d.el.style.opacity = "0";
              break;
            }
            seg = d.chain[d.seg];
          }
          if (d.delay > 0) continue;
          const pt = d.chain[d.seg].p.getPointAtLength(d.at);
          d.el.setAttribute("cx", pt.x.toFixed(1));
          d.el.setAttribute("cy", pt.y.toFixed(1));
          d.el.style.opacity = "1";
        }
      });
    });
  }

  /* ---------------- Curved region subtitles ---------------- */
  // Local gravity bends the small line under each case title. The original text
  // stays in the DOM for assistive tech; the curve is a decorative copy.
  function arcs() {
    const NS = "http://www.w3.org/2000/svg";
    document.querySelectorAll(".region__title span").forEach((span, i) => {
      const text = span.textContent.trim();
      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("class", "arc");
      svg.setAttribute("aria-hidden", "true");
      const id = "arc-" + i;
      const path = document.createElementNS(NS, "path");
      path.setAttribute("id", id);
      path.setAttribute("fill", "none");
      const label = document.createElementNS(NS, "text");
      const tp = document.createElementNS(NS, "textPath");
      tp.setAttribute("href", "#" + id);
      tp.textContent = text;
      label.appendChild(tp);
      svg.append(path, label);
      span.after(svg);
      span.classList.add("sr-only");

      // size the curve to the text: measure a straight run, then let it sag
      const probe = document.createElementNS(NS, "text");
      probe.textContent = text;
      svg.appendChild(probe);
      const len = probe.getComputedTextLength() || text.length * 10;
      probe.remove();
      const sag = Math.min(14, len * 0.05);
      const w = len + 8;
      path.setAttribute("d", "M2 10 Q " + w / 2 + " " + (10 + sag * 2) + " " + w + " 10");
      svg.setAttribute("viewBox", "0 -12 " + (w + 4) + " " + (34 + sag));
      svg.setAttribute("width", w + 4);
      svg.setAttribute("height", 34 + sag);
    });
  }

  /* ---------------- Contact pool ---------------- */
  // Drops fall into the pool under the contact details and settle as rings.
  function pool() {
    const section = document.querySelector(".pool");
    const canvas = section && section.querySelector(".pool__ripples");
    if (!canvas) return;
    let ctx, w, h;
    let rings = [];
    let falling = [];
    let clock = 0;
    const palette = [COLORS.blue, COLORS.red, COLORS.clear];
    const surface = () => h - 34;
    const fit = () => ({ ctx, w, h } = fitCanvas(canvas));
    fit();
    new ResizeObserver(fit).observe(section);

    loopWhileVisible(section, (dt) => {
      clock += dt;
      if (clock > 1.1) {
        clock = 0;
        falling.push({ x: w * (0.2 + Math.random() * 0.6), y: surface() - 160, v: 120, c: palette[(Math.random() * 3) | 0] });
      }
      ctx.clearRect(0, 0, w, h);

      // the pool's level surface
      ctx.strokeStyle = "rgba(214, 226, 214, 0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(w / 2, surface(), Math.min(w * 0.42, 420), 18, 0, 0, Math.PI * 2);
      ctx.stroke();

      falling = falling.filter((d) => {
        d.v += 520 * dt;
        d.y += d.v * dt;
        if (d.y >= surface()) {
          rings.push({ x: d.x, y: surface(), t: 0, c: d.c });
          return false;
        }
        ctx.strokeStyle = rgba(d.c, 0.75 * Math.min(1, (d.y - (surface() - 160)) / 40));
        ctx.lineWidth = 1.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x, d.y - d.v * 0.05);
        ctx.stroke();
        return true;
      });

      rings = rings.filter((r) => (r.t += dt) < 3);
      for (const r of rings) {
        const k = r.t / 3;
        for (let i = 0; i < 3; i++) {
          const kk = Math.max(0, k - i * 0.12);
          ctx.strokeStyle = rgba(r.c, 0.32 * (1 - kk));
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, 3 + kk * 110, 1 + kk * 14, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    });
  }

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(arcs);
  heroGarden();
  rainLaws();
  pool();
})();
