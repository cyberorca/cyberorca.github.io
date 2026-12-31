/* New Year 2027 fireworks. One canvas, decoration only. Shown only from 2027-01-01 00:00 to 2027-01-02 00:00 WIB (+07:00).
   No network, no storage, no eval, no libraries. Outside the window this file does nothing. */
(function () {
  'use strict';
  var START = Date.UTC(2026, 11, 31, 17, 0, 0); // 2027-01-01 00:00 +07:00 (inclusive)
  var END = Date.UTC(2027, 0, 1, 17, 0, 0);     // 2027-01-02 00:00 +07:00 (exclusive)
  var MAX = 200, MAX_LOW = 90;

  function inWindow() { var n = Date.now(); return n >= START && n < END; }
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (mq && mq.matches) return;                // reduced motion: draw nothing
  if (!inWindow()) return;                     // outside the window: no canvas, no timers

  var cv = null, cx = null, w = 0, h = 0, dpr = 1, parts = [], raf = 0, timer = 0, last = 0;
  var slow = 0, low = false, dead = false;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function now() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }

  function size() {
    w = document.documentElement.clientWidth || window.innerWidth;
    h = document.documentElement.clientHeight || window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burst() {
    var n = (w < 600 ? 22 : 36) * (low ? 0.5 : 1), hue = rnd(0, 360), x = rnd(w * 0.05, w * 0.95), y = Math.random() < 0.5 ? rnd(h * 0.04, h * 0.2) : rnd(h * 0.8, h * 0.96), i, a, s;   // random spot at the top or the bottom
    n = Math.round(n);
    for (i = 0; i < n && parts.length < (low ? MAX_LOW : MAX); i++) {
      a = rnd(0, 6.2832); s = rnd(70, 230);
      parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: rnd(1.1, 1.9), hue: hue + rnd(-12, 12) });
    }
  }

  function frame(ts) {
    raf = 0;
    if (dead) return;
    if (!inWindow()) { stop(); return; }
    if (ts - last < 30) { raf = requestAnimationFrame(frame); return; }   // about 30 frames a second is plenty
    var dt = Math.min((ts - last) / 1000, 0.05), t0 = now(), i, p, al, drag;
    last = ts;
    cx.clearRect(0, 0, w, h);
    cx.lineWidth = 2.5; cx.lineCap = 'round';
    drag = Math.pow(0.985, dt * 60);
    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i];
      p.life -= dt;
      if (p.life <= 0) { parts[i] = parts[parts.length - 1]; parts.pop(); continue; }
      p.vx *= drag; p.vy = p.vy * drag + 90 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      al = Math.min(1, p.life / 0.5);
      cx.strokeStyle = 'hsla(' + Math.round(p.hue) + ',90%,55%,' + al.toFixed(2) + ')';
      cx.beginPath(); cx.moveTo(p.x - p.vx * 0.055, p.y - p.vy * 0.055); cx.lineTo(p.x, p.y); cx.stroke();
    }
    if (now() - t0 > 10) { if (++slow > 10) low = true; } else if (slow > 0) slow--;   // slow device: fewer particles
    if (parts.length) raf = requestAnimationFrame(frame); else cx.clearRect(0, 0, w, h);
  }

  function schedule(ms) {
    if (dead || timer) return;
    timer = setTimeout(function () {
      timer = 0;
      if (dead) return;
      if (!inWindow()) { stop(); return; }
      if (!document.hidden) { burst(); if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
      schedule(rnd(2500, 5000) * (low ? 1.5 : 1));
    }, ms);
  }

  function pause() { if (raf) { cancelAnimationFrame(raf); raf = 0; } if (timer) { clearTimeout(timer); timer = 0; } }
  function onVis() {
    if (dead) return;
    if (document.hidden) { pause(); return; }
    if (!inWindow()) { stop(); return; }
    schedule(500);
    if (parts.length && !raf) { last = 0; raf = requestAnimationFrame(frame); }
  }
  var resizeT = 0;
  function onResize() { if (resizeT || dead) return; resizeT = setTimeout(function () { resizeT = 0; if (!dead) size(); }, 150); }
  function onMotion(e) { if (e.matches) stop(); }

  function stop() {
    if (dead) return;
    dead = true; pause();
    if (resizeT) { clearTimeout(resizeT); resizeT = 0; }
    document.removeEventListener('visibilitychange', onVis);
    window.removeEventListener('resize', onResize);
    if (mq && mq.removeEventListener) mq.removeEventListener('change', onMotion);
    parts = [];
    if (cv && cv.parentNode) cv.parentNode.removeChild(cv);
    cv = null; cx = null;
  }

  function start() {
    if (dead || cv || !inWindow()) return;
    cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.setAttribute('data-newyear', '1');
    var s = cv.style;
    s.position = 'fixed'; s.left = '0'; s.top = '0'; s.width = '100%'; s.height = '100%';
    s.pointerEvents = 'none'; s.zIndex = '1'; s.background = 'transparent';
    cx = cv.getContext('2d');
    if (!cx) { cv = null; return; }
    size();
    document.body.appendChild(cv);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onResize);
    if (mq && mq.addEventListener) mq.addEventListener('change', onMotion);
    if (!document.hidden) schedule(600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
