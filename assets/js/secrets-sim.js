/* D3 mini-simulation prototype. Practice only: every value here is fake.
   No network, no storage, no HTML strings. Text is always set with textContent. */
(function () {
  'use strict';

  /* ---------- UI strings: one object per language (id = placeholder, falls back to en per key) ---------- */
  var STR = {
    en: {
      title: 'Practice: find and fix a leaked key',
      warn: 'Practice only. All data here is fake. Never paste a real secret anywhere.',
      room_find: 'Find', room_resp: 'Respond', room_prev: 'Prevent',
      restart: 'Start again', start: 'Start', next: 'Continue', back: 'Back to the commit list', hint: 'Hint',
      intro_h: 'A key may have leaked',
      intro_p: 'You joined a small team. Someone says a key may have leaked into the repository demo-shop-api. Find it, then fix it in the right order. It takes about three minutes and nothing you do is stored or sent anywhere.',
      find_h: 'Find the leaked key',
      find_p: 'Open commits and look for a secret. Press a changed line to flag it as the leaked key.',
      find_pick: 'Pick a commit to see what it changed.',
      find_found: 'The fake key has been in the repository since commit {0}. Treat it as exposed.',
      repo: 'Repository demo-shop-api, branch main, 6 commits',
      commit_aria: 'Commit {0}, {1}, by {2}',
      hint_mark: '(hint)',
      line_add: 'Added line', line_del: 'Removed line',
      find_right: 'Right. The key was added in commit 5c19e77 with the note "temp key for testing". A key that reached a repository should be treated as already exposed.',
      find_deleted: 'Not quite. This line removes the key from today\'s files, and it still shows the key. But git keeps history: the commit that added the key still holds it. Look further back.',
      find_placeholder: 'Not a key. That is a placeholder, and a string that looks like a secret is not proof of one. Keep looking.',
      find_dummy: 'Not a real secret. It is an obvious dummy value for a test. Keep looking.',
      find_env: 'Not a secret. That line reads the key from the environment, which is where it belongs. Keep looking.',
      find_other: 'Nothing secret on that line. Open other commits, especially older ones.',
      find_hint: 'Hint: git keeps every older version. Which commit first added a key?',
      find_hint2: 'Look at the commit marked "(hint)" in the list.',
      resp_h: 'Respond: pick what you do next',
      resp_p: 'Choose the next step. The first slot matters most.',
      slot_empty: '(empty)', slot_aria: 'Step {0} of 4: {1}',
      act_revoke: 'Revoke or rotate the key at the provider that issued it',
      act_update: 'Update the places that use the key, so nothing breaks',
      act_check: 'Check the provider log for use you did not expect',
      act_clean: 'Clean the history (rewrite it and force-push)',
      act_delete_repo: 'Delete the repository and create it again',
      act_delete_line: 'Push one more commit that deletes the key line',
      act_tell: 'Tell whoever is responsible for the system',
      act_done: 'done',
      resp_ok_revoke: 'Right. Replace the key first: revoke or rotate it at the provider that issued it, and put the new one where the code can read it without storing it in the code. Expect a short break in whatever uses the old key; that is the price of cutting off a leaked key. Do not paste the old or new key into a chat or a ticket.',
      resp_ok_update: 'Right. Update every place that uses the key, so nothing breaks.',
      resp_ok_check: 'Right. Check for use you did not expect, and note what the key could reach.',
      resp_ok_clean: 'Right, last. Clean the history only if the repository owners decide to: rewriting history can be destructive and disruptive (it usually means a force-push). Cleaning the history does not reach copies that others already made, such as clones and forks, and GitHub says commits can also stay reachable by their hashes in cached views and through pull requests, so keep treating the old key as exposed. Revoking it is what fixes the problem.',
      resp_update_early: 'Not yet. The old key still works for anyone who has it. Cut it off first.',
      resp_check_early: 'Useful, but not first. Stop the old key from working, then look at how it was used.',
      resp_clean_early: 'Too early. Cleaning history does not stop an exposed key from being used. Revoke or rotate it first.',
      resp_delete_repo: 'Not quite. Deleting and recreating the repository does not stop the key being used. Revoke or rotate it at the provider.',
      resp_delete_line: 'Not quite. A new commit that removes the line does not stop the key being used, because the old commit still holds it. Revoke or rotate it.',
      resp_tell: 'Good, and do it alongside the steps. If the key protected something that matters, tell whoever is responsible for that system straight away rather than fixing it quietly.',
      resp_log_intro: 'Look at the provider log and press the row that shows use you did not expect.',
      resp_log_right: 'Right. Many calls from a source that is not your server. Note what the key could reach; it tells you what else to change.',
      resp_log_normal: 'Not that one. That row is your own server. Look for a source you do not recognise.',
      log_h: 'Provider log (fake)',
      log_p: 'Key {0}. Your server: {1}.',
      log_row: '{0} from {1}, {2} calls', log_back: 'Back to the steps',
      log_cols: 'Date, source, calls',
      resp_full: 'All four steps done.',
      prev_h: 'Prevent: one small first habit',
      prev_p: 'Choose one small first habit for the team.',
      habit_hooks: 'A pre-commit check on each person\'s machine (for example the detect-aws-credentials and detect-private-key hooks)',
      habit_pipeline: 'A check in the shared build pipeline',
      habit_nothing: 'Nothing new. Everyone will be careful',
      prev_hooks: 'A fine start. These checks run on each person\'s machine just before a commit and stop it if they fail. They are not a full scanner, and they can be skipped.',
      prev_pipeline: 'Also useful. A check in the shared build pipeline does not depend on each person\'s machine, but it often runs after the push. In that case it can tell you about a slip; it cannot take the push back, so a key it finds still counts as exposed, so revoke it. Some hosts can also block a push that contains a recognised secret before it reaches the repository; GitHub calls this push protection, it is often off until someone switches it on, it covers only the secret types it recognises, and it can be bypassed, so it is another layer, not a guarantee.',
      prev_nothing: 'Not enough. Even careful people slip, for example a test key pasted "just for now" or a missing ignore-list entry. A check can catch some of those slips, though not all of them.',
      cards_h: 'True or false?',
      card_1: 'These two hooks are a full secret scanner.',
      card_2: 'A pre-commit hook runs only on the machine where it is installed, and it can be skipped.',
      card_3: 'detect-aws-credentials finds any AWS-looking key a colleague committed.',
      ans_true: 'True', ans_false: 'False',
      card_ok: 'answered',
      card_1_fb: 'Right, false. They are two small checks, not a full scanner. A dedicated scanner covers more.',
      card_2_fb: 'Right, true. A hook runs only where it is installed, and the framework\'s own documentation describes ways to skip it.',
      card_3_fb: 'Right, false. It looks for the AWS secrets you set up with the AWS command-line tool on your own machine. It will not notice a colleague\'s key or another provider\'s.',
      card_wrong: 'Not quite. Think again.',
      habits_h: 'Other habits that cost almost nothing',
      habits: ['Keep secrets in environment variables or a secrets manager, not in committed files.',
               'Put local config files in the ignore list before you create them.',
               'Give each key the least access it needs, so a leak reaches less.',
               'Set short lifetimes or reminders to rotate long-lived keys.',
               'Use the current release of the hooks, not an old copy from an example.'],
      done_h: 'Summary',
      done_order: 'The order to remember',
      done_yours: 'Your order',
      done_tell_yes: 'You also told the system owner.',
      done_tell_no: 'You did not tell the system owner. Do that too, straight away.',
      done_tries: 'Wrong tries: {0}',
      done_take: ['Replace the key first, clean the history second.',
                  'A key deleted from today\'s files can still be in an older commit.',
                  'A pre-commit check is a start, not a full scanner, and it can be skipped.',
                  'Tell whoever is responsible for the system.'],
      done_note: 'This is general background, not professional security advice.',
      back_article: 'Back to the article section',
      commits: {
        c6: 'Remove API key from config', c5: 'Add order export', c4: 'Fix typo in checkout',
        c3: 'Add payment provider settings', c2: 'Add tests', c1: 'Initial commit'
      }
    },
    id: {}
  };

  /* ---------- Fake repository. Secret-looking values: FAKE_..._NOT_REAL only ---------- */
  var KEYSTR = 'FAKE_pay_key_7f3a_NOT_REAL';
  var DATA = {
    foundId: '5c19e77',
    ownSource: '203.0.113.10',
    keyTail: '...7f3a_NOT_REAL',
    // line = [type, text, flagKey]; type: h hunk, c context, a added, d removed
    commits: [
      { n: 'c6', id: 'e41b9c0', who: 'sam', files: [{ f: 'config.js', l: [
        ['h', '@@ -2,6 +2,5 @@'], ['c', 'module.exports = {'], ['c', '  PORT: 3000,'],
        ['c', '  PAY_API_URL: "https://pay.example.test/v1",'],
        ['d', '  PAY_API_KEY: "' + KEYSTR + '", // temp key for testing', 'del'],
        ['a', '  PAY_API_KEY: process.env.PAY_API_KEY,', 'env'], ['c', '};']] }] },
      { n: 'c5', id: '7d02a3f', who: 'lee', files: [
        { f: 'export.js', l: [['h', '@@ -0,0 +1,4 @@'],
          ['a', 'function exportOrders(orders) {', 'x'], ['a', '  return orders.map(o => o.id + "," + o.total).join("\\n");', 'x'], ['a', '}', 'x']] },
        { f: 'README.md', l: [['h', '@@ -3,0 +4,1 @@'],
          ['a', 'Set <your-api-key-here> in your environment before you run the app.', 'ph']] }] },
      { n: 'c4', id: 'a83e5d1', who: 'sam', files: [{ f: 'checkout.js', l: [
        ['h', '@@ -11,1 +11,1 @@'],
        ['d', '  console.log("Chekout done");', 'x'], ['a', '  console.log("Checkout done");', 'x']] }] },
      { n: 'c3', id: '5c19e77', who: 'lee', files: [{ f: 'config.js', l: [
        ['h', '@@ -2,3 +2,5 @@'], ['c', 'module.exports = {'], ['c', '  PORT: 3000,'],
        ['a', '  PAY_API_URL: "https://pay.example.test/v1",', 'x'],
        ['a', '  PAY_API_KEY: "' + KEYSTR + '", // temp key for testing', 'key'], ['c', '};']] }] },
      { n: 'c2', id: '1b6e2c4', who: 'sam', files: [{ f: 'test/cart.test.js', l: [
        ['h', '@@ -0,0 +1,3 @@'],
        ['a', 'const token = "FAKE_example_token_NOT_REAL";', 'dummy'],
        ['a', 'test("cart total", () => { expect(total([2, 3])).toBe(5); });', 'x'], ['a', '', 'x']] }] },
      { n: 'c1', id: '0f9d8a2', who: 'sam', files: [
        { f: '.gitignore', l: [['h', '@@ -0,0 +1,1 @@'], ['a', 'node_modules/', 'x']] },
        { f: 'app.js', l: [['h', '@@ -0,0 +1,2 @@'], ['a', 'const config = require("./config");', 'x'], ['a', 'console.log("port", config.PORT);', 'x']] }] }
    ],
    log: [ // [date, source, calls, own?]
      ['03-02', '203.0.113.10', 14, true], ['03-04', '203.0.113.10', 21, true], ['03-05', '198.51.100.77', 160, false]
    ],
    order: ['revoke', 'update', 'check', 'clean'],
    pool: ['clean', 'delete_repo', 'update', 'tell', 'delete_line', 'revoke', 'check'],
    flagFb: { key: 'find_right', del: 'find_deleted', ph: 'find_placeholder', dummy: 'find_dummy', env: 'find_env' },
    cards: [false, true, false] // correct answers to card_1..card_3
  };

  /* ---------- Pure checks (no DOM; testable in Node) ---------- */
  function checkFlag(k) {
    return { ok: k === 'key', fb: DATA.flagFb[k] || 'find_other' };
  }
  // slots = steps already accepted, in order; id = the action the reader picks
  function checkStep(slots, id) {
    var n = slots.length, has = slots.indexOf(id) !== -1;
    if (id === 'revoke') return n === 0 && !has ? { ok: true, fb: 'resp_ok_revoke' } : { ok: false, fb: 'resp_ok_revoke' };
    if (id === 'update' || id === 'check') {
      if (has) return { ok: false, fb: 'resp_ok_' + id };
      if (n >= 1 && n <= 2) return { ok: true, fb: 'resp_ok_' + id };
      return { ok: false, fb: 'resp_' + id + '_early' };
    }
    if (id === 'clean') return n === 3 ? { ok: true, fb: 'resp_ok_clean' } : { ok: false, fb: 'resp_clean_early' };
    if (id === 'delete_repo' || id === 'delete_line') return { ok: false, fb: 'resp_' + id };
    return { ok: false, fb: 'find_other' };
  }
  function checkCard(i, answer) { return DATA.cards[i] === answer; }

  /* ---------- Language ---------- */
  var L = 'en';
  function t(key, a, b, c) {
    var s = (Object.hasOwn(STR, L) && Object.hasOwn(STR[L], key)) ? STR[L][key] : STR.en[key];
    if (typeof s !== 'string') return '';
    var vals = [a, b, c]; // one pass, function replacer: "$" in values is literal and a value is never re-scanned
    return s.replace(/\{([012])\}/g, function (m, i) { return vals[i] === undefined ? '' : String(vals[i]); });
  }
  function tc(n) { // commit message by id, fall back to en
    var o = Object.hasOwn(STR, L) && STR[L].commits && Object.hasOwn(STR[L].commits, n) ? STR[L].commits : STR.en.commits;
    return o[n];
  }

  /* ---------- Safe element builder: tag and attribute allowlists, text via textContent only ---------- */
  var TAGS = { div: 1, span: 1, p: 1, h3: 1, ul: 1, ol: 1, li: 1, button: 1, strong: 1 };
  var ATTR_OK = /^(class|id|type|tabindex|role|lang|disabled|data-[a-z-]+|aria-[a-z-]+)$/;
  function el(tag, text, attrs, kids) {
    if (!TAGS[tag]) throw new Error('tag not allowed');
    var n = document.createElement(tag), keys, i;
    if (attrs) {
      keys = Object.keys(attrs);
      for (i = 0; i < keys.length; i++) {
        if (!ATTR_OK.test(keys[i])) throw new Error('attribute not allowed');
        n.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    if (text !== null && text !== undefined) n.textContent = text;
    if (kids) for (i = 0; i < kids.length; i++) n.appendChild(kids[i]);
    return n;
  }
  function btn(label, fn, attrs) {
    var a = { type: 'button' }, k;
    if (attrs) for (k in attrs) if (Object.hasOwn(attrs, k)) a[k] = attrs[k];
    var b = el('button', label, a);
    if (fn) b.addEventListener('click', fn);
    return b;
  }

  /* ---------- State and rendering ---------- */
  var root, progEl, bodyEl, fbEl, S, started = false;

  function reset() {
    S = { room: 'intro', commit: null, found: false, hints: 0, tries: 0, slots: [], tell: false,
          logMode: false, habit: null, cards: [null, null, null], focus: null };
  }
  function say(key, kind, a, b) {
    fbEl.replaceChildren(el('p', t(key, a, b), { 'class': 'sim-fbp' + (kind ? ' sim-' + kind : '') }));
  }
  function wrong(key, a, b) { S.tries++; say(key, 'no', a, b); }
  function go(room) { S.room = room; S.logMode = false; S.focus = null; render(); }

  function renderProg() {
    var rooms = ['find', 'resp', 'prev'], cur = S.room === 'intro' ? -1 : S.room === 'done' ? 3 : rooms.indexOf(S.room);
    root.setAttribute('data-room', S.room);
    if (S.room === 'intro') { progEl.replaceChildren(); return; }   // steps and restart appear after Start
    var ol = el('ol', null, { 'class': 'sim-prog' }), i;
    for (i = 0; i < 3; i++) {
      var li = el('li', null, { 'class': i === cur ? 'sim-cur' : (i < cur ? 'sim-pass' : '') });
      li.appendChild(el('span', String(i + 1), { 'class': 'sim-n' }));
      li.appendChild(el('span', t('room_' + rooms[i])));
      if (i === cur) li.setAttribute('aria-current', 'step');
      ol.appendChild(li);
    }
    progEl.replaceChildren(ol, btn(t('restart'), function () { reset(); fbEl.replaceChildren(); render(); }, { 'class': 'sim-small sim-ghost' }));
  }

  function head(key) { return el('h3', t(key), { tabindex: '-1', 'data-h': '1' }); }

  function viewIntro() {
    return [head('intro_h'), el('p', t('intro_p')), btn(t('start'), function () { go('find'); }, { 'class': 'sim-main', 'data-f': 'start' })];
  }

  function viewFind() {
    var out = [head('find_h'), el('p', t('find_p'))];
    var wrap = el('div', null, { 'class': 'sim-find', 'data-view': S.commit === null ? 'log' : 'diff' });
    var log = el('div', null, { 'class': 'sim-log' }), ul = el('ul', null, { 'class': 'sim-list' });
    log.appendChild(el('p', t('repo'), { 'class': 'sim-dim' }));
    DATA.commits.forEach(function (c, i) {
      var msg = tc(c.n), hl = S.hints > 1 && c.id === DATA.foundId;
      var b = btn(c.id + '  ' + msg + (hl ? '  ' + t('hint_mark') : ''), function () {
        S.commit = i; S.focus = 'back|c' + i; render();
      }, { 'class': 'sim-commit' + (S.commit === i ? ' sim-sel' : '') + (hl ? ' sim-hl' : ''),
           'data-f': 'c' + i, 'aria-label': t('commit_aria', c.id, msg, c.who) });
      if (S.commit === i) b.setAttribute('aria-current', 'true');
      ul.appendChild(el('li', null, null, [b]));
    });
    log.appendChild(ul);
    var dw = el('div', null, { 'class': 'sim-diffwrap' });
    if (S.commit === null) dw.appendChild(el('p', t('find_pick'), { 'class': 'sim-dim' }));
    else {
      var c = DATA.commits[S.commit];
      dw.appendChild(btn(t('back'), function () { S.focus = 'c' + S.commit; S.commit = null; render(); }, { 'class': 'sim-small sim-back', 'data-f': 'back' }));
      dw.appendChild(el('p', c.id + '  ' + tc(c.n) + '  (' + c.who + ')', { 'class': 'sim-chead' }));
      c.files.forEach(function (f, fi) {
        dw.appendChild(el('div', f.f, { 'class': 'sim-fname' }));
        var d = el('div', null, { 'class': 'sim-diff' });
        f.l.forEach(function (ln, li) {
          var type = ln[0], text = ln[1], sign = type === 'a' ? '+' : type === 'd' ? '-' : type === 'h' ? '' : ' ';
          if (type === 'a' || type === 'd') {
            var row = btn(null, function () {
              var r = checkFlag(ln[2]);
              if (r.ok) { S.found = true; say(r.fb, 'ok'); } else wrong(r.fb);
              S.focus = 'l' + fi + '-' + li; render();
            }, { 'class': 'sim-line sim-' + type, 'data-f': 'l' + fi + '-' + li,
                 'aria-label': t(type === 'a' ? 'line_add' : 'line_del') + ': ' + text });
            row.appendChild(el('span', sign, { 'class': 'sim-sign', 'aria-hidden': 'true' }));
            row.appendChild(el('span', text, { 'class': 'sim-code' }));
            d.appendChild(row);
          } else d.appendChild(el('div', sign + text, { 'class': 'sim-ctx' + (type === 'h' ? ' sim-hunk' : '') }));
        });
        dw.appendChild(d);
      });
    }
    wrap.appendChild(log); wrap.appendChild(dw); out.push(wrap);
    var act = el('div', null, { 'class': 'sim-actions' });
    if (S.found) {
      act.appendChild(el('p', t('find_found', DATA.foundId), { 'class': 'sim-note' }));
      act.appendChild(btn(t('next'), function () { go('resp'); }, { 'class': 'sim-main', 'data-f': 'next' }));
    } else act.appendChild(btn(t('hint'), function () { S.hints++; say(S.hints > 1 ? 'find_hint2' : 'find_hint', 'info'); S.focus = 'hint'; render(); }, { 'data-f': 'hint' }));
    out.push(act);
    return out;
  }

  function actLabel(id) { return t('act_' + id); }

  function viewResp() {
    var out = [head('resp_h')];
    var ol = el('ol', null, { 'class': 'sim-slots' }), i;
    for (i = 0; i < 4; i++) {
      var id = S.slots[i], txt = id ? actLabel(id) : t('slot_empty');
      ol.appendChild(el('li', txt, { 'class': id ? 'sim-filled' : 'sim-empty', 'aria-label': t('slot_aria', i + 1, txt) }));
    }
    out.push(ol);
    if (S.logMode) {
      out.push(el('p', t('log_h'), { 'class': 'sim-chead' }));
      out.push(el('p', t('log_p', DATA.keyTail, DATA.ownSource), { 'class': 'sim-dim' }));
      var ul = el('ul', null, { 'class': 'sim-list' });
      DATA.log.forEach(function (r, ri) {
        var b = btn(r[0] + '   ' + r[1] + '   ' + r[2], function () {
          if (!r[3]) { S.slots.push('check'); S.logMode = false; say('resp_log_right', 'ok'); S.focus = nextAction(); } else wrong('resp_log_normal');
          render();
        }, { 'class': 'sim-commit', 'data-f': 'r' + ri, 'aria-label': t('log_row', r[0], r[1], r[2]) });
        ul.appendChild(el('li', null, null, [b]));
      });
      out.push(ul);
      out.push(btn(t('log_back'), function () { S.logMode = false; S.focus = 'a-check'; say('resp_p', 'info'); render(); }, { 'class': 'sim-small', 'data-f': 'logback' }));
      return out;
    }
    if (S.slots.length === 4) {
      out.push(el('p', t('resp_full'), { 'class': 'sim-note' }));
      out.push(btn(t('next'), function () { go('prev'); }, { 'class': 'sim-main', 'data-f': 'next' }));
      if (!S.tell) out.push(el('p', t('act_tell'), { 'class': 'sim-dim' }));
    } else out.push(el('p', t('resp_p')));
    var pool = el('ul', null, { 'class': 'sim-list' });
    DATA.pool.forEach(function (id) {
      var used = id === 'tell' ? S.tell : S.slots.indexOf(id) !== -1;
      var b = btn(actLabel(id) + (used ? '  (' + t('act_done') + ')' : ''), function () { pick(id); },
                  { 'class': 'sim-commit', 'data-f': 'a-' + id });
      if (used || S.slots.length === 4) b.setAttribute('disabled', '');
      pool.appendChild(el('li', null, null, [b]));
    });
    out.push(pool);
    return out;
  }
  function pick(id) {
    if (id === 'tell') { S.tell = true; say('resp_tell', 'ok'); S.focus = nextAction(); render(); return; }
    var r = checkStep(S.slots, id);
    if (!r.ok) { wrong(r.fb); S.focus = 'a-' + id; render(); return; }
    if (id === 'check') { S.logMode = true; say('resp_log_intro', 'info'); S.focus = 'r0'; render(); return; }
    S.slots.push(id); say(r.fb, 'ok'); S.focus = nextAction(); render();
  }

  function viewPrev() {
    var out = [head('prev_h'), el('p', t('prev_p'))];
    var ul = el('ul', null, { 'class': 'sim-list' });
    ['hooks', 'pipeline', 'nothing'].forEach(function (h) {
      ul.appendChild(el('li', null, null, [btn(t('habit_' + h), function () {
        if (h === 'nothing') wrong('prev_nothing'); else { S.habit = h; say('prev_' + h, 'ok'); }
        S.focus = 'h-' + h; render();
      }, { 'class': 'sim-commit' + (S.habit === h ? ' sim-sel' : ''), 'data-f': 'h-' + h })]));
    });
    out.push(ul);
    if (!S.habit) return out;
    out.push(el('p', t('cards_h'), { 'class': 'sim-chead' }));
    var all = true;
    [0, 1, 2].forEach(function (i) {
      var done = S.cards[i] === true; if (!done) all = false;
      var row = el('div', null, { 'class': 'sim-card' });
      row.appendChild(el('p', t('card_' + (i + 1))));
      if (done) row.appendChild(el('p', t('ans_' + (DATA.cards[i] ? 'true' : 'false')) + ' (' + t('card_ok') + ')', { 'class': 'sim-note' }));
      else [true, false].forEach(function (ans) {
        row.appendChild(btn(t(ans ? 'ans_true' : 'ans_false'), function () {
          if (checkCard(i, ans)) { S.cards[i] = true; say('card_' + (i + 1) + '_fb', 'ok'); S.focus = nextCard(); }
          else { wrong('card_wrong'); S.focus = 'q' + i + (ans ? 't' : 'f'); }
          render();
        }, { 'class': 'sim-small', 'data-f': 'q' + i + (ans ? 't' : 'f') }));
      });
      out.push(row);
    });
    if (all) {
      out.push(el('p', t('habits_h'), { 'class': 'sim-chead' }));
      var hl = el('ul', null, { 'class': 'sim-bul' });
      STR.en.habits.forEach(function (_, i) { hl.appendChild(el('li', habitText(i))); });
      out.push(hl);
      out.push(btn(t('next'), function () { go('done'); }, { 'class': 'sim-main', 'data-f': 'next' }));
    }
    return out;
  }
  function habitText(i) {
    var o = Object.hasOwn(STR, L) && Array.isArray(STR[L].habits) ? STR[L].habits : STR.en.habits;
    return o[i];
  }

  function viewDone() {
    var out = [head('done_h')];
    var cols = el('div', null, { 'class': 'sim-cols' });
    var a = el('div', null, null, [el('p', t('done_yours'), { 'class': 'sim-chead' })]);
    var ola = el('ol', null, { 'class': 'sim-bul' });
    S.slots.forEach(function (id) { ola.appendChild(el('li', actLabel(id))); });
    a.appendChild(ola);
    var b = el('div', null, null, [el('p', t('done_order'), { 'class': 'sim-chead' })]);
    var olb = el('ol', null, { 'class': 'sim-bul' });
    ['revoke', 'update', 'check', 'clean'].forEach(function (id) { olb.appendChild(el('li', actLabel(id))); });
    b.appendChild(olb);
    cols.appendChild(a); cols.appendChild(b); out.push(cols);
    out.push(el('p', t(S.tell ? 'done_tell_yes' : 'done_tell_no')));
    var ul = el('ul', null, { 'class': 'sim-bul' });
    [0, 1, 2, 3].forEach(function (i) {
      var o = Object.hasOwn(STR, L) && Array.isArray(STR[L].done_take) ? STR[L].done_take : STR.en.done_take;
      ul.appendChild(el('li', o[i]));
    });
    out.push(ul);
    out.push(el('p', t('done_tries', S.tries), { 'class': 'sim-dim' }));
    out.push(el('p', t('done_note'), { 'class': 'sim-dim' }));
    var target = root.getAttribute('data-back');
    if (target) out.push(btn(t('back_article'), function () {
      var h = document.getElementById(target);
      if (h) { h.scrollIntoView(); h.setAttribute('tabindex', '-1'); h.focus(); }
    }, { 'data-f': 'article' }));
    return out;
  }

  function usable(n) { return n.offsetParent !== null && !n.disabled; } // visible (not display:none) and enabled
  function findF(ids) { // ids: 'a|b' = alternatives, first usable wins. Compare attribute values; no selector is built from ids
    var want = ids.split('|'), all = bodyEl.querySelectorAll('[data-f]'), i, w;
    for (w = 0; w < want.length; w++)
      for (i = 0; i < all.length; i++) if (all[i].getAttribute('data-f') === want[w] && usable(all[i])) return all[i];
    return null;
  }
  function reveal(n) { // scroll only the widget body so the control is inside it
    var r = n.getBoundingClientRect(), b = bodyEl.getBoundingClientRect();
    if (r.bottom > b.bottom) bodyEl.scrollTop += r.bottom - b.bottom + 4;
    else if (r.top < b.top) bodyEl.scrollTop -= b.top - r.top + 4;
  }
  function nextCard() { // first unanswered card's buttons, else Continue (never the heading)
    var i;
    for (i = 0; i < 3; i++) if (S.cards[i] !== true) return 'q' + i + 't|q' + i + 'f';
    return 'next';
  }
  function nextAction() { // first action still available, else the Continue button
    var i, id;
    for (i = 0; i < DATA.pool.length; i++) {
      id = DATA.pool[i];
      if (id !== 'tell' && S.slots.indexOf(id) === -1 && S.slots.length < 4) return 'a-' + id;
    }
    return 'next';
  }

  function render() {
    renderProg();
    var views = { intro: viewIntro, find: viewFind, resp: viewResp, prev: viewPrev, done: viewDone };
    var kids = views[S.room]();
    bodyEl.replaceChildren.apply(bodyEl, kids);
    if (!started) { started = true; return; }       // never steal focus on page load
    var f = S.focus ? findF(S.focus) : null;
    if (!f) f = bodyEl.querySelector('[data-h]');
    if (f) { f.focus({ preventScroll: true }); reveal(f); }
    var nx = findF('next');
    if (nx && nx !== f) reveal(nx);                  // Continue must be visible without scrolling by hand
  }

  function init() {
    root = document.getElementById('d3-sim');
    if (!root) return;
    // Old browser: keep the plain-text lesson that is already in the page.
    if (!Object.hasOwn || !Element.prototype.replaceChildren || !Array.isArray || !Object.keys) return;
    try {
      var lang = (root.getAttribute('lang') || document.documentElement.lang || 'en').slice(0, 2);
      L = Object.hasOwn(STR, lang) ? lang : 'en';
      progEl = el('div', null, { 'class': 'sim-progbar' });
      bodyEl = el('div', null, { 'class': 'sim-body' });
      fbEl = el('div', null, { 'class': 'sim-fb', role: 'status', 'aria-live': 'polite' });
      var banner = el('p', t('warn'), { 'class': 'sim-banner' });
      reset(); render();                       // build everything detached first; any error lands in catch
      root.replaceChildren(banner, progEl, bodyEl, fbEl);
      root.setAttribute('data-js', '1');
    } catch (e) { /* leave the static lesson text in place */ }
  }

  var api = { STR: STR, DATA: DATA, checkFlag: checkFlag, checkStep: checkStep, checkCard: checkCard, t: t };
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  }
})();
