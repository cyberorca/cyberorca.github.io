import * as k from "./kit/iso-kit.mjs";

/* ------------------------------------------------------------------ *
 * Connection pool figure: a patch bay.
 *   10 sockets in a row = the pool. A plug standing out of a socket = a
 *   connection lent to a request. A puck = a request. Pucks wait in a lane
 *   at the left (the queue); the head puck takes the first free socket,
 *   lifts its plug, holds it, then gives it back and leaves to the tray.
 * Sections: 1 model (pure) · 2 view maths · 3 static scene · 4 live mount.
 * ------------------------------------------------------------------ */

/* ---------- 1. model (pure, no DOM, no kit) ---------- */
export const POOL = 10;
export const PITCH = 24;
export const X0 = -108;
export const QX = -136; // x of the head of the queue, in line with the row
export const QSTEP = 17;
export const QVIS = 7;
export const QMAX = 12;
export const FLY = 0.62; // seconds a request takes to walk from the queue to its connection
export const RELEASE = 0.35; // seconds a connection takes to be handed back
export const EXIT = 1.0;
export const HOLD = [2.4, 5.6]; // seconds a request holds a connection (mean 4.0)
export const RATE = [0.6, 3.2]; // requests per second, from calm to flood
export const WARM = 16; // seconds simulated before the first frame, so the preview is not empty
const PERIOD = 44;

export const colX = (index) => X0 + PITCH * index;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function makeSim(seed = 11) {
  return {
    t: 0,
    next: 0.4,
    rnd: rng(seed),
    id: 0,
    queue: [],
    slots: Array.from({ length: POOL }, () => ({ state: "idle", puck: null, t: 0 })),
    pucks: [],
  };
}

/** Advance the pool by dt seconds at `rate` new requests per second. */
export function step(sim, dt, rate) {
  sim.t += dt;
  sim.next -= dt;
  while (sim.next <= 0) {
    sim.next += -Math.log(1 - sim.rnd()) / Math.max(rate, 0.05);
    if (sim.queue.length < QMAX) {
      const puck = { id: sim.id++, state: "queued", t: 0, slot: -1, hold: 0 };
      sim.pucks.push(puck);
      sim.queue.push(puck);
    }
  }
  for (const slot of sim.slots) {
    if (slot.state !== "leaving") continue;
    slot.t += dt;
    if (slot.t >= RELEASE) {
      slot.state = "idle";
      slot.puck = null;
    }
  }
  for (const puck of sim.pucks) {
    puck.t += dt;
    if (puck.state === "flying" && puck.t >= FLY) {
      puck.state = "seated";
      puck.t = 0;
      puck.hold = HOLD[0] + sim.rnd() * (HOLD[1] - HOLD[0]);
      sim.slots[puck.slot].state = "busy";
    } else if (puck.state === "seated" && puck.t >= puck.hold) {
      puck.state = "exiting";
      puck.t = 0;
      const slot = sim.slots[puck.slot];
      slot.state = "leaving";
      slot.t = 0;
    } else if (puck.state === "exiting" && puck.t >= EXIT) {
      puck.state = "gone";
    }
  }
  sim.pucks = sim.pucks.filter((puck) => puck.state !== "gone");
  for (let index = 0; index < POOL && sim.queue.length; index++) {
    const slot = sim.slots[index];
    if (slot.state !== "idle") continue;
    const puck = sim.queue.shift();
    puck.state = "flying";
    puck.t = 0;
    puck.slot = index;
    slot.state = "taking";
    slot.puck = puck;
  }
}

/** Connections out of the pool: lent, in use, or on their way back. */
export const busyOf = (sim) => sim.slots.filter((slot) => slot.state !== "idle").length;
export const readoutOf = (sim) => `${busyOf(sim)} of ${POOL} busy · ${sim.queue.length} waiting`;

const smooth01 = (value) => {
  const u = Math.min(1, Math.max(0, value));
  return u * u * (3 - 2 * u);
};

/** The idle tour: calm, a flood that fills the pool and the queue, calm again. */
export function tourRate(t) {
  const wave = 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / PERIOD);
  return RATE[0] + (RATE[1] - RATE[0]) * smooth01((wave - 0.35) / 0.5);
}

/* ---------- 2. view maths (pure) ---------- */
export const PUCK_R = 8;
export const PUCK_H = 6;
export const LIFT = 16; // how far a lent plug stands out of its socket
export const SOCKET_TOP = 8;
export const SEAT_Z = SOCKET_TOP + 4 + LIFT; // a puck resting on a lent plug
export const HOVER = 46; // height requests travel at
export const TRAY_X = 140;
export const TRAY_Z = 3;
export const LANE_Z = 0.6;

export const makeView = () => new Map();

export function advanceView(sim, view, dt) {
  for (const puck of sim.pucks) {
    if (!view.has(puck.id)) view.set(puck.id, { x: QX - (QSTEP * QVIS + 10), op: 0, from: undefined });
    const v = view.get(puck.id);
    if (puck.state === "flying" && v.from === undefined) v.from = v.x;
  }
  sim.queue.forEach((puck, index) => {
    const v = view.get(puck.id);
    const targetX = QX - QSTEP * Math.min(index, QVIS);
    const targetOp = index < QVIS ? 1 : 0;
    v.x += (targetX - v.x) * (1 - Math.exp(-dt / 0.16));
    v.op += (targetOp - v.op) * (1 - Math.exp(-dt / 0.2));
  });
  const alive = new Set(sim.pucks.map((puck) => puck.id));
  for (const id of view.keys()) if (!alive.has(id)) view.delete(id);
}

export function poseOf(puck, v) {
  const column = colX(Math.max(0, puck.slot));
  if (puck.state === "queued") return { x: v.x, y: 0, z: LANE_Z, op: v.op };
  if (puck.state === "flying") {
    const u = puck.t / FLY;
    const op = Math.max(v.op, smooth01(u / 0.15));
    if (u < 0.3) return { x: v.from, y: 0, z: LANE_Z + (HOVER - LANE_Z) * smooth01(u / 0.3), op };
    if (u < 0.7) {
      const s = smooth01((u - 0.3) / 0.4);
      return { x: v.from + (column - v.from) * s, y: 0, z: HOVER, op };
    }
    return { x: column, y: 0, z: HOVER + (SEAT_Z - HOVER) * smooth01((u - 0.7) / 0.3), op };
  }
  if (puck.state === "seated") return { x: column, y: 0, z: SEAT_Z, op: 1 };
  const u = puck.t / EXIT;
  const op = u < 0.85 ? 1 : 1 - smooth01((u - 0.85) / 0.15);
  if (u < 0.3) return { x: column, y: 0, z: SEAT_Z + (HOVER - SEAT_Z) * smooth01(u / 0.3), op };
  if (u < 0.8) return { x: column + (TRAY_X - column) * smooth01((u - 0.3) / 0.5), y: 0, z: HOVER, op };
  return { x: TRAY_X, y: 0, z: HOVER + (TRAY_Z - HOVER) * smooth01((u - 0.8) / 0.2), op };
}

export function plugLift(slot) {
  if (slot.state === "busy") return 1;
  if (slot.state === "taking") return smooth01((slot.puck.t / FLY - 0.7) / 0.3);
  if (slot.state === "leaving") return 1 - smooth01(slot.t / RELEASE);
  return 0;
}

/** Which column group a point at x belongs to in painter's order (-1: before the first). */
export const columnOf = (x) => (x < X0 - 1e-6 ? -1 : Math.min(POOL - 1, Math.floor((x - X0) / PITCH + 1e-6)));

/** A pool that has already been running for WARM seconds. */
export function warm(seed = 11) {
  const sim = makeSim(seed);
  const view = makeView();
  const dt = 1 / 60;
  for (let t = 0; t < WARM; t += dt) {
    step(sim, dt, tourRate(sim.t));
    advanceView(sim, view, dt);
  }
  return { sim, view };
}

/* ---------- 3. geometry and static scene ---------- */
export const WIDTH = 640;
export const HEIGHT = 430;
export const PLATE = { x: -262, y: -46, w: 418, d: 86, r: 8 };
const PLATE_H = 12;
const FOOT_H = 5;
const PUCK_ID = "cp-puck";

export function projection() {
  return k.fitProjection(
    [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [QX - QSTEP * (QVIS - 1), 0, 10], [colX(5), 0, HOVER + PUCK_H + 4], [TRAY_X, 0, 10]],
    WIDTH,
    HEIGHT,
    { pad: 14, azimuth: 30 },
  );
}

const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (points, style) => k.dotsSvg(points, style);

export function sceneOf(P) {
  const at = (point) => k.iso(point, P);
  const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
  const base = [];

  // heavy base on four feet, groove and corner screws
  base.push(`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`);
  for (const [x, y] of byDepth(k.corners(PLATE, 22))) {
    base.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    base.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  base.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid" }));
  base.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 10);
  base.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  base.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));

  // label plate with one engraved word and three rule lines
  const plaque = { x: -62, y: 22, w: 78, d: 14, r: 2 };
  base.push(S(k.slabOf(plaque, 0, 0.8, P, 3, 0.3), { tone: "lo", crease: "none" }));
  base.push(k.faceTextSvg(k.topMatrix([plaque.x + plaque.w / 2, plaque.y + 5.4], 0.8, P, "x"), "POOL · 10", { size: 3.2, tone: "mid", anchor: "middle" }));
  base.push(L([0, 1].map((i) => k.lineOnTop([plaque.x + 8, plaque.y + 8.8 + i * 2], [plaque.x + plaque.w - 8, plaque.y + 8.8 + i * 2], 0.8, P)).join(""), { tone: "faint", free: true }));
  base.push(D([at([plaque.x + 3, plaque.y + 3, 0.8]), at([plaque.x + plaque.w - 3, plaque.y + 3, 0.8]), at([plaque.x + 3, plaque.y + plaque.d - 3, 0.8]), at([plaque.x + plaque.w - 3, plaque.y + plaque.d - 3, 0.8])], { size: 0.4 }));

  // the queue lane, in line with the row: floor, two rails, a head stop, a ruler strip with a tick per waiting place
  const LANE_X = QX - QSTEP * (QVIS - 1) - 10; // tail end
  const LANE_W = -122 - LANE_X;
  base.push(S(k.slabOf({ x: LANE_X, y: -13, w: LANE_W, d: 26, r: 1 }, 0, LANE_Z, P, 3), { tone: "lo", crease: "none" }));
  for (const y of [-16, 13]) {
    base.push(S(k.slabOf({ x: LANE_X, y, w: LANE_W, d: 3, r: 1 }, 0, 4, P, 2, 0.4), { tone: "mid" }));
    base.push(D([LANE_X + 8, LANE_X + LANE_W / 2, LANE_X + LANE_W - 6].map((x) => at([x, y + 1.5, 4])), { size: 0.4 }));
  }
  base.push(S(k.slabOf({ x: -126, y: -13, w: 4, d: 26, r: 1 }, 0, 5, P, 2, 0.4), { tone: "mid" }));
  const strip = { x: LANE_X, y: 18, w: LANE_W, d: 6, r: 1 };
  base.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const ticks = k.topTicks(QX - QSTEP * (QVIS - 1), QX + 0.5, QSTEP, 3, strip.y + 0.8, 0.6, [2, 3.6], P, "x");
  base.push(L(ticks.minor, { tone: "lo" }), L(ticks.major, { tone: "mid" }));
  base.push(D([at([strip.x + 2, strip.y + 3, 0.6]), at([strip.x + strip.w - 2, strip.y + 3, 0.6])], { size: 0.4 }));

  // lamp bar behind the row: one lamp per connection, wired to its socket
  const bar = { x: colX(0) - 10, y: -36, w: PITCH * (POOL - 1) + 20, d: 9, r: 2 };
  base.push(S(k.slabOf(bar, 0, 4, P, 3, 0.5), { tone: "mid" }));
  base.push(L(k.planOutline(k.insetPlan(bar, 1.6), 4, P, 3), { tone: "faint" }));
  for (let index = 0; index < POOL; index++) {
    const x = colX(index);
    base.push(L(k.ring(x, -31.5, 3.4, 4, P, 18), { tone: "lo" }));
    base.push(L(k.lineOnTop([x, -15], [x, -27], 0, P), { tone: "lo" }));
    base.push(D([at([x, -15, 0]), at([x, -27, 0])], { size: 0.5, tone: "mid" }));
  }

  // exit tray
  const tray = { x: TRAY_X - 13, y: -15, w: 26, d: 30, r: 3 };
  base.push(S(k.slabOf(tray, 0, TRAY_Z, P, 4, 0.5), { tone: "mid" }));
  base.push(L(k.planOutline(k.insetPlan(tray, 3), TRAY_Z, P, 4), { tone: "faint" }));
  base.push(D([at([tray.x + 3, tray.y + 3, TRAY_Z]), at([tray.x + tray.w - 3, tray.y + tray.d - 3, TRAY_Z])], { size: 0.4 }));

  // one socket per connection: housing, bore, terminal block, screws
  const sockets = [];
  for (let index = 0; index < POOL; index++) {
    const x = colX(index);
    const out = [];
    out.push(S(k.slabOf({ x: x - 5, y: -14, w: 10, d: 5, r: 1 }, 0, 4, P, 2, 0.3), { tone: "lo" }));
    out.push(S(k.slabOf({ x: x - 10, y: -10, w: 20, d: 20, r: 3 }, 0, SOCKET_TOP, P, 4, 0.6), { tone: "mid" }));
    out.push(L(k.ring(x, 0, 7.6, SOCKET_TOP, P, 28), { tone: "lo" }));
    out.push(L(k.ring(x, 0, 6.2, SOCKET_TOP, P, 24), { tone: "faint" }));
    out.push(D([[-7.2, -7.2], [7.2, -7.2], [-7.2, 7.2], [7.2, 7.2]].map(([dx, dy]) => at([x + dx, dy, SOCKET_TOP])), { size: 0.38 }));
    sockets.push(out.join(""));
  }

  const puck = [
    S(k.cylinder(0, 0, PUCK_R, 0, PUCK_H, P, 28, 0.6), { tone: "hi", crease: "lo" }),
    L(k.ring(0, 0, PUCK_R - 2.6, PUCK_H, P, 28), { tone: "lo" }),
    L(k.sideArc(0, 0, PUCK_R, PUCK_H - 2.2, P, 24), { tone: "faint" }),
    S(k.slabOf({ x: -2.8, y: -1.8, w: 5.6, d: 3.6, r: 0.8 }, PUCK_H, 1.2, P, 2), { tone: "mid", crease: "none" }),
    D([at([0, 0, PUCK_H + 1.2])], { size: 0.4, tone: "hi" }),
  ].join("");

  return { base: base.join(""), sockets, defs: `<defs><g id="${PUCK_ID}">${puck}</g></defs>` };
}

const lampSvg = (index, on, P) =>
  S(k.cylinder(colX(index), -31.5, 2.3, 4, 1.4, P, 14), { tone: on ? "hi" : "lo", lit: on, crease: "none" });

function plugSvg(index, lift, P) {
  const x = colX(index);
  const height = 4 + LIFT * lift;
  const top = SOCKET_TOP + height;
  const on = lift > 0.5;
  const out = [S(k.cylinder(x, 0, 5.6, SOCKET_TOP, height, P, 22, 0.4), { tone: on ? "hi" : "mid", lit: on, crease: "lo" })];
  if (height > 6) out.push(L(k.knurl(x, 0, 5.6, SOCKET_TOP, top, 14, P, 0.3), { tone: "lo" }));
  out.push(L(k.ring(x, 0, 3.4, top, P, 16), { tone: "lo" }));
  out.push(D([at3(x, top, P)], { size: 0.45, tone: on ? "lit" : "mid" }));
  return out.join("");
}
const at3 = (x, z, P) => k.iso([x, 0, z], P);

/** Everything that changes, as strings, for one instant of the pool. */
export function frame(sim, view, P) {
  const cols = Array.from({ length: POOL }, () => []);
  const pre = [];
  const waiting = [];
  const poses = [];
  for (const puck of sim.pucks) {
    const v = view.get(puck.id);
    if (!v) continue;
    poses.push({ puck, pose: poseOf(puck, v) });
  }
  poses.sort((a, b) => (a.puck.state === "seated" ? 0 : 1) - (b.puck.state === "seated" ? 0 : 1) || a.pose.x - b.pose.x);
  const pieces = (entry) => `<use href="#${PUCK_ID}" transform="${k.translateAlong(P, [entry.pose.x, entry.pose.y, entry.pose.z])}"${entry.pose.op < 0.995 ? ` opacity="${entry.pose.op.toFixed(2)}"` : ""}/>`;
  for (const entry of poses) {
    if (entry.pose.op < 0.01) continue;
    if (entry.puck.state === "queued") continue;
    const column = columnOf(entry.pose.x);
    (column < 0 ? pre : cols[column]).push(pieces(entry));
  }
  poses
    .filter((entry) => entry.puck.state === "queued" && entry.pose.op >= 0.01)
    .sort((a, b) => a.pose.x - b.pose.x)
    .forEach((entry) => waiting.push(pieces(entry)));
  return {
    lamps: sim.slots.map((slot, index) => lampSvg(index, slot.state !== "idle", P)).join(""),
    queue: waiting.join(""),
    pre: pre.join(""),
    plugs: sim.slots.map((slot, index) => plugSvg(index, Math.round(plugLift(slot) * 200) / 200, P)),
    pucks: cols.map((list) => list.join("")),
    readout: readoutOf(sim),
  };
}

export function bodyOf(P, f) {
  const scene = sceneOf(P);
  return [
    scene.defs,
    scene.base,
    `<g data-lamps>${f.lamps}</g>`,
    `<g data-queue>${f.queue}</g>`,
    `<g data-pre>${f.pre}</g>`,
    ...scene.sockets.map((socket, index) => `<g data-col="${index}">${socket}<g data-plug>${f.plugs[index]}</g><g data-pucks>${f.pucks[index]}</g></g>`),
  ];
}

const LABEL =
  "A patch bay that stands for a database connection pool. Ten sockets in a row are the pool, and a plug standing out of a socket is a connection lent to a request. Requests are pucks: they wait in a lane at the left, the first in line takes the first free connection, holds it, hands it back and leaves. When all ten are lent out, new requests wait in the lane.";

export function figureOf(P = projection()) {
  const { sim, view } = warm();
  const f = frame(sim, view, P);
  const svg = k.figureSvg({ width: WIDTH, height: HEIGHT, label: LABEL, body: bodyOf(P, f) });
  return { svg, readout: f.readout, P };
}

/** The whole card as an HTML string (server side, or the static preview). */
export function poolCard(P = projection()) {
  const { svg, readout } = figureOf(P);
  return k.plateHtml({
    fig: "Fig 1",
    title: "Connection pool",
    hint: "Move ← → to change the request rate",
    readout,
    keys: [
      { mark: "lit", label: "A connection lent to a request" },
      { mark: "raised", label: "A request: it waits in the lane until a connection is free" },
    ],
    caption: `A pool of ${POOL} database connections. A request borrows one, holds it for 2.4 to 5.6 s (4 s on average) and gives it back. Ten at once is the most the pool can lend: from the eleventh on, requests wait in the lane, first come first served, and take a connection the moment one comes back.`,
    body: `<div class="iso-stage" tabindex="0" role="slider" aria-label="Connection pool: arrow keys change how many requests arrive per second" aria-valuemin="${RATE[0]}" aria-valuemax="${RATE[1]}" aria-valuenow="${RATE[0]}">${svg}</div>`,
  });
}

/* ---------- 4. live ---------- */
/**
 * Make the card in `stage` (the .iso-stage element) move. Returns a function that stops it.
 */
export function mountPool(stage, options = {}) {
  const P = options.P || projection();
  const svg = stage.querySelector("svg");
  const q = (selector) => svg.querySelector(selector);
  const nodes = {
    lamps: q("[data-lamps]"),
    queue: q("[data-queue]"),
    pre: q("[data-pre]"),
    plugs: [...svg.querySelectorAll("[data-col] > [data-plug]")],
    pucks: [...svg.querySelectorAll("[data-col] > [data-pucks]")],
  };
  const readout = (stage.closest(".iso-plate") || document).querySelector("[data-readout]");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const state = warm();
  const shown = { lamps: nodes.lamps.innerHTML, queue: nodes.queue.innerHTML, pre: nodes.pre.innerHTML, plugs: nodes.plugs.map((n) => n.innerHTML), pucks: nodes.pucks.map((n) => n.innerHTML), readout: "" };
  let manual = null;
  let frameId = 0;
  let last = 0;
  let visible = false;
  let idle = 0;
  let stopped = false;

  const put = (node, key, html, index) => {
    const list = index === undefined ? shown : shown[key];
    const at = index === undefined ? key : index;
    if (list[at] === html) return;
    list[at] = html;
    node.innerHTML = html;
  };

  function paint() {
    const f = frame(state.sim, state.view, P);
    put(nodes.lamps, "lamps", f.lamps);
    put(nodes.queue, "queue", f.queue);
    put(nodes.pre, "pre", f.pre);
    f.plugs.forEach((html, index) => put(nodes.plugs[index], "plugs", html, index));
    f.pucks.forEach((html, index) => put(nodes.pucks[index], "pucks", html, index));
    if (shown.readout !== f.readout) {
      shown.readout = f.readout;
      if (readout) readout.textContent = f.readout;
      stage.setAttribute("aria-valuetext", `${f.readout}, ${currentRate().toFixed(1)} requests per second`);
      stage.setAttribute("aria-valuenow", currentRate().toFixed(1));
    }
  }

  const currentRate = () => (manual === null ? tourRate(state.sim.t) : manual);

  function tick(now) {
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
    last = now;
    step(state.sim, dt, currentRate());
    advanceView(state.sim, state.view, dt);
    paint();
    frameId = visible && !stopped ? requestAnimationFrame(tick) : 0;
  }
  const run = () => {
    if (frameId || !visible || stopped || still.matches) return;
    last = 0;
    frameId = requestAnimationFrame(tick);
  };
  const steer = (rate) => {
    manual = Math.min(RATE[1], Math.max(RATE[0], rate));
    clearTimeout(idle);
    idle = setTimeout(() => {
      manual = null;
    }, 3600);
    run();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (visible) run();
    },
    { rootMargin: "120px 0px" },
  );
  observer.observe(stage);

  const onMove = (event) => {
    const box = svg.getBoundingClientRect();
    const share = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    steer(RATE[0] + share * (RATE[1] - RATE[0]));
  };
  const onKey = (event) => {
    const now = currentRate();
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") next = now + 0.5;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = now - 0.5;
    if (event.key === "Home") next = RATE[0];
    if (event.key === "End") next = RATE[1];
    if (next === null) return;
    event.preventDefault();
    steer(next);
  };
  stage.addEventListener("pointermove", onMove);
  stage.addEventListener("keydown", onKey);
  paint();

  return () => {
    stopped = true;
    cancelAnimationFrame(frameId);
    clearTimeout(idle);
    observer.disconnect();
    stage.removeEventListener("pointermove", onMove);
    stage.removeEventListener("keydown", onKey);
  };
}
