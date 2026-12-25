// Generated from apps/web/lib/straitDna.ts in the app repo (types stripped). Don't edit here:
// change it there and strip the types again with esbuild (loader: ts).
function dnaStateName(h) {
  return h >= 0.75 ? "Thriving" : h >= 0.05 ? "Healthy" : h >= -0.15 ? "Stagnating" : h >= -0.45 ? "Fading" : h >= -0.8 ? "Dissolving" : "Broken";
}
function dnaSpin(health, t) {
  const h = clamp(health, -1, 1), bad = Math.max(0, -h);
  const stutter = 1 - bad * 0.7 * Math.pow(Math.sin(t * 1.3), 2);
  return (0.08 + 0.34 * clamp((h + 1) / 2) + 0.12 * Math.max(0, h)) * stutter;
}
const TAU = Math.PI * 2;
function clamp(x, a = 0, b = 1) {
  return Math.max(a, Math.min(b, x));
}
function rng(seed) {
  let a = seed | 0;
  return function() {
    a |= 0;
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hx(c) {
  return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
}
function mix(a, b, t) {
  const k = clamp(t), A = hx(a), B = hx(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
}
function rgba(c, a) {
  const A = hx(c);
  return "rgba(" + A[0] + "," + A[1] + "," + A[2] + "," + Math.round(clamp(a) * 1e3) / 1e3 + ")";
}
function gapAt(m, u) {
  for (let j = 0; j < m.gaps.length; j++) if (Math.abs(u - m.gaps[j].u) < m.gaps[j].w) return m.gaps[j];
  return null;
}
function buildModel(w, h, input, layout, light, focusX) {
  const level = clamp(Math.round(input.level), 1, 100), health = clamp(input.health, -1, 1);
  const size = (level - 1) / 99, bad = Math.max(0, -health), vig = clamp((health + 1) / 2);
  const win = clamp((health - 0.45) / 0.55) * clamp(size * 1.4);
  const grow = (0.85 + 0.15 * Math.sqrt(size)) * (0.78 + 0.22 * vig + 0.12 * win);
  const reach = 0.2 + 0.8 * Math.sqrt(size);
  let R, tilt, L, cx, cy, seed, nP0, nD0, ref;
  if (layout === "banner") {
    R = h * 0.17 * grow;
    tilt = -Math.min(0.55, Math.atan2(h, w) * 1.05);
    L = Math.hypot(w, h) * 1.12 * reach;
    cx = w * focusX;
    cy = h / 2;
    seed = 17;
    nP0 = 1600;
    nD0 = 320;
    ref = 826;
  } else if (layout === "story") {
    R = w * 0.085 * grow;
    tilt = -0.5;
    L = Math.hypot(w, h * 0.5) * 1.15 * reach;
    cx = w * 0.5;
    cy = h * 0.72;
    seed = 41;
    nP0 = 1200;
    nD0 = 260;
    ref = 1440;
  } else {
    R = h * 0.13 * grow;
    tilt = -0.95;
    L = Math.hypot(w, h) * 1.1 * reach;
    cx = w / 2;
    cy = h / 2;
    seed = 29;
    nP0 = 900;
    nD0 = 150;
    ref = 400;
  }
  const dens = clamp(Math.sqrt(w * h) / ref, 0.3, 1.25);
  const gold = 0.11 * Math.pow(clamp(size * 1.15), 1.3) * clamp(vig * 1.6 - 0.6);
  const m = {
    w,
    h,
    R,
    L,
    k: TAU / (R * 5),
    ax: Math.cos(tilt),
    ay: Math.sin(tilt),
    cx,
    cy,
    F: R * 9,
    bad,
    win,
    vig,
    gold,
    sick: Math.pow(bad, 1.2),
    t: 0,
    light,
    blend: light ? "source-over" : "lighter",
    pa: light ? 0.62 + 0.33 * bad : 1,
    ps: light ? 0.75 : 1,
    blue: "",
    core: "",
    red: "",
    white: "",
    halo: "",
    goldRung: "",
    pulseCol: "",
    pc: { red: "", white: "", blue: "", sick: "", brown: "", gold: "", green: "" },
    acc: { gold: ["", ""], green: ["", ""] },
    bright: 0,
    lw: 0,
    pulses: 0,
    gaps: [],
    parts: [],
    rungs: [],
    lesions: [],
    dust: []
  };
  if (light) {
    m.blue = mix(mix("#2F6FEB", "#2563EB", win * 0.5), "#7F8F1E", bad * 0.85);
    m.core = mix(mix(mix("#1D4ED8", "#1E3A8A", win * 0.6), "#A16207", gold * 1.6), "#4F5A14", bad * 0.85);
    m.red = "#E11D48";
    m.white = "#1E40AF";
    m.halo = "#3B82F6";
    m.goldRung = "#D4950F";
    m.pc = { red: m.red, white: m.white, blue: m.blue, sick: "#8A9A1E", brown: "#7A4A22", gold: "#D4950F", green: "#0E9F6E" };
    m.pulseCol = mix("#2563EB", "#D4950F", gold * 3);
    m.acc = { gold: ["#F0B84A", "#C98A0E"], green: ["#34D399", "#059669"] };
    m.bright = Math.min(1, 0.88 + 0.12 * vig);
  } else {
    m.blue = mix(mix("#3D9BFF", "#8FD3FF", win * 0.6), "#6E7A4E", bad * 0.9);
    m.core = mix(mix(mix("#BFE0FF", "#FFFFFF", win), "#FFE6B0", gold * 1.6), "#A3A77A", bad * 0.85);
    m.red = "#FF4D6D";
    m.white = "#F2F8FF";
    m.halo = "#2F8BFF";
    m.goldRung = "#F3B63F";
    m.pc = { red: m.red, white: m.white, blue: m.blue, sick: "#A9BC3A", brown: "#8C5B33", gold: "#FFC95C", green: "#3FE3A6" };
    m.pulseCol = mix("#DDF1FF", "#FFE2A0", gold * 3);
    m.acc = { gold: ["#FFB84A", "#FFD27A"], green: ["#2FD99A", "#5CF0BC"] };
    m.bright = Math.min(1, 0.26 + 0.6 * Math.pow(vig, 1.3) + 0.14 * win);
  }
  m.lw = (light ? 1.45 : 0.55) + (light ? 0.75 : 1) * Math.pow(vig, 1.4) + 0.45 * win;
  m.pulses = Math.round(win * 7) + (health > 0.3 ? 2 : 0);
  const r = rng(seed);
  const ng = Math.round(clamp((bad - 0.3) / 0.7) * 7);
  for (let i = 0; i < ng; i++) m.gaps.push({ u: 0.06 + r() * 0.88, w: 8e-3 + r() * 0.04 * bad });
  if (input.bankrupt && health <= 0) m.gaps.push({ u: 0.5, w: 0.05, brk: true });
  const nP = Math.round(nP0 * dens * (0.25 + 0.75 * Math.sqrt(size)) * (0.45 + 0.75 * vig + 0.6 * win));
  for (let p = 0; p < nP; p++) {
    const u = r(), g = gapAt(m, u), loose = g ? g.brk ? 1 : 0.6 : 0;
    if (g && r() > 0.25) continue;
    const spread = 1 + 2.6 * r() * r() + (Math.pow(bad, 1.3) * 1.1 + loose) * R * Math.pow(r(), 2.2);
    const t = r();
    const redP = 0.02 + bad * 0.16 + (g && g.brk ? 0.5 : 0), sickP = redP + bad * 0.34, brownP = sickP + bad * 0.12;
    const goldP = brownP + gold, greenP = goldP + gold * 0.4;
    const type = t < redP ? "red" : t < sickP ? "sick" : t < brownP ? "brown" : t < goldP ? "gold" : t < greenP ? "green" : t < greenP + 0.26 + 0.12 * win ? "white" : "blue";
    m.parts.push({
      s: p % 2,
      u,
      sp: spread,
      da: r() * TAU,
      dz: (r() - 0.5) * 2,
      size: (0.7 + r() * r() * 2.4) * (0.7 + 0.4 * vig + 0.25 * win),
      tw: r() * TAU,
      type,
      drift: bad * (0.4 + r())
    });
  }
  const nR = Math.round(L / (R * 5) * 12);
  for (let q = 0; q < nR; q++) {
    const uu = (q + 0.5) / nR;
    if (gapAt(m, uu) || r() < bad * 0.65) continue;
    m.rungs.push({ u: uu, red: r() < bad * 0.18, gold: r() < gold * 1.4 });
  }
  if (bad > 0.25) for (let ls = 0; ls < Math.round(bad * 8); ls++) m.lesions.push({ u: 0.05 + r() * 0.9, s: ls % 2, r: 0.25 + r() * 0.35 });
  const nD = Math.round(nD0 * dens * (0.5 + 0.5 * Math.sqrt(size)) * (1 + bad * 0.8));
  for (let d = 0; d < nD; d++) {
    m.dust.push({
      fall: bad * (8 + r() * 22),
      u: r(),
      rad: R * (1.1 + r() * (2.4 + bad * 2)),
      a: r() * TAU,
      size: 0.5 + r() * 1.4,
      sp: (r() - 0.5) * 0.02,
      tw: r() * TAU,
      red: r() < 0.08 + bad * 0.3
    });
  }
  return m;
}
function project(m, u, ang, rho) {
  const x = (u - 0.5) * m.L;
  let wy = 0, rr = rho;
  if (m.sick) {
    wy = m.sick * m.R * 0.55 * Math.sin(u * 9.4 + m.t * 0.5) * Math.sin(u * 3.1 + 1);
    rr *= 1 + m.sick * 0.28 * Math.sin(u * 41 + 2) * Math.sin(u * 13);
  }
  const y = rr * Math.cos(ang) + wy, z = rr * Math.sin(ang), p = m.F / (m.F - z);
  return [m.cx + (x * m.ax - y * m.ay) * p, m.cy + (x * m.ay + y * m.ax) * p, z / (m.R || 1), p];
}
function paintBackground(make, w, h, dpr, input, light) {
  const c = make(Math.max(1, Math.round(w * dpr)), Math.max(1, Math.round(h * dpr)));
  const g = c.getContext("2d");
  if (!g) return null;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const health = clamp(input.health, -1, 1), vig = clamp((health + 1) / 2), bad = Math.max(0, -health);
  const win = clamp((health - 0.45) / 0.55), size = (clamp(Math.round(input.level), 1, 100) - 1) / 99;
  const gold = clamp(size * 1.15) * clamp(vig * 1.6 - 0.6);
  const base = g.createLinearGradient(0, 0, 0, h);
  if (light) {
    base.addColorStop(0, "#FDFDFE");
    base.addColorStop(1, mix("#F1F1F5", "#F1F1EA", bad));
  } else {
    base.addColorStop(0, mix("#1E1E25", "#1B1C17", bad));
    base.addColorStop(1, mix("#141419", "#121310", bad));
  }
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  const k = light ? 0.65 : 1, R = Math.hypot(w, h) * 0.62;
  const glow = (col, a, x, y, rr) => {
    if (a <= 3e-3) return;
    const gr = g.createRadialGradient(x, y, 0, x, y, rr);
    gr.addColorStop(0, rgba(col, a * k));
    gr.addColorStop(0.5, rgba(col, a * k * 0.45));
    gr.addColorStop(1, rgba(col, 0));
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  };
  glow("#3B82F6", 0.2 * Math.pow(vig, 1.6) * (1 - win * 0.4), w * 0.5, h * 0.5, R);
  glow("#E9A23B", 0.16 * Math.max(win, gold * 0.6), w * 0.62, h * 0.38, R * 0.9);
  glow(light ? "#8F9A2A" : "#7C8A2A", (light ? 0.07 : 0.15) * Math.pow(bad, 1.2), w * 0.5, h * 0.62, R);
  if (input.bankrupt && health <= 0) glow("#B3263F", 0.16 * bad, w * 0.5, h * 0.55, R * 0.7);
  const r = rng(Math.round(w * 7 + h)), n = Math.round(w * h / 22e3);
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, rad = 8 + Math.pow(r(), 2) * Math.min(w, h) * 0.1;
    const col = mix(r() < 0.25 && gold > 0.3 ? "#E9A23B" : "#5B8DEF", light ? "#9AA05A" : "#6B7236", bad);
    const al = (light ? 0.05 : 0.07) * (0.4 + 0.6 * vig) * (0.5 + r());
    const b = g.createRadialGradient(x, y, 0, x, y, rad);
    b.addColorStop(0, rgba(col, al));
    b.addColorStop(0.7, rgba(col, al * 0.7));
    b.addColorStop(1, rgba(col, 0));
    g.fillStyle = b;
    g.beginPath();
    g.arc(x, y, rad, 0, TAU);
    g.fill();
  }
  const vg = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.6);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, light ? "rgba(40,40,60,0.06)" : "rgba(0,0,0,0.32)");
  g.fillStyle = vg;
  g.fillRect(0, 0, w, h);
  return c;
}
function createDnaPainter(make) {
  const sprites = {};
  let model = null, modelKey = "";
  let bg = null, bgKey = "";
  function sprite(color, light) {
    const key = color + (light ? "L" : "D");
    if (sprites[key]) return sprites[key];
    const c = make(64, 64), g = c.getContext("2d");
    if (!g) return null;
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    if (light) {
      gr.addColorStop(0, rgba(color, 0.95));
      gr.addColorStop(0.25, rgba(color, 0.7));
      gr.addColorStop(0.5, rgba(color, 0.18));
      gr.addColorStop(1, rgba(color, 0));
    } else {
      gr.addColorStop(0, rgba(color === "#F2F8FF" ? "#FFFFFF" : mix("#FFFFFF", color, 0.5), 1));
      gr.addColorStop(0.18, rgba(color, 0.95));
      gr.addColorStop(0.45, rgba(color, 0.28));
      gr.addColorStop(1, rgba(color, 0));
    }
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    sprites[key] = c;
    return c;
  }
  function blit(ctx, s, x, y, r) {
    if (s && r > 0) ctx.drawImage(s, x - r, y - r, r * 2, r * 2);
  }
  function draw(ctx, m, rot, t, boost, shake) {
    m.t = t;
    const L = m.light;
    const bright = Math.min(1.25, m.bright * (1 + 0.6 * boost));
    ctx.globalCompositeOperation = m.blend;
    const flick = (1 - m.bad * 0.35 * Math.max(0, Math.sin(t * 9.1) * Math.sin(t * 3.7 + 1))) * (1 - shake * 0.6 * Math.abs(Math.sin(t * 23)));
    if (m.win > 0 || m.vig > 0.7 || boost > 0) {
      const gl = Math.max(m.win, (m.vig - 0.7) / 0.3 * 0.5, boost);
      const halo = sprite(m.halo, L);
      for (let gi = 0; gi <= 12; gi++) {
        const G = project(m, gi / 12, 0, 0), gs = m.R * (3.2 + 0.6 * Math.sin(t * 0.8 + gi));
        ctx.globalAlpha = clamp(0.05 * gl);
        blit(ctx, halo, G[0], G[1], gs);
      }
      ctx.globalAlpha = 1;
    }
    const phase = (u, s) => (u - 0.5) * m.L * m.k + rot + s * Math.PI;
    const bucketOf = (z) => Math.max(0, Math.min(2, Math.floor((z + 1) * 1.5)));
    const lines = (seg) => {
      ctx.beginPath();
      for (let j = 0; j < seg.length; j += 2) {
        ctx.moveTo(seg[j][0], seg[j][1]);
        ctx.lineTo(seg[j + 1][0], seg[j + 1][1]);
      }
    };
    const pulses = m.pulses + Math.round(boost * 8);
    for (let pass = 0; pass < 2; pass++) {
      const front = pass === 1;
      for (let s = 0; s < 2; s++) {
        const N = Math.round(m.L / 3), buckets = [[], [], []];
        let prev = null;
        for (let i = 0; i <= N; i++) {
          const u = i / N;
          if (gapAt(m, u)) {
            prev = null;
            continue;
          }
          const P = project(m, u, phase(u, s), m.R);
          if (prev && P[2] >= 0 === front) buckets[bucketOf(P[2])].push(prev, P);
          prev = P;
        }
        for (let b = 0; b < 3; b++) {
          if (!buckets[b].length) continue;
          const depthA = (L ? 0.6 + b * 0.2 : 0.25 + b * 0.35) * bright * flick;
          lines(buckets[b]);
          ctx.lineCap = "round";
          ctx.strokeStyle = rgba(mix(m.blue, "#FFC95C", m.gold * 2), (L ? 0.2 : 0.13) * depthA);
          ctx.lineWidth = (4 + b * 2) * (0.7 + 0.45 * m.lw);
          ctx.stroke();
          ctx.strokeStyle = rgba(m.core, 0.9 * depthA);
          ctx.lineWidth = (0.9 + b * 0.45) * m.lw;
          ctx.stroke();
        }
      }
      const rb = [[], [], []], redR = [], goldR = [];
      for (const rg of m.rungs) {
        const A = project(m, rg.u, phase(rg.u, 0), m.R * 0.94), B = project(m, rg.u, phase(rg.u, 1), m.R * 0.94);
        if ((A[2] + B[2]) / 2 >= 0 !== front) continue;
        (rg.red ? redR : rg.gold ? goldR : rb[bucketOf(Math.max(A[2], B[2]))]).push(A, B);
      }
      for (let b = 0; b < 3; b++) {
        if (!rb[b].length) continue;
        lines(rb[b]);
        ctx.strokeStyle = rgba(m.core, clamp((L ? 0.5 + b * 0.2 : 0.18 + b * 0.22) * bright * flick));
        ctx.lineWidth = (L ? 0.5 : 0.7) + 0.5 * m.lw;
        ctx.stroke();
      }
      if (redR.length) {
        lines(redR);
        ctx.strokeStyle = rgba(m.red, 0.55);
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      if (goldR.length) {
        lines(goldR);
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = rgba(m.goldRung, 0.75);
        ctx.lineWidth = 0.9 + 0.6 * m.lw;
        ctx.stroke();
        ctx.globalCompositeOperation = m.blend;
      }
      for (const pt of m.parts) {
        if (pt.type === "gold" || pt.type === "green") continue;
        const C = project(m, pt.u, phase(pt.u, pt.s) + pt.dz * 0.08, m.R + pt.dz * pt.sp * 0.5);
        if (C[2] >= 0 !== front) continue;
        const off = pt.sp * (1 + pt.drift * 0.25 * Math.sin(t * 0.6 + pt.tw));
        const x = C[0] + Math.cos(pt.da + t * 0.05 * pt.drift) * off * C[3], y = C[1] + Math.sin(pt.da + t * 0.05 * pt.drift) * off * C[3];
        const al = (0.3 + 0.7 * (C[2] + 1) / 2) * (0.75 + 0.25 * Math.sin(t * 2.2 + pt.tw)) * bright;
        ctx.globalAlpha = clamp(al * m.pa);
        blit(ctx, sprite(m.pc[pt.type], L), x, y, pt.size * C[3] * 3.2 * m.ps);
      }
      const pulse = sprite(m.pulseCol, L);
      for (let e = 0; e < pulses; e++) {
        const es = e % 2, eu = ((t * 0.045 + e / pulses) % 1 + 1) % 1;
        for (let tr = 0; tr < 6; tr++) {
          const tu = eu - tr * 4e-3;
          if (tu < 0 || gapAt(m, tu)) continue;
          const E = project(m, tu, phase(tu, es), m.R);
          if (E[2] >= 0 !== front) continue;
          ctx.globalAlpha = clamp((0.85 - tr * 0.13) * (0.4 + 0.6 * (E[2] + 1) / 2));
          blit(ctx, pulse, E[0], E[1], m.R * (0.22 - tr * 0.025) * E[3]);
        }
      }
      ctx.globalAlpha = 1;
    }
    ctx.globalCompositeOperation = "source-over";
    for (const at of m.parts) {
      if (at.type !== "gold" && at.type !== "green") continue;
      const AC = project(m, at.u, phase(at.u, at.s) + at.dz * 0.08, m.R + at.dz * at.sp * 0.5);
      const ax = AC[0] + Math.cos(at.da) * at.sp * AC[3], ay = AC[1] + Math.sin(at.da) * at.sp * AC[3];
      const ar = at.size * AC[3] * 0.85, aa = (0.45 + 0.55 * (AC[2] + 1) / 2) * (0.8 + 0.2 * Math.sin(t * 2.2 + at.tw));
      const col = m.acc[at.type];
      ctx.globalAlpha = clamp(aa * 0.22);
      ctx.fillStyle = col[0];
      ctx.beginPath();
      ctx.arc(ax, ay, ar * 2, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = clamp(aa);
      ctx.fillStyle = col[1];
      ctx.beginPath();
      ctx.arc(ax, ay, ar, 0, TAU);
      ctx.fill();
    }
    for (const le of m.lesions) {
      const Lp = project(m, le.u, phase(le.u, le.s), m.R), lr = m.R * le.r * Lp[3] * (L ? 0.6 : 1);
      const lg = ctx.createRadialGradient(Lp[0], Lp[1], 0, Lp[0], Lp[1], lr);
      const lc = L ? ["110,92,40", "140,140,60"] : ["22,16,6", "40,44,12"], la = (L ? 0.32 : 0.75) * m.sick;
      lg.addColorStop(0, "rgba(" + lc[0] + "," + la + ")");
      lg.addColorStop(0.6, "rgba(" + lc[1] + "," + la * 0.45 + ")");
      lg.addColorStop(1, "rgba(" + lc[1] + ",0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(Lp[0], Lp[1], lr, 0, TAU);
      ctx.fill();
    }
    ctx.globalCompositeOperation = m.blend;
    for (const ds of m.dust) {
      const uu = ((ds.u + t * ds.sp) % 1 + 1) % 1, D = project(m, uu, ds.a + rot * 0.35, ds.rad);
      if (ds.fall) D[1] = ((D[1] + t * ds.fall) % (m.h + 20) + m.h + 20) % (m.h + 20) - 10;
      const a2 = (0.12 + 0.3 * (D[2] + 1) / 2) * (0.6 + 0.4 * Math.sin(t * 1.4 + ds.tw)) * (0.6 + 0.4 * bright);
      const col = ds.red ? m.bad > 0.3 && ds.tw > 3 ? m.pc.sick : m.red : ds.tw < m.gold * 12 ? m.pc.gold : m.blue;
      ctx.globalAlpha = clamp(a2 * m.pa);
      blit(ctx, sprite(col, L), D[0], D[1], ds.size * D[3] * 3);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }
  return {
    paint(ctx, f) {
      const level = clamp(Math.round(f.input.level), 1, 100), healthPct = Math.round(clamp(f.input.health, -1, 1) * 100);
      const input = { level, health: healthPct / 100, bankrupt: !!f.input.bankrupt };
      const focusX = clamp(f.focusX ?? 0.5);
      const key = [f.w, f.h, level, healthPct, input.bankrupt, f.layout, f.light, focusX].join("|");
      if (!model || key !== modelKey) {
        model = buildModel(f.w, f.h, input, f.layout, f.light, focusX);
        modelKey = key;
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      if (f.background) {
        const bk = key + "|" + f.dpr;
        if (!bg || bk !== bgKey) {
          bg = paintBackground(make, f.w, f.h, f.dpr, input, f.light);
          bgKey = bk;
        }
        if (bg) ctx.drawImage(bg, 0, 0, f.w, f.h);
      } else {
        ctx.clearRect(0, 0, f.w, f.h);
      }
      draw(ctx, model, f.rot, f.t, clamp(f.boost ?? 0), clamp(f.shake ?? 0));
    }
  };
}
export {
  createDnaPainter,
  dnaSpin,
  dnaStateName
};
