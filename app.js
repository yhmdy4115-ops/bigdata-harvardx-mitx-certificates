/* =========================================================
   app.js — كل الرسم والتفاعل. كل النصوص من i18n.js (t()).
   ========================================================= */
(function () {
  const D = window.SITE_DATA || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmt = n => Number(n).toLocaleString('en-US');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const isAr = () => window.LANG === 'ar';

  /* ---------- hero counters from data ---------- */
  (function () {
    const h = D.headline || {};
    const k = $$('.kpi b[data-count]');
    if (k[0] && h.rows) k[0].dataset.count = h.rows;
    if (k[1] && h.students) k[1].dataset.count = h.students;
    if (k[2] && h.certified) k[2].dataset.count = h.certified;
    if (k[3] && h.certRate != null) { k[3].dataset.count = h.certRate; k[3].dataset.dec = '2'; k[3].dataset.suffix = '%'; }
  })();

  /* ---------- hero 100 dots ---------- */
  (function () {
    const box = $('#dots'); if (!box || box.childElementCount) return;
    const lit = new Set([23, 58, 87]);
    for (let i = 0; i < 100; i++) {
      const d = document.createElement('i');
      if (lit.has(i)) d.className = 'on';
      d.style.animationDelay = (i * 12) + 'ms';
      box.appendChild(d);
    }
  })();

  /* ---------- station 1: the row ---------- */
  function renderRow() {
    const box = $('#rowcells'); if (!box) return;
    box.innerHTML = '';
    D.row.columns.forEach((c, i) => {
      const d = el('div', 'cell' + (c.kind === 'post' ? ' hot' : c.kind === 'meta' ? ' dimc' : ''));
      d.style.animationDelay = (i * 45) + 'ms';
      d.innerHTML = '<span class="k ltr">' + c.k + '</span><span class="v ltr">' + c.v + '</span>';
      box.appendChild(d);
    });
  }

  /* ---------- funnel ---------- */
  function renderFunnel() {
    const box = $('#funnel'); if (!box) return;
    box.innerHTML = '';
    const top = D.funnel[0].n;
    D.funnel.forEach(f => {
      const pct = (100 * f.n / top);
      const row = el('div', 'fstage');
      row.innerHTML = '<div class="lab"><b>' + (isAr() ? f.label : (f.label_en || f.label)) + '</b><span class="num">' + fmt(f.n) + '</span></div>' +
        '<div class="track"><div class="bar ' + f.cls + '" data-w="' + pct.toFixed(2) + '"></div></div>' +
        '<div class="fpct num">' + pct.toFixed(2) + '%</div>';
      box.appendChild(row);
    });
    armBars(box);
  }

  /* ---------- station 2: medians ---------- */
  function renderCmp() {
    const box = $('#cmp'); if (!box) return;
    box.innerHTML = '';
    D.medians.forEach(m => {
      const max = Math.max(m.cert, m.nocert);
      const wC = clamp(100 * m.cert / max, 1.5, 100).toFixed(2);
      const wN = clamp(100 * m.nocert / max, 1.2, 100).toFixed(2);
      const unit = isAr() ? m.unit : (m.unit_en || m.unit);
      const label = isAr() ? m.label : (m.label_en || m.label);
      const row = el('div', 'cmprow');
      row.innerHTML =
        '<div class="title"><h3>' + label + ' ' + (m.nocert > 0 ? '<span class="tag ok" dir="ltr" style="margin-inline-start:8px;direction:ltr">×' + (m.cert / m.nocert).toFixed(1) + '</span>' : '<span class="tag mut" dir="ltr" style="margin-inline-start:8px;direction:ltr" title="' + (isAr() ? 'المتوسط عند غير الحاصلين = 0' : 'median for non-certified = 0') + '">—</span>') + '</h3><span class="u">' + unit + ' · median</span></div>' +
        '<div class="pair">' +
        '<div class="pbar cert"><span class="who">' + t('card.cert') + '<b class="num">' + fmt(m.cert) + '</b></span><div class="line"><div class="fill" data-w="' + wC + '"></div></div></div>' +
        '<div class="pbar nocert"><span class="who">' + t('card.nocert') + '<b class="num">' + fmt(m.nocert) + '</b></span><div class="line"><div class="fill" data-w="' + wN + '"></div></div></div>' +
        '</div>';
      box.appendChild(row);
    });
    armBars(box);
  }

  /* ---------- station 3: models ---------- */
  function renderModels() {
    const box = $('#models-grid'); if (!box) return;
    const C = 2 * Math.PI * 34;
    const card = (m, kind) => {
      const off = (C * (1 - m.auc)).toFixed(1);
      return '<div class="mcard ' + kind + '">' +
        '<div class="hd"><span class="name">' + (isAr() ? m.name : (m.name_en || m.name)) + '</span><span class="tag ' + (kind === 'b' ? 'ok' : 'warn') + '">' + (isAr() ? m.tag : (m.tag_en || m.tag)) + '</span></div>' +
        '<div class="feats">' + m.feats.map(f => '<span class="chip">' + f + '</span>').join('') + '</div>' +
        '<div class="gauge">' +
        '<svg width="86" height="86" viewBox="0 0 86 86"><circle class="ring" cx="43" cy="43" r="34"></circle>' +
        '<circle class="ringv" cx="43" cy="43" r="34" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '" data-off="' + off + '"></circle></svg>' +
        '<div class="gtxt"><b class="num">' + m.auc.toFixed(3) + '</b><span>' + t('model.auc') + '</span></div>' +
        '</div>' +
        '<div class="mnum"><div>' + t('model.r2') + ' <b class="num">' + m.r2 + '</b></div>' + (m.f1 && m.f1 !== '—' ? '<div>F1 <b class="num">' + m.f1 + '</b></div>' : '') + '<div>' + t('model.feats') + ' <b class="num">' + m.feats.length + '</b></div></div>' +
        '</div>';
    };
    let html = '';
    if (D.models.placeholder) html += '<div style="grid-column:1/-1"><span class="tag warn">' + t('ph.models') + '</span></div>';
    html += '<div class="models" style="display:contents">' + card(D.models.a, 'a') + card(D.models.b, 'b') + '</div>';
    box.innerHTML = html;
    const nums = $('#model-nums');
    if (nums) nums.innerHTML =
      '<div>' + t('model.auc') + ' · A <b class="num">' + D.models.a.auc.toFixed(3) + '</b></div>' +
      '<div>' + t('model.auc') + ' · B <b class="num">' + D.models.b.auc.toFixed(3) + '</b></div>' +
      '<div>R² · A <b class="num">' + D.models.a.r2 + '</b></div>' +
      '<div>R² · B <b class="num">' + D.models.b.r2 + '</b></div>';
    armGauges(box);
  }

  /* ---------- motion helpers ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const n = e.target;
      n.classList.add('in');
      if (n.dataset.count != null) countUp(n);
      if (n.dataset.w != null) n.style.width = n.dataset.w + '%';
      if (n.matches('.ringv')) n.style.strokeDashoffset = n.dataset.off;
      io.unobserve(n);
    });
  }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });

  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  function countUp(node) {
    if (node.dataset.done) return; node.dataset.done = '1';
    const target = parseFloat(node.dataset.count);
    const dec = parseInt(node.dataset.dec || '0', 10);
    const suf = node.dataset.suffix || '';
    const t0 = performance.now(), dur = 1500;
    const tick = tt => {
      const p = clamp((tt - t0) / dur, 0, 1), v = target * ease(p);
      node.textContent = (dec ? v.toFixed(dec) : fmt(Math.round(v))) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  function inView(n) {
    const r = n.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  }
  function armBars(root) {
    $$('[data-w]', root).forEach(b => {
      b.style.width = '0';
      if (inView(b)) requestAnimationFrame(() => { b.style.width = b.dataset.w + '%'; });
      else io.observe(b);
    });
  }
  function armGauges(root) {
    $$('.ringv', root).forEach(g => {
      g.style.strokeDashoffset = g.getAttribute('stroke-dasharray');
      if (inView(g)) requestAnimationFrame(() => { g.style.strokeDashoffset = g.dataset.off; });
      else io.observe(g);
    });
  }

  /* ---------- nav + progress ---------- */
  (function () {
    const bar = $('#progressbar');
    const links = $$('.navlinks a');
    const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (bar) bar.style.width = (p * 100).toFixed(2) + '%';
      let cur = secs[0];
      secs.forEach(s => { if (s.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = s; });
      links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur.id));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    window.__navScroll = onScroll;
  })();

  /* ================= the game — three challenges, five rounds ================= */
  /* ================= the game v2 — three challenges, five rounds ================= */
  const SP = window.STUDENT_POOL || {};
  const ALL = SP.students || [];
  const POOL = ALL.filter(s => !s.split || s.split === 'test');
  const ROUND_TYPES = [1, 2, 3, 1, 2];   /* 1 duel · 2 budget · 3 model call */
  const WIN_TARGET = 3, BUDGET = 100, STAKE_STEP = 10;

  const S = {
    started: false, over: false,
    names: { a: '', b: '' },
    round: 0,                 /* index into ROUND_TYPES */
    wins: { p1: 0, p2: 0 },
    used: new Set(),
    sets: { p1: [], p2: [] },
    pick: null,               /* duel: card id */
    stake: {},                /* budget: id -> points */
    call: null,               /* model call: boolean */
    answer: null,             /* model call: 'agree' | 'object' */
    phase: 'idle',            /* idle | play | reveal | over */
    last: null,
    judge: { judged: 0, right: 0 },
    history: []
  };

  const cardsBox = $('#cards'), resultBox = $('#result');
  const lockBtn = $('#btn-lock'), nextBtn = $('#btn-next');
  const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const keyOf = turn => (turn === 2 ? 'p2' : 'p1');
  const nameOf = k => ((S.names[k === 'p2' ? 'b' : 'a'] || '').trim()) || t(k === 'p2' ? 'player.2' : 'player.1');
  const roundType = () => ROUND_TYPES[Math.min(S.round, ROUND_TYPES.length - 1)];
  const fmtNum = v => Number(v).toLocaleString('en-US');

  /* ---------- dealing ---------- */
  function draw(n, opts) {
    const o = opts || {};
    let avail = POOL.filter(s => !S.used.has(s.id));
    if (o.course) avail = avail.filter(s => s.course === o.course);
    if (o.cert === true) avail = avail.filter(s => s.certified);
    if (o.cert === false) avail = avail.filter(s => !s.certified);
    const out = [];
    for (let i = 0; i < n && avail.length; i++) {
      const k = Math.floor(Math.random() * avail.length);
      out.push(avail.splice(k, 1)[0]);
    }
    out.forEach(c => S.used.add(c.id));
    return out;
  }

  /* two cards of the same course, exactly one of them certified — a real coin-flip read */
  function drawDuel() {
    const avail = POOL.filter(s => !S.used.has(s.id));
    const byCourse = {};
    avail.forEach(s => { (byCourse[s.course] = byCourse[s.course] || []).push(s); });
    const ok = Object.keys(byCourse).filter(k => {
      const g = byCourse[k];
      return g.some(s => s.certified) && g.some(s => !s.certified);
    });
    if (!ok.length) return draw(2);
    const course = ok[Math.floor(Math.random() * ok.length)];
    const g = byCourse[course];
    const yes = g.filter(s => s.certified), no = g.filter(s => !s.certified);
    const pair = [yes[Math.floor(Math.random() * yes.length)], no[Math.floor(Math.random() * no.length)]];
    pair.forEach(c => S.used.add(c.id));
    return shuffle(pair);
  }

  function drawSet(type) {
    if (type === 1) return drawDuel();
    if (type === 2) return draw(4);
    return draw(1);
  }

  function dealRound() {
    const type = roundType();
    S.sets = { p1: drawSet(type), p2: drawSet(type) };
    S.pick = null; S.stake = {}; S.call = null; S.answer = null; S.last = null;
    S.phase = 'play';
    if (resultBox) { resultBox.classList.remove('show'); resultBox.innerHTML = ''; }
    if (nextBtn) nextBtn.hidden = true;
    renderHud(); renderCards(); renderResult();
  }

  /* ---------- the model's own play ---------- */
  const pA = c => (c.pA != null ? c.pA : 0);
  const pB = c => (c.pB != null ? c.pB : 0);
  /* the model reads the engagement numbers on the card; the judge line reads registration only */
  const modelCert = c => pB(c) >= 0.5;

  function modelPlay(type, set) {
    if (type === 1) {
      const best = set.slice().sort((a, b) => pB(b) - pB(a))[0];
      return { cardId: best.id, right: !!best.certified };
    }
    if (type === 2) {
      const sum = set.reduce((s, c) => s + Math.max(pB(c), 0.001), 0);
      const alloc = {};
      set.forEach(c => { alloc[c.id] = Math.round(BUDGET * Math.max(pB(c), 0.001) / sum / STAKE_STEP) * STAKE_STEP; });
      let rest = BUDGET - Object.values(alloc).reduce((a, b) => a + b, 0);
      const order = set.slice().sort((a, b) => pB(b) - pB(a));
      for (let i = 0; rest > 0; i = (i + 1) % order.length) { alloc[order[i].id] += STAKE_STEP; rest -= STAKE_STEP; }
      const payout = set.reduce((s, c) => s + (c.certified ? alloc[c.id] * 2 : 0), 0);
      return { alloc: alloc, payout: payout };
    }
    const c = set[0];
    return { cardId: c.id, says: modelCert(c), right: modelCert(c) === !!c.certified };
  }

  /* ---------- rendering ---------- */
  function engLine(c) {
    return '<div class="eng">' +
      '<div><span>' + t('card.days') + '</span><b>' + fmtNum(c.ndays) + '</b></div>' +
      '<div><span>' + t('card.chapters') + '</span><b>' + fmtNum(c.nchapters) + '</b></div>' +
      '<div><span>' + t('card.videos') + '</span><b>' + fmtNum(c.nplay) + '</b></div>' +
      '<div><span>' + t('card.events') + '</span><b>' + fmtNum(c.nevents) + '</b></div>' +
      '</div>';
  }
  function cardBase(c, extraCls) {
    return '<div class="ctop"><span class="cdot"></span><span class="cname ltr">' + c.country + '</span>' +
      '<span style="margin-inline-start:auto;color:var(--dim2);font-family:var(--f-mono);font-size:.7rem">' + c.course + '</span></div>' +
      '<div class="meta"><div><i>' + t('card.loe') + ':</i> <span class="ltr">' + c.loe + '</span></div>' +
      '<div><i>' + t('card.born') + ':</i> <span class="num">' + c.yob + '</span> · <span class="ltr">' + c.gender + '</span></div></div>' +
      engLine(c);
  }

  function renderCards() {
    if (!cardsBox) return;
    const type = roundType();
    cardsBox.innerHTML = '';
    cardsBox.className = 'cards ' + (type === 1 ? 'duel' : type === 2 ? 'budget' : 'one');
    const set = S.sets.p1;
    if (!set.length) return;

    set.forEach(c => {
      const card = el('article', 'card');
      card.dataset.id = c.id;
      let inner = cardBase(c);
      if (type === 1) {
        if (S.pick === c.id) card.classList.add('inGuest');
        inner += '<div class="pickmark">' + (S.pick === c.id ? t('duel.picked') : t('duel.pick')) + '</div>';
        card.addEventListener('click', () => { if (S.phase === 'play') { S.pick = c.id; renderCards(); renderHud(); } });
      }
      if (type === 2) {
        const v = S.stake[c.id] || 0;
        inner += '<div class="stake"><button class="sbtn" data-op="-1" type="button" aria-label="-">−</button>' +
          '<b class="sval num">' + v + '</b>' +
          '<button class="sbtn" data-op="1" type="button" aria-label="+">+</button></div>';
        card.querySelectorAll && null;
        setTimeout(() => {
          card.querySelectorAll('.sbtn').forEach(b => b.addEventListener('click', ev => {
            ev.stopPropagation();
            if (S.phase !== 'play') return;
            const op = Number(b.dataset.op) * STAKE_STEP;
            const cur = S.stake[c.id] || 0;
            const left = BUDGET - Object.values(S.stake).reduce((a, x) => a + x, 0);
            const next = Math.max(0, Math.min(cur + op, cur + left));
            if (next === cur) return;
            S.stake[c.id] = next;
            renderCards(); renderHud();
          }));
        }, 0);
      }
      if (type === 3) {
        const says = modelCert(c);
        inner += '<div class="mcall"><b>' + t('mcall.model') + '</b> ' +
          '<span class="' + (says ? 'yes' : 'no') + '">' + t(says ? 'mcall.says.cert' : 'mcall.says.nocert') + '</span></div>' +
          '<div class="answerbtns">' +
          '<button class="btn ans' + (S.answer === 'agree' ? ' on' : '') + '" data-ans="agree" type="button">' + t('mcall.agree') + '</button>' +
          '<button class="btn ans' + (S.answer === 'object' ? ' on' : '') + '" data-ans="object" type="button">' + t('mcall.object') + '</button>' +
          '</div>';
      }
      card.innerHTML = inner;
      if (type === 3) {
        card.querySelectorAll('.ans').forEach(b => b.addEventListener('click', ev => {
          ev.stopPropagation();
          if (S.phase !== 'play') return;
          S.answer = b.dataset.ans; renderCards(); renderHud();
        }));
      }
      cardsBox.appendChild(card);
    });

    /* reveal: show the truth on every card once the round is committed */
    if (S.phase !== 'play' && S.last) {
      cardsBox.querySelectorAll('.card').forEach(node => {
        const c = set.find(x => x.id === node.dataset.id);
        if (!c) return;
        const badge = el('div', 'cert ' + (c.certified ? 'yes' : 'no'), t(c.certified ? 'card.cert' : 'card.nocert'));
        node.appendChild(badge);
        if (c.certified) node.appendChild(el('div', 'hit'));
      });
    }
    renderHud();
  }

  function renderHud() {
    const type = roundType();
    const rn = $('#hud-round'), ch = $('#hud-challenge'), w1 = $('#wins-p1'), w2 = $('#wins-p2');
    const l1 = $('#lbl-p1'), l2 = $('#lbl-p2');
    if (rn) rn.textContent = (S.round + 1) + '/5';
    if (ch) ch.textContent = t('ch.' + type + '.name');
    if (w1) w1.textContent = S.wins.p1;
    if (w2) w2.textContent = S.wins.p2;
    if (l1) l1.textContent = nameOf('p1');
    if (l2) l2.textContent = nameOf('p2');
    if (lockBtn) {
      const ready = S.phase !== 'play' ? true : (type === 1 ? !!S.pick : type === 2 ? Object.values(S.stake).reduce((a, b) => a + b, 0) === BUDGET : !!S.answer);
      lockBtn.disabled = S.phase !== 'play' || !ready;
      lockBtn.innerHTML = t(S.phase === 'play' ? 'btn.lock' : 'btn.locked');
    }
    const help = $('#hud-help');
    if (help) help.innerHTML = t('ch.' + type + '.how', { left: BUDGET - Object.values(S.stake).reduce((a, b) => a + b, 0) });
  }

  /* ---------- commit + reveal ---------- */
  function commit() {
    if (S.phase !== 'play') return;
    const type = roundType();
    if (type === 1 && !S.pick) return;
    if (type === 2 && Object.values(S.stake).reduce((a, b) => a + b, 0) !== BUDGET) return;
    if (type === 3 && !S.answer) return;

    const model = modelPlay(type, S.sets.p2);
    let p1Score = 0, p2Score = 0, detail = {};

    if (type === 1) {
      const mine = S.sets.p1.find(c => c.id === S.pick);
      p1Score = mine && mine.certified ? 1 : 0;
      p2Score = model.right ? 1 : 0;
      detail = { mine: mine, modelCard: S.sets.p2.find(c => c.id === model.cardId) };
      S.judge.judged++; if (model.right) S.judge.right++;
    } else if (type === 2) {
      p1Score = S.sets.p1.reduce((s, c) => s + (c.certified ? (S.stake[c.id] || 0) * 2 : 0), 0);
      p2Score = model.payout;
      detail = { alloc: model.alloc };
      S.sets.p2.forEach(c => { if (model.alloc[c.id] > 0) { S.judge.judged++; if (c.certified) S.judge.right++; } });
    } else {
      const c = S.sets.p1[0];
      const says = modelCert(c);
      const p1Right = (S.answer === 'agree') === says ? !!c.certified : !c.certified;
      p1Score = p1Right ? 1 : 0;
      p2Score = model.right ? 1 : 0;
      detail = { card: c, says: says };
      S.judge.judged++; if (model.right) S.judge.right++;
    }

    let winner = null;
    if (p1Score > p2Score) winner = 'p1';
    else if (p2Score > p1Score) winner = 'p2';
    if (winner) S.wins[winner]++;
    S.phase = 'reveal';
    S.last = { type: type, p1: p1Score, p2: p2Score, winner: winner, detail: detail, model: model };
    S.history.push(S.last);
    renderCards(); renderResult(); renderHud();

    if (S.wins.p1 >= WIN_TARGET || S.wins.p2 >= WIN_TARGET || S.round >= ROUND_TYPES.length - 1) {
      S.over = true; S.phase = 'over';
      setTimeout(() => { renderWinner(); showCelebration(); }, 700);
    } else if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.textContent = t('btn.nextround', { n: S.round + 2 });
    }
  }

  function renderResult() {
    if (!resultBox || !S.last) return;
    const r = S.last, type = r.type;
    const val = v => (type === 2 ? v : v ? t('res.right') : t('res.wrong'));
    const who = r.winner === 'p1' ? nameOf('p1') : r.winner === 'p2' ? nameOf('p2') : t('res.draw');
    let line = '';
    if (type === 1) {
      line = t('res.duel', { a: r.detail.mine ? r.detail.mine.course : '—', n: nameOf('p1') });
    } else if (type === 2) {
      line = t('res.budget', { b: BUDGET });
    } else {
      line = t('res.mcall', { s: t(r.detail.says ? 'mcall.says.cert' : 'mcall.says.nocert') });
    }
    resultBox.innerHTML =
      '<div class="rhead">' + t('ch.' + type + '.name') + ' · ' + t('res.round', { n: S.round + 1 }) + '</div>' +
      '<div class="scoreline">' +
      '<div class="scorebox guest' + (r.winner === 'p1' ? ' win' : '') + '"><span>' + nameOf('p1') + '</span><b class="num">' + val(r.p1) + '</b></div>' +
      '<div class="vs">' + t('res.vs') + '</div>' +
      '<div class="scorebox model' + (r.winner === 'p2' ? ' win' : '') + '"><span>' + nameOf('p2') + ' · ' + t('res.modelplays') + '</span><b class="num">' + val(r.p2) + '</b></div>' +
      '</div>' +
      '<div class="rmsg">' + line + '</div>' +
      '<div class="legend"><span>' + t('res.take', { n: who }) + '</span></div>';
    resultBox.classList.add('show');
  }

  /* ---------- match end ---------- */
  function winnerInfo() {
    if (S.wins.p1 === S.wins.p2) return { tie: true, who: null };
    return { tie: false, who: S.wins.p1 > S.wins.p2 ? 'p1' : 'p2' };
  }
  function accLine() {
    const n = S.judge.judged, k = S.judge.right;
    const e = n ? Math.round(100 * (1 - k / n)) : 0;
    return t('win.acc', { h: k, p: n, e: e });
  }
  function renderWinner() {
    const box = $('#winner');
    if (!box || !S.over) return;
    const w = winnerInfo();
    const nm = w.tie ? t('match.tie.name') : nameOf(w.who);
    box.innerHTML =
      '<div class="wtitle ' + (w.tie ? 'tie' : 'g') + '">' + (w.tie ? t('match.tie.line') : t('match.win.line', { n: nm })) + '</div>' +
      '<div class="wscore"><b class="g">' + S.wins.p1 + '</b><span class="d">·</span><b class="g2">' + S.wins.p2 + '</b></div>' +
      '<div class="wacc">' + accLine() + '</div>' +
      '<div class="wline">' + t('match.final') + '</div>' +
      '<button class="btn" id="btn-newmatch" type="button">' + t('match.newmatch') + '</button>';
    box.classList.add('show');
    const nb = box.querySelector('#btn-newmatch');
    if (nb) nb.addEventListener('click', newMatch);
  }
  function fillCelebration() {
    const w = winnerInfo();
    const nm = $('#win-name'), ln = $('#win-line'), acc = $('#win-acc'), tot = $('#win-totals');
    if (nm) { nm.textContent = w.tie ? t('match.tie.name') : nameOf(w.who); nm.className = 'cname ' + (w.tie ? 'tie' : 'g'); }
    if (tot) tot.innerHTML = '<div class="ct g"><span>' + nameOf('p1') + '</span><b>' + S.wins.p1 + '</b></div>' +
      '<div class="ct g2"><span>' + nameOf('p2') + '</span><b>' + S.wins.p2 + '</b></div>';
    if (acc) acc.textContent = accLine();
    if (ln) ln.textContent = t('match.final');
  }
  function confettiBurst() {
    const box = $('#confetti');
    if (!box) return;
    const colors = ['#1ee3ff', '#ffb020', '#a06bff', '#7cff6b', '#ff2d78'];
    let html = '';
    for (let i = 0; i < 80; i++) {
      const left = Math.random() * 100, delay = Math.random() * 0.9, dur = 2.2 + Math.random() * 2.2;
      const size = 6 + Math.random() * 8, col = colors[i % colors.length], rot = Math.round(Math.random() * 360);
      html += '<i style="left:' + left.toFixed(2) + '%;background:' + col + ';width:' + size.toFixed(0) + 'px;height:' + (size * (0.5 + Math.random())).toFixed(0) + 'px;animation-delay:' + delay.toFixed(2) + 's;animation-duration:' + dur.toFixed(2) + 's;transform:rotate(' + rot + 'deg)"></i>';
    }
    box.innerHTML = html;
  }
  function showCelebration() {
    const box = $('#celebrate');
    if (!box) return;
    fillCelebration();
    box.classList.add('show');
    box.setAttribute('aria-hidden', 'false');
    confettiBurst();
  }
  function closeCelebration() {
    const box = $('#celebrate');
    if (!box) return;
    box.classList.remove('show');
    box.setAttribute('aria-hidden', 'true');
    const c = $('#confetti'); if (c) c.innerHTML = '';
  }

  /* ---------- lifecycle ---------- */
  function showSetup(on) {
    const setup = $('#setup');
    if (setup) setup.hidden = !on;
    [$('#hud'), cardsBox, resultBox, $('#winner'), $('#turnbtns')].filter(Boolean).forEach(n => { n.hidden = on; });
    if (on) {
      const a = $('#name-a'), b = $('#name-b');
      if (a) a.value = S.names.a;
      if (b) b.value = S.names.b;
    }
  }
  function startMatch() {
    const a = $('#name-a'), b = $('#name-b');
    S.names = { a: a ? a.value : '', b: b ? b.value : '' };
    S.started = true; S.over = false; S.round = 0;
    S.wins = { p1: 0, p2: 0 }; S.judge = { judged: 0, right: 0 }; S.history = [];
    S.used = new Set();
    closeCelebration(); showSetup(false);
    dealRound();
  }
  function newMatch() {
    S.started = false; S.over = false; S.round = 0;
    S.wins = { p1: 0, p2: 0 }; S.judge = { judged: 0, right: 0 }; S.history = [];
    S.used = new Set(); S.names = { a: '', b: '' };
    S.sets = { p1: [], p2: [] }; S.pick = null; S.stake = {}; S.call = null; S.answer = null; S.last = null; S.phase = 'idle';
    closeCelebration();
    if (resultBox) { resultBox.classList.remove('show'); resultBox.innerHTML = ''; }
    if (cardsBox) cardsBox.innerHTML = '';
    const wb = $('#winner'); if (wb) { wb.classList.remove('show'); wb.innerHTML = ''; }
    showSetup(true); renderHud();
  }
  function nextRound() {
    if (!S.last || S.over) return;
    S.round++;
    dealRound();
    const h = $('#hud'); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (lockBtn) lockBtn.addEventListener('click', commit);
  if (nextBtn) nextBtn.addEventListener('click', nextRound);
  const startBtn = $('#btn-start'); if (startBtn) startBtn.addEventListener('click', startMatch);
  const nm2 = $('#btn-newmatch2'); if (nm2) nm2.addEventListener('click', newMatch);
  const cl = $('#btn-closematch'); if (cl) cl.addEventListener('click', closeCelebration);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCelebration(); });
  [$('#name-a'), $('#name-b')].forEach(inp => { if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') startMatch(); }); });

  if (POOL.length && cardsBox) { showSetup(true); renderHud(); }
  else if (cardsBox) cardsBox.innerHTML = '<div class="rmsg">' + t('ph.missing') + '</div>';

  /* ---------- controls ---------- */
  const themeBtn = $('#themeBtn'), langBtn = $('#langBtn');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    window.applyTheme(cur === 'dark' ? 'light' : 'dark');
  });
  if (langBtn) langBtn.addEventListener('click', () => {
    window.applyLang(window.LANG === 'ar' ? 'en' : 'ar');
  });

  /* ---------- rerender on language change ---------- */
  window.__rerender = function () {
    renderRow(); renderFunnel(); renderCmp(); renderModels();
    renderCards(); renderResult(); renderHud(); renderWinner();
    if (window.__navScroll) window.__navScroll();
  };

  renderRow(); renderFunnel(); renderCmp(); renderModels();
  $$('.reveal').forEach(n => io.observe(n));
  $$('[data-count]').forEach(n => io.observe(n));
  window.__state = S;
  window.__newMatch = newMatch;
  window.__commit = commit;
  window.__nextRound = nextRound;
  if (window.__bootPrefs) window.__bootPrefs();
})();
