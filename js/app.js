(() => {
  "use strict";

  const DEFAULT_COLOR = "#8b7bff";
  const grid = document.getElementById("grid");
  const tpl = document.getElementById("card-tpl");
  const nowEl = document.getElementById("now");

  const parseDate = (s) => {
    // "YYYY-MM-DD" alone is parsed as UTC by JS; force local midnight instead.
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) s += "T00:00";
    return new Date(s);
  };

  const pad = (n) => String(n).padStart(2, "0");

  const dateFmt = new Intl.DateTimeFormat("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });
  const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });

  const items = COUNTDOWNS
    .map((c) => ({
      ...c,
      target: parseDate(c.date),
      from: c.start ? parseDate(c.start) : null,
      color: c.color || DEFAULT_COLOR,
    }))
    .filter((c) => !isNaN(c.target))
    .sort((a, b) => {
      const now = Date.now();
      const aDone = a.target <= now, bDone = b.target <= now;
      if (aDone !== bDone) return aDone ? 1 : -1;
      return aDone ? b.target - a.target : a.target - b.target;
    });

  if (!items.length) {
    grid.innerHTML = '<p class="empty">No countdowns yet — add one in <code>js/countdowns.js</code>.</p>';
    return;
  }

  // Build cards
  items.forEach((c, i) => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.style.setProperty("--accent", c.color);
    node.style.setProperty("--delay", `${i * 90}ms`);
    node.querySelector(".emoji").textContent = c.emoji || "⏳";
    node.querySelector(".title").textContent = c.title;
    const hasTime = /T\d{2}:\d{2}/.test(c.date) && !/T00:00$/.test(c.date);
    node.querySelector(".meta").textContent =
      dateFmt.format(c.target) + (hasTime ? ` · ${timeFmt.format(c.target)}` : "");
    const note = node.querySelector(".note");
    if (c.note) note.textContent = c.note; else note.remove();
    if (c.from) node.querySelector(".progress").hidden = false;

    c.el = node;
    c.nums = {};
    node.querySelectorAll(".num").forEach((n) => (c.nums[n.dataset.u] = n));
    c.badge = node.querySelector(".badge");
    c.bar = node.querySelector(".bar");
    c.last = {};

    // Subtle 3D tilt on devices with a real pointer
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      node.addEventListener("pointermove", (e) => {
        const r = node.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        node.style.setProperty("--rx", `${-y * 6}deg`);
        node.style.setProperty("--ry", `${x * 8}deg`);
        node.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
        node.style.setProperty("--my", `${(y + 0.5) * 100}%`);
      });
      node.addEventListener("pointerleave", () => {
        node.style.setProperty("--rx", "0deg");
        node.style.setProperty("--ry", "0deg");
      });
    }

    grid.appendChild(node);
  });

  const setNum = (c, key, val) => {
    if (c.last[key] === val) return;
    c.last[key] = val;
    const el = c.nums[key];
    el.textContent = val;
    el.classList.remove("tick");
    void el.offsetWidth; // restart animation
    el.classList.add("tick");
  };

  const badgeText = (ms, days) => {
    if (ms <= 0) return "Done";
    if (days === 0) return "Today";
    if (days === 1) return "Tomorrow";
    if (days < 7) return "This week";
    if (days < 31) return `${Math.ceil(days / 7)} weeks`;
    return `${Math.round(days / 30.44)} months`;
  };

  const tick = () => {
    const now = Date.now();
    nowEl.textContent = new Date(now).toLocaleTimeString("en-GB");

    items.forEach((c) => {
      const ms = c.target - now;
      if (ms <= 0) {
        if (!c.el.classList.contains("is-done")) {
          c.el.classList.add("is-done");
          c.badge.textContent = "Done";
          if (c.from) c.bar.style.transform = "scaleX(1)";
        }
        return;
      }
      const total = Math.floor(ms / 1000);
      const d = Math.floor(total / 86400);
      const h = Math.floor((total % 86400) / 3600);
      const m = Math.floor((total % 3600) / 60);
      const s = total % 60;
      setNum(c, "d", d > 99 ? String(d) : pad(d));
      setNum(c, "h", pad(h));
      setNum(c, "m", pad(m));
      setNum(c, "s", pad(s));
      c.el.classList.toggle("is-soon", d < 1);
      c.badge.textContent = badgeText(ms, Math.floor(ms / 86400000));

      if (c.from) {
        const span = c.target - c.from;
        const p = Math.min(1, Math.max(0, (now - c.from) / span));
        c.bar.style.transform = `scaleX(${p})`;
        c.bar.dataset.pct = `${Math.floor(p * 100)}%`;
      }
    });
  };

  tick();
  // Align to the start of each second so all digits flip together
  setTimeout(() => { tick(); setInterval(tick, 1000); }, 1000 - (Date.now() % 1000));

  // ── Starfield ────────────────────────────────────────────────
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [], W, H, dpr;

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.width = innerWidth * dpr;
    H = canvas.height = innerHeight * dpr;
    const count = Math.round((innerWidth * innerHeight) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: (Math.random() * 1.2 + 0.2) * dpr,
      t: Math.random() * Math.PI * 2,
      v: Math.random() * 0.02 + 0.005,
      dy: (Math.random() * 0.15 + 0.03) * dpr,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      s.t += s.v;
      s.y -= s.dy;
      if (s.y < 0) { s.y = H; s.x = Math.random() * W; }
      ctx.globalAlpha = 0.35 + Math.sin(s.t) * 0.3;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  };

  addEventListener("resize", resize);
  resize();
  draw();
})();
