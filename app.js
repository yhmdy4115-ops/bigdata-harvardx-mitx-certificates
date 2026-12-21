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

  /* ================= the game — five rounds from the real data ================= */
  const SP = window.STUDENT_POOL || {};
  const ALL = SP.students || [];
  const POOL = ALL.filter(s => !s.split || s.split === 'test');
  const ROUNDS = 5;
  /* rounds 1-3 pick a certified card · round 4 predict a number · round 5 judge the model */
  const roundKind = r => (r < 3 ? 'pick' : r === 3 ? 'predict' : 'judge');

  const S = {
    started: false, over: false,
    round: 0,
    score: { player: 0, model: 0 },
    used: new Set(),
    kind: 'pick',
    set: [],
    pick: null,               /* pick: card id · predict: number · judge: 'right' | 'wrong' */
    claim: null, predOpts: null,
    revealed: false,
    phase: 'idle',            /* idle | play | reveal | over */
    last: null,
    history: []
  };

  const cardsBox = $('#cards'), resultBox = $('#result');
  const lockBtn = $('#btn-lock'), nextBtn = $('#btn-next');
  const fmtNum = v => Number(v).toLocaleString('en-US');
  const playerName = () => t('team.you');
  const modelName = () => t('team.model');
  const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ---------- dealing ---------- */
  function drawOne() {
    const avail = POOL.filter(s => !S.used.has(s.id));
    const src = avail.length ? avail : POOL;
    const c = src[Math.floor(Math.random() * src.length)];
    if (c) S.used.add(c.id);
    return c;
  }
  /* two cards of the same course, exactly one certified */
  function drawDuel() {
    const avail = POOL.filter(s => !S.used.has(s.id));
    const byCourse = {};
    avail.forEach(s => { (byCourse[s.course] = byCourse[s.course] || []).push(s); });
    const ok = Object.keys(byCourse).filter(k => {
      const g = byCourse[k];
      return g.some(s => s.certified) && g.some(s => !s.certified);
    });
    if (!ok.length) return [drawOne(), drawOne()].filter(Boolean);
    const course = ok[Math.floor(Math.random() * ok.length)];
    const g = byCourse[course];
    const yes = g.filter(s => s.certified), no = g.filter(s => !s.certified);
    const pair = [yes[Math.floor(Math.random() * yes.length)], no[Math.floor(Math.random() * no.length)]];
    pair.forEach(c => S.used.add(c.id));
    return shuffle(pair);
  }
  function makeClaim(c) {
    const truthful = Math.random() < 0.5;
    return { saysCert: truthful ? !!c.certified : !c.certified, truthful: truthful };
  }
  function makePrediction(c, pool) {
    const actual = c.nchapters;
    const opts = [actual];
    const others = pool.filter(x => x.id !== c.id).map(x => x.nchapters);
    while (opts.length < 3 && others.length) {
      const v = others[Math.floor(Math.random() * others.length)];
      if (opts.indexOf(v) < 0) opts.push(v);
    }
    while (opts.length < 3) opts.push(actual + opts.length * 3);
    return { actual: actual, opts: shuffle(opts) };
  }

  const pA = c => (c.pA != null ? c.pA : 0);
  const pB = c => (c.pB != null ? c.pB : 0);
  const modelCert = c => pB(c) >= 0.5;

  function dealRound() {
    const kind = roundKind(S.round);
    S.kind = kind; S.pick = null; S.last = null; S.revealed = false;
    S.claim = null; S.predOpts = null;
    if (kind === 'pick') S.set = drawDuel();
    else {
      const c = drawOne();
      S.set = c ? [c] : [];
      if (kind === 'predict' && c) S.predOpts = makePrediction(c, POOL);
      if (kind === 'judge' && c) S.claim = makeClaim(c);
    }
    S.phase = 'play';
    if (resultBox) { resultBox.classList.remove('show'); resultBox.innerHTML = ''; }
    if (nextBtn) nextBtn.hidden = true;
    renderHud(); renderCards(); renderResult();
  }

  /* ---------- rendering ---------- */
  function engLine(c, mask) {
    return '<div class="eng">' +
      '<div><span>' + t('card.days') + '</span><b>' + fmtNum(c.ndays) + '</b></div>' +
      '<div><span>' + t('card.chapters') + '</span><b>' + (mask ? '•••' : fmtNum(c.nchapters)) + '</b></div>' +
      '<div><span>' + t('card.videos') + '</span><b>' + fmtNum(c.nplay) + '</b></div>' +
      '<div><span>' + t('card.events') + '</span><b>' + fmtNum(c.nevents) + '</b></div>' +
      '</div>';
  }
  function cardBase(c, mask) {
    return '<div class="ctop"><span class="cdot"></span><span class="cname ltr">' + c.country + '</span>' +
      '<span style="margin-inline-start:auto;color:var(--dim2);font-family:var(--f-mono);font-size:.7rem">' + c.course + '</span></div>' +
      '<div class="meta"><div><i>' + t('card.loe') + ':</i> <span class="ltr">' + c.loe + '</span></div>' +
      '<div><i>' + t('card.born') + ':</i> <span class="num">' + c.yob + '</span> · <span class="ltr">' + c.gender + '</span></div></div>' +
      engLine(c, mask);
  }

  function renderCards() {
    if (!cardsBox) return;
    cardsBox.innerHTML = '';
    cardsBox.className = 'cards ' + (S.kind === 'pick' ? 'duel' : 'one');
    if (!S.set.length) return;
    const mask = S.kind === 'predict';

    S.set.forEach(c => {
      const card = el('article', 'card');
      card.dataset.id = c.id;
      let inner = cardBase(c, mask);
      if (S.kind === 'pick') {
        if (S.pick === c.id) card.classList.add('inGuest');
        inner += '<div class="pickmark">' + (S.pick === c.id ? t('duel.picked') : t('duel.pick')) + '</div>';
        card.addEventListener('click', () => { if (S.phase === 'play') { S.pick = c.id; renderCards(); renderHud(); } });
      }
      if (S.kind === 'predict') {
        const opts = S.predOpts ? S.predOpts.opts : [];
        inner += '<div class="given">' + t('pred.given', { d: fmtNum(c.ndays) }) + '</div>' +
          '<div class="predq">' + t('pred.ask') + '</div>' +
          '<div class="predopts">' + opts.map(v =>
            '<button class="btn opt' + (S.pick === v ? ' on' : '') + '" data-opt="' + v + '" type="button">' + fmtNum(v) + '</button>'
          ).join('') + '</div>';
      }
      if (S.kind === 'judge') {
        const says = S.claim ? S.claim.saysCert : modelCert(c);
        inner += '<div class="mcall"><b>' + t('rev.model') + '</b> ' +
          '<span class="' + (says ? 'yes' : 'no') + '">' + t(says ? 'rev.says.cert' : 'rev.says.nocert') + '</span></div>' +
          '<div class="revreason">' + t('rev.reason', { d: fmtNum(c.ndays), e: fmtNum(c.nevents) }) + '</div>' +
          '<div class="answerbtns">' +
          '<button class="btn ans' + (S.pick === 'right' ? ' on' : '') + '" data-verdict="right" type="button">' + t('rev.judge.right') + '</button>' +
          '<button class="btn ans' + (S.pick === 'wrong' ? ' on' : '') + '" data-verdict="wrong" type="button">' + t('rev.judge.wrong') + '</button>' +
          '</div>';
      }
      card.innerHTML = inner;
      if (S.kind === 'predict') {
        card.querySelectorAll('.opt').forEach(b => b.addEventListener('click', ev => {
          ev.stopPropagation();
          if (S.phase !== 'play') return;
          S.pick = Number(b.dataset.opt); renderCards(); renderHud();
        }));
      }
      if (S.kind === 'judge') {
        card.querySelectorAll('.ans').forEach(b => b.addEventListener('click', ev => {
          ev.stopPropagation();
          if (S.phase !== 'play') return;
          S.pick = b.dataset.verdict; renderCards(); renderHud();
        }));
      }
      cardsBox.appendChild(card);
    });

    if (S.phase !== 'play' && S.last) {
      cardsBox.querySelectorAll('.card').forEach(node => {
        const c = S.set.find(x => x.id === node.dataset.id);
        if (!c) return;
        node.appendChild(el('div', 'cert ' + (c.certified ? 'yes' : 'no'), t(c.certified ? 'card.cert' : 'card.nocert')));
        if (c.certified) node.appendChild(el('div', 'hit'));
        if (S.revealed) {
          const box = el('div', 'fullrec');
          box.innerHTML = '<div class="frhead">' + t('reveal.title') + '</div>' +
            '<div class="frrow"><span>' + t('card.days') + '</span><b>' + fmtNum(c.ndays) + '</b></div>' +
            '<div class="frrow"><span>' + t('card.chapters') + '</span><b>' + fmtNum(c.nchapters) + '</b></div>' +
            '<div class="frrow"><span>' + t('card.videos') + '</span><b>' + fmtNum(c.nplay) + '</b></div>' +
            '<div class="frrow"><span>' + t('card.events') + '</span><b>' + fmtNum(c.nevents) + '</b></div>' +
            '<div class="frrow"><span>' + t('reveal.run') + '</span><b class="ltr">' + c.id + '</b></div>' +
            '<div class="frrow"><span>' + t('reveal.read') + '</span><b>' + Math.round(pA(c) * 100) + '% / ' + Math.round(pB(c) * 100) + '%</b></div>';
          node.appendChild(box);
        }
      });
    }
    renderHud();
  }

  function renderHud() {
    const rn = $('#hud-round'), ch = $('#hud-challenge');
    if (rn) rn.textContent = Math.min(S.round + 1, ROUNDS) + '/' + ROUNDS;
    if (ch) ch.textContent = t('hud.card');
    if (lockBtn) {
      lockBtn.disabled = S.phase !== 'play' || S.pick == null;
      lockBtn.innerHTML = t(S.phase === 'play' ? 'btn.lock' : 'btn.locked');
    }
    const help = $('#hud-help');
    if (help) help.innerHTML = t('game.how');
    /* progress: one pip per round, filled behind him */
    const pips = $('#pips');
    if (pips) {
      let h = '';
      for (let k = 0; k < ROUNDS; k++) {
        const cls = k < S.history.length ? 'done' : (k === S.history.length && S.phase !== 'over' ? 'cur' : '');
        h += '<i class="' + cls + '"></i>';
      }
      pips.innerHTML = h;
    }
    /* the model's accuracy, moving round by round */
    const macc = $('#macc');
    if (macc) {
      const n = S.history.length;
      macc.innerHTML = n ? t('acc.label') + ' <b>' + S.score.model + '/' + n + '</b> · ' + pctOf(S.score.model, n) + '%' : '';
    }
  }

  /* ---------- commit ---------- */
  function commit() {
    if (S.phase !== 'play' || S.pick == null || !S.set.length) return;
    const kind = S.kind;
    let playerRight = false, modelRight = false, modelPick = null, detail = {};

    if (kind === 'pick') {
      const mine = S.set.find(c => c.id === S.pick);
      const best = S.set.slice().sort((a, b) => pB(b) - pB(a))[0];
      playerRight = !!(mine && mine.certified);
      modelRight = !!(best && best.certified);
      modelPick = best;
      detail = { mine: mine, modelCard: best, certified: S.set.filter(c => c.certified)[0] };
    } else if (kind === 'predict') {
      const c = S.set[0];
      const guess = Math.max(0, Math.round(c.ndays / 2));
      const best = S.predOpts.opts.slice().sort((a, b) => Math.abs(a - guess) - Math.abs(b - guess))[0];
      playerRight = S.pick === S.predOpts.actual;
      modelRight = best === S.predOpts.actual;
      modelPick = best;
      detail = { actual: S.predOpts.actual, mine: S.pick, model: best };
    } else {
      const c = S.set[0];
      const claim = S.claim || makeClaim(c);
      playerRight = (S.pick === 'right') === claim.truthful;
      modelRight = claim.saysCert === !!c.certified;
      modelPick = claim.saysCert;
      detail = { says: claim.saysCert, truth: !!c.certified };
    }

    if (playerRight) S.score.player++;
    if (modelRight) S.score.model++;
    S.phase = 'reveal';
    S.last = { kind: kind, playerRight: playerRight, modelRight: modelRight, detail: detail, modelPick: modelPick };
    S.history.push(S.last);
    renderCards(); renderResult(); renderHud();

    if (S.round >= ROUNDS - 1) {
      S.over = true; S.phase = 'over';
      setTimeout(() => { renderWinner(); showCelebration(); }, 700);
    } else if (nextBtn) {
      nextBtn.hidden = false;
      nextBtn.textContent = t('btn.nextround', { n: S.round + 2 });
    }
  }

  function renderResult() {
    if (!resultBox || !S.last) return;
    const r = S.last, d = r.detail;
    const yes = v => v ? t('card.cert') : t('card.nocert');
    let line = '';
    if (r.kind === 'pick') {
      const L = v => '\u200F<span class="ltr">' + v + '</span>\u200F';
      line = t('res.truthpick', { c: L(d.certified ? d.certified.country : '—') });
    } else if (r.kind === 'predict') {
      const dm = Math.abs(d.mine - d.actual), dmo = Math.abs(d.model - d.actual);
      const closer = dm < dmo ? t('res.closer') : dm > dmo ? t('res.closerM') : t('res.closerT');
      line = t('res.pred2', { v: fmtNum(d.actual), p: fmtNum(d.mine), m: fmtNum(d.model) }) + ' ' + closer;
    } else {
      line = t('res.judge2', { s: t(d.says ? 'rev.says.cert' : 'rev.says.nocert'), v: yes(d.truth) });
    }
    /* what he answered, and what the model answered, side by side */
    let mineTxt = '', modelTxt = '';
    if (r.kind === 'pick') {
      mineTxt = d.mine ? t(d.mine.certified ? 'card.cert' : 'card.nocert') : '—';
      modelTxt = d.modelCard ? t(d.modelCard.certified ? 'card.cert' : 'card.nocert') : '—';
    } else if (r.kind === 'predict') {
      mineTxt = fmtNum(d.mine); modelTxt = fmtNum(d.model);
    } else {
      mineTxt = t(d.truth ? 'card.cert' : 'card.nocert');
      modelTxt = t(d.says ? 'card.cert' : 'card.nocert');
    }
    resultBox.innerHTML =
      '<div class="rhead">' + t('res.round', { n: S.round + 1 }) + '</div>' +
      '<div class="verdict-big ' + (r.playerRight ? 'ok' : 'no') + '">' + t(r.playerRight ? 'rev.correct' : 'rev.wrong') + '</div>' +
      '<div class="vs">' +
      '<div class="vsbox"><span>' + t('res.you') + '</span><b>' + mineTxt + '</b></div>' +
      '<div class="vsbox model"><span>' + t('res.model') + '</span><b>' + modelTxt + '</b></div>' +
      '</div>' +
      '<div class="rmsg">' + line + '</div>' +
      '<button class="btn ghost small revealbtn" id="btn-reveal" type="button">' + t(S.revealed ? 'reveal.hide' : 'reveal.btn') + '</button>';
    resultBox.classList.add('show');
    const rb = resultBox.querySelector('#btn-reveal');
    if (rb) rb.addEventListener('click', () => { S.revealed = !S.revealed; renderCards(); renderResult(); });
  }

  /* ---------- end screen ---------- */
  const pctOf = (k, n) => (n ? Math.round(100 * k / n) : 0);
  const endLine = () => t('win.acc', { m: S.score.model, n: ROUNDS, e: pctOf(S.score.model, ROUNDS) });
  function renderWinner() {
    const box = $('#winner');
    if (!box || !S.over) return;
    box.innerHTML =
      '<div class="wtitle g">' + t('win.title') + '</div>' +
      '<div class="wscore"><b class="g2">' + S.score.model + '</b><span class="d">' + t('win.of') + '</span><b class="g2">' + ROUNDS + '</b></div>' +
      '<div class="wacc">' + endLine() + '</div>' +
      '<div class="wline">' + t('win.line2') + '</div>' +
      '<button class="btn" id="btn-newmatch" type="button">' + t('match.newmatch') + '</button>';
    box.classList.add('show');
    const nb = box.querySelector('#btn-newmatch');
    if (nb) nb.addEventListener('click', newMatch);
  }
  function fillCelebration() {
    const nm = $('#win-name'), ln = $('#win-line'), acc = $('#win-acc'), tot = $('#win-totals');
    if (nm) { nm.textContent = t('win.title'); nm.className = 'cname g'; }
    if (tot) tot.innerHTML = '<div class="ct g2"><span>' + modelName() + '</span><b>' + S.score.model + ' ' + t('win.of') + ' ' + ROUNDS + '</b></div>';
    if (acc) acc.textContent = endLine();
    if (ln) ln.textContent = t('win.line2');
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
    const wb = $('#winner'); if (wb) wb.style.display = 'none';
    /* nothing from the last round may sit under the celebration */
    [resultBox, cardsBox, $('#hud'), $('#hud-help'), $('#turnbtns')].filter(Boolean).forEach(n => { n.style.display = 'none'; });
    box.classList.add('show');
    box.setAttribute('aria-hidden', 'false');
    confettiBurst();
  }
  function closeCelebration() {
    const box = $('#celebrate');
    if (!box) return;
    [resultBox, cardsBox, $('#hud'), $('#hud-help'), $('#turnbtns')].filter(Boolean).forEach(n => { n.style.display = ''; });
    box.classList.remove('show');
    box.setAttribute('aria-hidden', 'true');
    const c = $('#confetti'); if (c) c.innerHTML = '';
  }

  /* ---------- lifecycle ---------- */
  function showSetup(on) {
    const setup = $('#setup');
    if (setup) setup.hidden = !on;
    [$('#hud'), cardsBox, resultBox, $('#winner'), $('#turnbtns')].filter(Boolean).forEach(n => { n.hidden = on; });
  }
  function startMatch() {
    const wb = $('#winner'); if (wb) { wb.classList.remove('show'); wb.innerHTML = ''; wb.style.display = ''; }
    S.started = true; S.over = false; S.round = 0;
    S.score = { player: 0, model: 0 }; S.history = [];
    S.used = new Set();
    closeCelebration(); showSetup(false);
    dealRound();
    const run = $('#hud'); if (run) run.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function newMatch() {
    S.started = false; S.over = false; S.round = 0;
    S.score = { player: 0, model: 0 }; S.history = [];
    S.used = new Set();
    S.set = []; S.pick = null; S.last = null; S.phase = 'idle';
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
  window.__dealRound = dealRound;
  if (window.__bootPrefs) window.__bootPrefs();

  /* ---------- the four-step model path ---------- */
  (function(){
    var bar=document.getElementById('pstepbar'); if(!bar) return;
    var tabs=[].slice.call(bar.querySelectorAll('.ptab'));
    var panels=[].slice.call(document.querySelectorAll('#path .ppanel'));
    function go(i){
      tabs.forEach(function(t,k){ t.classList.toggle('on',k===i); t.setAttribute('aria-selected',k===i?'true':'false'); });
      panels.forEach(function(p,k){ p.classList.toggle('on',k===i); });
    }
    tabs.forEach(function(t,k){ t.addEventListener('click',function(){ go(k); }); });
    go(0);
    window.__pathGo=go;
  })();

})();
