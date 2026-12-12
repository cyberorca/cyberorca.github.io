import * as M from "./pool.mjs";
const sim = M.makeSim(), view = M.makeView(); const dt = 1/60;
let maxQ = 0, full = 0, bad = 0, over = 0, busyMax = 0;
for (let t = 0; t < 120; t += dt) {
  M.step(sim, dt, M.tourRate(sim.t)); M.advanceView(sim, view, dt);
  const busy = M.busyOf(sim);
  busyMax = Math.max(busyMax, busy);
  if (sim.queue.length && busy < M.POOL) bad++;          // waiting only when pool is full
  if (sim.slots.some((s) => s.state !== "idle" && !s.puck)) bad++;
  const holders = new Set(sim.slots.filter((s) => s.puck).map((s) => s.puck.id));
  if (holders.size !== sim.slots.filter((s) => s.puck).length) bad++;  // one puck per connection
  if (busy > M.POOL) over++;
  maxQ = Math.max(maxQ, sim.queue.length);
  if (busy === M.POOL) full++;
  for (const p of sim.pucks) { const v = view.get(p.id); if (!v) { bad++; continue; } const o = M.poseOf(p, v); if (![o.x, o.y, o.z, o.op].every(Number.isFinite)) bad++; if (p.state==="seated" && Math.abs(o.z-(M.SOCKET_TOP+4+M.LIFT*M.plugLift(sim.slots[p.slot])))>1e-6) bad++; }
}
console.log({ maxQ, busyMax, fullShare: +(full / (120 / dt)).toFixed(2), bad, over });
const w = M.warm(); console.log("warm:", M.readoutOf(w.sim));
