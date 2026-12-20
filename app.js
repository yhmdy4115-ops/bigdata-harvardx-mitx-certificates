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

  /* ================= the game ================= */
  const SP = window.STUDENT_POOL || {};
  const ALL = SP.students || [];
  const POOL = ALL.filter(s => !s.split || s.split === 'test');
  const SEATS = 5, BUDGET = 1000, OPEN_COST = 250, MAX_OPEN = 4, PER_ROUND = 12, TARGET = 10;
  const S = {
    cards: [], picks: { player: new Set(), model: new Set() }, opened: new Set(),
    points: BUDGET, locked: false, last: null,
    names: { a: '', b: '' }, started: false, turn: 1, used: new Set(),
    totals: { p1: 0, p2: 0, m: 0 }, over: false
  };

  const cardsBox = $('#cards'), resultBox = $('#result');
  const hp = $('#hud-points'), ho = $('#hud-opens'), lockBtn = $('#btn-lock');
  const nextBtn = $('#btn-next'), finalBtn = $('#btn-final');
  const shuffle = arr => { const r = arr.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  const keyOf = turn => (turn === 2 ? 'p2' : 'p1');
  const nameOf = k => ((S.names[k === 'p2' ? 'b' : 'a'] || '').trim()) || t(k === 'p2' ? 'player.2' : 'player.1');
  const curKey = () => keyOf(S.turn);
  const curName = () => nameOf(curKey());

  /* بورد جديد: 12 كارت من الـtest split، ومفيش كارت بيتكرر بين البوردين */
  function dealBoard() {
    const avail = POOL.filter(s => !S.used.has(s.id));
    const certs = avail.filter(s => s.certified);
    const nonc = avail.filter(s => !s.certified);
    const take = arr => arr.splice(Math.floor(Math.random() * arr.length), 1)[0];
    const k = 4 + Math.floor(Math.random() * 2);
    const picked = [];
    for (let i = 0; i < k && certs.length; i++) picked.push(take(certs));
    while (picked.length < Math.min(PER_ROUND, avail.length) && (nonc.length || certs.length)) {
      picked.push(take(nonc.length ? nonc : certs));
    }
    picked.forEach(c => S.used.add(c.id));
    return picked;
  }

  function newBoard() {
    S.cards = shuffle(dealBoard()).map((c, i) => Object.assign({}, c, { no: i + 1 }));
    S.picks = { player: new Set(), model: new Set() };
    S.opened = new Set(); S.points = BUDGET; S.locked = false; S.last = null;
    if (resultBox) { resultBox.classList.remove('show'); resultBox.innerHTML = ''; }
    if (nextBtn) nextBtn.hidden = true;
    if (finalBtn) finalBtn.hidden = true;
    renderWinner(); renderMatch();
    S.animate = true;
    renderCards();
    S.animate = false;
  }

  /* الموديل بيقرا بيانات الـ12 كلهم بـpB */
  const modelScore = c => (c.pB != null ? c.pB : (c.pA || 0));
  const modelPicks = () => S.cards.slice().sort((a, b) => modelScore(b) - modelScore(a)).slice(0, SEATS).map(c => c.id);

  function renderCards() {
    if (!cardsBox) return;
    cardsBox.innerHTML = '';
    S.cards.forEach(c => {
      const open = S.opened.has(c.id);
      const cls = ['card'];
      if (S.picks.player.has(c.id)) cls.push('inGuest');
      if (S.locked && S.picks.model.has(c.id)) cls.push('inModel');
      const card = el('article', cls.join(' '));
      card.dataset.id = c.id;
      if (S.animate) { card.style.animation = 'cardin .45s cubic-bezier(.2,.7,.2,1) both'; card.style.animationDelay = (S.cards.indexOf(c) * 25) + 'ms'; }
      const showNums = open || S.locked;
      const eng = (k, v) => '<div><span>' + k + '</span><b>' + (showNums ? fmt(v) : '•••') + '</b></div>';
      const badges = [];
      if (S.picks.player.has(c.id)) badges.push('<span class="bdg guest">' + curName() + '</span>');
      if (S.locked && S.picks.model.has(c.id)) badges.push('<span class="bdg model">' + t('res.model') + '</span>');
      card.innerHTML =
        '<div class="ctop"><span class="cdot"></span><span class="cname ltr">' + c.country + '</span><span style="margin-inline-start:auto;color:var(--dim2);font-family:var(--f-mono);font-size:.7rem">#' + c.no + '</span></div>' +
        '<div class="meta"><div><i>' + t('card.loe') + ':</i> <span class="ltr">' + c.loe + '</span></div><div><i>' + t('card.born') + ':</i> <span class="num">' + c.yob + '</span> · <span class="ltr">' + c.gender + '</span></div></div>' +
        '<div class="eng">' + eng(t('card.days'), c.ndays) + eng(t('card.chapters'), c.nchapters) + eng(t('card.videos'), c.nplay) + eng(t('card.events'), c.nevents) + '</div>' +
        '<div class="course">' + c.course + '</div>' +
        (badges.length ? '<div class="badges">' + badges.join('') + '</div>' : '') +
        (!open && !S.locked ? '<button class="btn small revealbtn">' + t('card.open') + '</button>' : '') +
        (S.locked ? '<div class="cert ' + (c.certified ? 'yes' : 'no') + '">' + t(c.certified ? 'card.cert' : 'card.nocert') + '</div>' : '') +
        (S.locked && c.certified ? '<div class="hit"></div>' : '');
      const rb = card.querySelector('.revealbtn');
      if (rb) rb.addEventListener('click', ev => { ev.stopPropagation(); openCard(c.id); });
      card.addEventListener('click', () => { if (!S.locked) togglePick(c.id); });
      cardsBox.appendChild(card);
    });
    if (hp) hp.textContent = fmt(S.points);
    if (ho) ho.textContent = S.opened.size + '/' + MAX_OPEN;
    if (lockBtn) {
      lockBtn.disabled = S.locked || S.picks.player.size !== SEATS;
      lockBtn.innerHTML = t(S.locked ? 'btn.locked' : 'btn.lock');
    }
    const ph = $('#pool-ph');
    if (ph) ph.innerHTML = (SP.placeholder || (D.game && D.game.pool_placeholder)) ? '<span class="tag warn">' + t('ph.pool') + '</span>' : '';
  }

  function openCard(id) {
    if (S.locked || S.opened.has(id)) return;
    if (S.opened.size >= MAX_OPEN || S.points < OPEN_COST) return;
    S.opened.add(id); S.points -= OPEN_COST; renderCards();
  }
  function togglePick(id) {
    const set = S.picks.player;
    if (set.has(id)) set.delete(id);
    else if (set.size < SEATS) set.add(id);
    else return;
    renderCards();
  }

  /* ---------- شريط الماتش: ٣ نتايج ---------- */
  function renderMatch() {
    const p1 = $('#tot-p1'), p2 = $('#tot-p2'), mm = $('#tot-m');
    const l1 = $('#lbl-p1'), l2 = $('#lbl-p2');
    const tg = $('#match-target'), tn = $('#match-turn'), ht = $('#hud-turn');
    if (p1) p1.textContent = S.totals.p1;
    if (p2) p2.textContent = S.totals.p2;
    if (mm) mm.textContent = S.totals.m;
    if (l1) l1.textContent = nameOf('p1');
    if (l2) l2.textContent = nameOf('p2');
    if (tg) tg.textContent = t('match.target');
    if (tn) tn.textContent = S.turn;
    if (ht) ht.textContent = curName();
    const nb = $('#btn-new');
    if (nb) nb.hidden = S.over;
  }

  function winnerInfo() {
    const t1 = S.totals.p1, t2 = S.totals.p2, tm = S.totals.m;
    const top = Math.max(t1, t2, tm);
    const who = [];
    if (t1 === top) who.push('p1');
    if (t2 === top) who.push('p2');
    if (tm === top) who.push('m');
    return { top: top, who: who, tie: who.length > 1 };
  }

  function renderWinner() {
    const box = $('#winner');
    if (!box) return;
    if (!S.over) { box.classList.remove('show'); box.innerHTML = ''; return; }
    const w = winnerInfo();
    const nm = w.tie ? t('match.tie.name') : (w.who[0] === 'm' ? t('res.model') : nameOf(w.who[0]));
    box.innerHTML =
      '<div class="wtitle ' + (w.tie ? 'tie' : (w.who[0] === 'm' ? 'm' : 'g')) + '">' + (w.tie ? t('match.tie.line') : t('match.win.line', { n: nm })) + '</div>' +
      '<div class="wscore"><b class="g">' + S.totals.p1 + '</b><span class="d">·</span><b class="g2">' + S.totals.p2 + '</b><span class="d">·</span><b class="m">' + S.totals.m + '</b></div>' +
      '<div class="wline">' + t('match.final') + '</div>' +
      '<button class="btn" id="btn-newmatch" type="button">' + t('match.newmatch') + '</button>';
    box.classList.add('show');
    const nb = box.querySelector('#btn-newmatch');
    if (nb) nb.addEventListener('click', newMatch);
  }

  /* ---------- احتفال الفوز ---------- */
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
    const w = winnerInfo();
    const nm = $('#win-name'), tot = $('#win-totals'), ln = $('#win-line');
    if (nm) {
      nm.textContent = w.tie ? t('match.tie.name') : (w.who[0] === 'm' ? t('res.model') : nameOf(w.who[0]));
      nm.className = 'cname ' + (w.tie ? 'tie' : (w.who[0] === 'm' ? 'm' : 'g'));
    }
    if (tot) tot.innerHTML =
      '<div class="ct g"><span>' + nameOf('p1') + '</span><b>' + S.totals.p1 + '</b></div>' +
      '<div class="ct g2"><span>' + nameOf('p2') + '</span><b>' + S.totals.p2 + '</b></div>' +
      '<div class="ct m"><span>' + t('res.model') + '</span><b>' + S.totals.m + '</b></div>';
    if (ln) ln.textContent = t('match.final');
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

  /* ---------- اسم اللاعبين قبل الماتش ---------- */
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
    S.started = true; S.turn = 1; S.over = false;
    S.totals = { p1: 0, p2: 0, m: 0 };
    S.used = new Set();
    closeCelebration();
    showSetup(false);
    newBoard();
  }

  function newMatch() {
    S.started = false; S.over = false; S.turn = 1;
    S.totals = { p1: 0, p2: 0, m: 0 };
    S.used = new Set();
    S.names = { a: '', b: '' };
    S.cards = []; S.picks = { player: new Set(), model: new Set() }; S.opened = new Set(); S.points = BUDGET; S.locked = false; S.last = null;
    closeCelebration();
    if (resultBox) { resultBox.classList.remove('show'); resultBox.innerHTML = ''; }
    if (cardsBox) cardsBox.innerHTML = '';
    renderMatch(); renderWinner();
    showSetup(true);
  }

  /* ---------- النتيجة بعد كل بورد ---------- */
  function renderResult() {
    if (!S.last || !resultBox) return;
    const r = S.last;
    const box = (k, label, cls) => '<div class="scorebox ' + cls + (r.hits[k] === r.best ? ' win' : '') + '"><span>' + label + '</span><b class="num">' + r.hits[k] + '/' + SEATS + '</b>' +
      '<small>' + r.picksBy[k].map(n => '#' + n).join(' ') + '</small></div>';
    const legend = t('res.legend').split('|').map(x => '<span>' + x + '</span>').join('');
    const playerWon = r.hits.player > r.hits.model;
    resultBox.innerHTML =
      '<div class="scoreline">' + box('player', r.playerName, 'guest') + '<div class="vs">VS</div>' + box('model', t('res.model'), 'model') + '</div>' +
      '<div class="rmsg' + (playerWon ? ' win' : '') + '">' +
      t(playerWon ? 'res.msg.win' : 'res.msg', { n: r.n, k: MAX_OPEN, h: r.hits.model, s: SEATS, auc: r.auc }) + '</div>' +
      '<div class="legend"><span>' + t('res.random', { e: r.expected, s: SEATS, c: r.certCount, n: r.n }) + '</span></div>' +
      '<div class="legend">' + legend + '</div>';
    resultBox.classList.add('show');
  }

  function lock() {
    if (S.locked || S.picks.player.size !== SEATS) return;
    S.locked = true;
    modelPicks().forEach(id => S.picks.model.add(id));
    renderCards();
    const hits = {};
    hits.player = S.cards.filter(c => S.picks.player.has(c.id) && c.certified).length;
    hits.model = S.cards.filter(c => S.picks.model.has(c.id) && c.certified).length;
    const certCount = S.cards.filter(c => c.certified).length;
    S.totals[curKey()] += hits.player;
    S.totals.m += hits.model;
    S.last = {
      hits, certCount, n: S.cards.length, best: Math.max(hits.player, hits.model), playerName: curName(),
      expected: (certCount / S.cards.length * SEATS).toFixed(1),
      auc: (D.models && D.models.b) ? D.models.b.auc.toFixed(3) : '—',
      picksBy: {
        player: S.cards.filter(c => S.picks.player.has(c.id)).map(c => c.no),
        model: S.cards.filter(c => S.picks.model.has(c.id)).map(c => c.no)
      }
    };
    renderResult();
    renderMatch();
    if (nextBtn) nextBtn.hidden = S.turn !== 1;
    if (finalBtn) finalBtn.hidden = S.turn !== 2;
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function nextTurn() {
    if (S.turn !== 1 || !S.locked) return;
    S.turn = 2;
    newBoard();
    const h = $('#hud'); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function finishMatch() {
    if (S.turn !== 2 || !S.locked) return;
    S.over = true;
    renderWinner(); renderMatch();
    showCelebration();
  }

  if (lockBtn) lockBtn.addEventListener('click', lock);
  if (nextBtn) nextBtn.addEventListener('click', nextTurn);
  if (finalBtn) finalBtn.addEventListener('click', finishMatch);
  const newBtn = $('#btn-new');
  if (newBtn) newBtn.addEventListener('click', () => { if (!S.over && S.started) newBoard(); });
  const startBtn = $('#btn-start');
  if (startBtn) startBtn.addEventListener('click', startMatch);
  const nm2 = $('#btn-newmatch2');
  if (nm2) nm2.addEventListener('click', newMatch);
  const cl = $('#btn-closematch');
  if (cl) cl.addEventListener('click', closeCelebration);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCelebration(); });
  [$('#name-a'), $('#name-b')].forEach(inp => { if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter') startMatch(); }); });

  if (POOL.length && cardsBox) {
    showSetup(true);
    renderMatch();
  } else if (cardsBox) {
    cardsBox.innerHTML = '<div class="rmsg">' + t('ph.missing') + '</div>';
  }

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
    renderCards(); renderResult(); renderMatch(); renderWinner();
    if (window.__navScroll) window.__navScroll();
  };

  renderRow(); renderFunnel(); renderCmp(); renderModels();
  $$('.reveal').forEach(n => io.observe(n));
  $$('[data-count]').forEach(n => io.observe(n));
  window.__state = S;
  window.__newBoard = newBoard; window.__newMatch = newMatch;
  if (window.__bootPrefs) window.__bootPrefs();
})();
