(() => {
  const KEY = 'efmap-v1', stage = document.getElementById('stage');
  const byId = id => LOCATIONS.find(l => l.id === id);
  const fresh = () => ({ step: 0, found: {}, quiz: null, fixed: [], sel: [], quick: false, hint: false, compare: false, pick: null, over: null, start: 0, stepStart: Date.now() });
  let S = fresh(), saved = null, timers = [];
  try { saved = JSON.parse(localStorage.getItem(KEY)); if (!saved || !saved.step || !STEPS[saved.step]) saved = null; } catch (e) { saved = null; }
  const bc = 'BroadcastChannel' in window ? new BroadcastChannel('efmap') : null;
  const left = () => GAME.budget - S.fixed.reduce((a, id) => a + byId(id).cost, 0);
  const canAny = () => LOCATIONS.some(l => !S.fixed.includes(l.id) && l.cost <= left());
  const clearT = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (f, ms) => timers.push(setTimeout(f, ms));

  function go(n) {
    n = Math.max(0, Math.min(STEPS.length - 1, n)); clearT();
    if (n > 0 && !S.start) S.start = Date.now();
    S.step = n; S.stepStart = Date.now(); S.over = null; S.sel = []; S.compare = false;
    draw(true);
  }
  const skip = n => S.quick && STEPS[n] && STEPS[n].type === 'find' && !GAME.quick.includes(STEPS[n].loc);
  function step(d) { let n = S.step + d; while (skip(n)) n += d; go(n); }
  function next() {
    const s = STEPS[S.step];
    if (S.over) { if (S.over.t === 'count' && S.over.n > 0) return; if (S.over.t === 'done') return go(S.step + 1); if (S.over.t === 'duel') return; S.over = null; return draw(); }
    if (s.type === 'quiz' && S.quiz === null) return act('quiz', GAME.quiz.answer);
    if (s.type === 'find') { const l = byId(s.loc), f = S.found[l.id] || [], i = l.issues.findIndex((_, k) => !f.includes(k)); if (i >= 0) return act('spot', i); }
    if (s.type === 'invest' && canAny()) { S.over = { t: 'done' }; return draw(); }
    if (S.step < STEPS.length - 1) step(1);
  }
  function countdown(after) {
    clearT(); S.over = { t: 'count', n: 3 }; draw();
    [2, 1, 0].forEach((n, i) => later(() => { S.over = { t: 'count', n }; draw(); }, (i + 1) * 900));
    later(() => { S.over = after || null; draw(); }, after ? 4300 : 6500);
  }
  function act(a, v) {
    const s = STEPS[S.step];
    if (a === 'next') return next();
    if (a === 'prev') { if (S.over) { clearT(); S.over = null; return draw(); } return step(-1); }
    if (a === 'jump') return go(+v);
    if (a === 'restart') { saved = null; S = fresh(); clearT(); localStorage.removeItem(KEY); return draw(true); }
    if (a === 'resume' && saved) { const gap = Date.now() - (saved.at || Date.now()); S = Object.assign(fresh(), saved, { over: null, stepStart: Date.now() }); if (S.start) S.start += gap; saved = null; return draw(true); }
    if (a === 'full') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); return; }
    if (a === 'host') { window.open('host.html', 'efhost', 'width=1100,height=800'); return; }
    if (a === 'hint') S.hint = !S.hint;
    else if (a === 'quick') S.quick = !S.quick;
    else if (a === 'vote') return countdown();
    else if (a === 'close') { clearT(); S.over = null; }
    else if (a === 'quiz' && s.type === 'quiz' && S.quiz === null) S.quiz = +v;
    else if (a === 'spot' && s.type === 'find') { const l = byId(s.loc), f = S.found[l.id] || (S.found[l.id] = []); if (l.issues[v] && !f.includes(+v)) f.push(+v); }
    else if (a === 'node' && s.type === 'invest' && byId(v)) { const l = byId(v); if (S.fixed.includes(v) || l.cost > left()) return; S.sel = S.sel.includes(v) ? S.sel.filter(x => x !== v) : [...S.sel, v].slice(-2); }
    else if (a === 'duel' && S.sel.length === 2) return countdown({ t: 'duel', ids: S.sel.slice() });
    else if (a === 'lot' && S.over && S.over.t === 'duel') return act('win', S.over.ids[Math.floor(Math.random() * 2)]);
    else if ((a === 'win' || a === 'buy') && s.type === 'invest' && byId(v)) { if (S.fixed.includes(v) || byId(v).cost > left()) return; clearT(); S.fixed.push(v); S.sel = []; S.over = { t: 'fixed', id: v }; }
    else if (a === 'undo' && s.type === 'invest') { S.fixed.pop(); S.over = null; }
    else if (a === 'compare') S.compare = !S.compare;
    else if (a === 'pick') S.pick = S.pick === +v ? null : +v;
    else return;
    draw();
  }
  function key(k) {
    const s = STEPS[S.step], n = /^[1-9]$/.test(k) ? +k - 1 : -1;
    if ([' ', 'ArrowRight', 'PageDown', 'Enter'].includes(k)) return act('next');
    if (['ArrowLeft', 'PageUp'].includes(k)) return act('prev');
    const m = { h: 'hint', v: 'vote', f: 'full', b: 'compare', u: 'undo' }[k.toLowerCase()]; if (m) return act(m);
    if (k === 'Escape') return act('close');
    if (n < 0) return;
    if (S.over && S.over.t === 'duel') { if (n < 2) act('win', S.over.ids[n]); return; }
    if (S.over) return;
    if (s.type === 'quiz' && n < 4) act('quiz', n); else if (s.type === 'find') act('spot', n);
    else if (s.type === 'invest' && LOCATIONS[n]) act('node', LOCATIONS[n].id); else if (s.type === 'reflect' && n < GAME.reflect.length) act('pick', n);
  }

  const btn = (a, label, cls = '', v = '', dis = false) => `<button type="button" class="${cls}" data-a="${a}" data-v="${v}" ${dis ? 'disabled' : ''}>${label}</button>`;
  const coin = n => `<span class="coin">${n}</span>`;
  const board = GAME.images.board ? `<img class="board" src="${GAME.images.board}" alt="">` : `<svg class="board" viewBox="0 0 1600 824" preserveAspectRatio="none"><rect width="1600" height="824" fill="#cfe6c8"/><g fill="none" stroke-linecap="round"><g stroke="#fff" stroke-width="64"><path d="M250 150H1350V575H250Z M250 150L800 372L1350 150M250 575L800 372L1350 575M800 105V640"/></g><g stroke="#8b979c" stroke-width="50"><path d="M250 150H1350V575H250Z M250 150L800 372L1350 150M250 575L800 372L1350 575M800 105V640"/></g><path stroke="#fff" stroke-width="4" stroke-dasharray="20 18" d="M250 150H1350V575H250Z M250 150L800 372L1350 150M250 575L800 372L1350 575"/></g>${[[90, 350, 1], [170, 400, .8], [1500, 380, 1], [1440, 330, .8], [520, 770, .8], [1090, 770, .9], [530, 95, .7], [1080, 90, .7]].map(a => Art.tree(...a)).join('')}</svg>`;
  function nodes(live) {
    return LOCATIONS.map((l, i) => { const fx = S.fixed.includes(l.id) && !S.compare, poor = live && !S.fixed.includes(l.id) && l.cost > left();
      return `<button type="button" class="node ${fx ? 'fix' : 'off'} ${S.sel.includes(l.id) ? 'sel' : ''} ${poor ? 'poor' : ''}" style="left:${l.map[0]}px;top:${l.map[1]}px" ${live ? `data-a="node" data-v="${l.id}"` : 'tabindex="-1"'}><svg viewBox="0 55 800 414" preserveAspectRatio="xMidYMid slice">${Art.inner(l.id, fx)}</svg><span class="cap">${fx ? '✓' : i + 1 + '.'} ${l.name} ${live && !fx ? coin(l.cost) : ''}</span></button>`; }).join('');
  }
  const V = {
    title: () => `<div class="screen cover">${GAME.images.cover ? `<img class="bg" src="${GAME.images.cover}" alt="">` : `<svg class="bg" viewBox="0 0 1600 824" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="824" fill="#d5edf0"/><rect y="640" width="1600" height="184" fill="#a9d3a5"/>${[[1010, 150, '#f3b99a'], [1190, 80, '#a8d8c0'], [1380, 180, '#f5d587']].map(([x, y, f]) => `<rect x="${x}" y="${y}" width="160" height="${660 - y}" fill="${f}" rx="6"/>` + Array.from({ length: 48 }, (_, i) => `<rect x="${x + 17 + (i % 4) * 34}" y="${y + 24 + Math.floor(i / 4) * 40}" width="20" height="22" fill="#fff" opacity=".8"/>`).filter((_, i) => y + 50 + Math.floor(i / 4) * 40 < 650).join('')).join('')}${Art.tree(980, 690, 1.2)}${Art.tree(1550, 700, 1.4)}${Art.elder(1160, 780, 1.55, true)}${Art.elder(1300, 790, 1.5, true, { top: '#5f7fb0' })}${Art.helper(1430, 785, 1.45)}</svg>`}<div class="box"><h1>長者友善<br>社區改造隊</h1><p>行勻藍田七個地點，搵出長者嘅困難，再用有限資源改造社區！</p><div class="row">${saved ? btn('resume', '繼續上次進度', 'big') + btn('restart', '重新開始', 'alt') : btn('next', '出發！', 'big')}${btn('host', '打開主持畫面', 'alt')}${btn('full', '全螢幕', 'alt')}</div></div></div>`,
    good: () => `<div class="screen center">${GAME.images.cover ? `<svg class="people" width="700" height="364" viewBox="950 468 640 333" preserveAspectRatio="xMidYMid slice"><image href="${GAME.images.cover}" width="1600" height="824"/></svg>` : `<svg width="640" height="300" viewBox="0 0 640 300">${Art.elder(210, 292, 1.45, true)}${Art.helper(400, 292, 1.45)}</svg>`}<h2>${GAME.goodQuestion}</h2><p>舉手講一個你見過嘅地方或者設施</p></div>`,
    quiz: () => { const q = GAME.quiz, d = S.quiz !== null; return `<div class="screen center"><h2>${q.q}</h2><div class="opts">${q.options.map((o, i) => btn('quiz', `<em>${i + 1}</em>${o}`, d ? (i === q.answer ? 'yes' : 'no') : '', i)).join('')}</div>${d ? `<p><b>${S.quiz === q.answer ? '估中喇！' : '原來係……'}${q.explain}</b><br><small>${q.source}</small></p>` : '<p>舉手投票！</p>'}</div>`; },
    find: s => { const l = byId(s.loc), f = S.found[l.id] || [], all = f.length === l.issues.length;
      return `<div class="screen find"><div class="pic">${Art.scene(l.id, false)}${l.issues.map((q, i) => `<button type="button" class="spot ${f.includes(i) ? 'hit' : ''}" style="left:${q.x / 800 * 950}px;top:${q.y / 500 * 594}px" data-a="spot" data-v="${i}" aria-label="困難 ${i + 1}">${f.includes(i) ? '!' : i + 1}</button>`).join('')}<p class="ask">${all ? '你哋搵齊喇！陣間諗下點樣改善。' : '長者經過呢度時，可能會遇到咩困難？'}</p><p class="eg">圖中困難係教案例子，唔代表呢個地方嘅現況。</p></div><div><div class="plate"><b>${l.name}</b><span>${l.en}</span></div><div class="cards">${l.issues.map((q, i) => f.includes(i) ? `<div class="card"><b>困難：</b>${q.d}<div class="need">需要：${q.n}</div></div>` : `<div class="card q">？</div>`).join('')}</div></div></div>`; },
    brief: () => `<div class="screen center"><h2>我哋只有 ${GAME.budget} 個資源幣</h2><div class="row">${Array.from({ length: GAME.budget }, () => '<span class="coin" style="min-width:84px;height:84px;font-size:40px">$</span>').join('')}</div><p style="font-size:42px">全部改善要 ${LOCATIONS.reduce((a, l) => a + l.cost, 0)} 個，唔夠用！<br><b>邊度應該優先改善？點解？</b></p><p>冇標準答案，最緊要講得出理由。</p></div>`,
    invest: () => { const a = S.sel.map(byId), m = left();
      return `<div class="screen map">${board}${nodes(true)}<div class="purse">剩餘資源幣<strong>${m}</strong></div><div class="panel">${!canAny() ? '<b>資源幣用得差唔多喇！</b>' + btn('next', '睇成果') : a.length === 0 ? '<b>提名地點</b><br>揀一個或者兩個地點' : a.length === 1 ? `<b>${a[0].fix}</b><br>${a[0].fixes.join('、')}` + btn('buy', `改善（${a[0].cost} 個幣）`, '', a[0].id) : `<b>${a[0].name}</b><br>定係<br><b>${a[1].name}</b>？` + btn('duel', '二選一投票')}${S.fixed.length ? btn('undo', '取消上一個改善', 'sub') : ''}</div><div class="foot">${GAME.note}</div></div>`; },
    result: () => `<div class="screen map result">${board}${nodes(false)}<div class="purse">改善咗<strong>${S.fixed.length}／${LOCATIONS.length}</strong>個地點</div><div class="panel"><b>${S.compare ? '改造前' : '改造後'}</b>${btn('compare', S.compare ? '睇改造後' : '睇改造前')}<div style="margin-top:9px">${S.fixed.length < 7 ? '未改善嘅地方，仲可以點幫長者？' : '全部改善晒！'}</div></div><div class="foot">${GAME.note}</div></div>`,
    reflect: () => `<div class="screen reflect"><h2>傾一傾，再同大家分享</h2><div class="qs ${S.pick !== null ? 'pick' : ''}">${GAME.reflect.map((q, i) => btn('pick', `<span class="num">${i + 1}</span><span>${q}</span>`, S.pick === i ? 'sel' : '', i)).join('')}</div></div>`
  };
  function over() {
    const o = S.over; if (!o) return '';
    if (o.t === 'count') return `<div class="over"><h2>諗好未？</h2><div class="count ${o.n ? '' : 'raise'}">${o.n || '舉手！'}</div></div>`;
    if (o.t === 'done') return `<div class="over"><h2>仲有 ${left()} 個資源幣，去睇成果？</h2><div class="row">${btn('next', '睇成果', 'big')}${btn('close', '繼續改造', 'alt" style="color:#1d3142')}</div></div>`;
    if (o.t === 'duel') return `<div class="over"><h2>邊個應該優先？舉手！</h2><div class="duel">${o.ids.map((id, i) => { const l = byId(id); return btn('win', `${Art.scene(id, false)}<b>${i + 1}. ${l.name}</b>${l.fix}　${coin(l.cost)}`, '', id); }).join('')}</div><div class="row">${btn('lot', '平手？抽籤', 'big')}${btn('close', '再傾下', 'alt" style="color:#1d3142')}</div></div>`;
    const l = byId(o.id); return `<div class="over"><h2>${l.name}改善咗喇！</h2><div style="width:800px">${Art.scene(l.id, true)}</div><h2 style="font-size:36px">${l.fixes.join('、')}</h2>${btn('close', '繼續', 'big')}</div>`;
  }
  function hint() { const h = STEPS[S.step].host; return S.hint ? `<div class="hint"><b>講：</b>${h.open}<br><b>追問：</b>${h.follow.join('／')}</div>` : ''; }
  function draw(enter) {
    const s = STEPS[S.step], a = document.activeElement, f = a && a.dataset ? [a.dataset.a, a.dataset.v] : null;
    stage.className = enter ? 'enter' : '';
    stage.innerHTML = V[s.type](s) + hint() + `<nav class="bar">${btn('prev', '← 返回', '', '', S.step === 0)}<div class="dots">${STEPS.map((x, i) => `<i class="${i === S.step ? 'on' : i < S.step ? 'done' : ''}" title="${x.name}"></i>`).join('')}</div>${S.step ? btn('vote', '舉手倒數') : ''}${S.step < STEPS.length - 1 ? btn('next', '下一步 →', 'go') : btn('restart', '再玩一次', 'go')}</nav>` + over();
    if (f && f[0]) { const e = [...stage.querySelectorAll('[data-a]')].find(b => b.dataset.a === f[0] && b.dataset.v === f[1]); if (e) e.focus({ preventScroll: true }); }
    if (S.step) try { localStorage.setItem(KEY, JSON.stringify(Object.assign({}, S, { over: null, at: Date.now() }))); } catch (e) { /* 私隱模式 */ }
    share();
  }
  function share() { if (bc) bc.postMessage({ state: Object.assign({}, S, { left: left(), saved: !!saved && S.step === 0 }) }); }
  if (bc) bc.onmessage = e => { const d = e.data || {}; if (d.hello) share(); else if (d.key) key(d.key); else if (d.a) act(d.a, d.v); };
  stage.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) act(b.dataset.a, b.dataset.v); });
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return; const b = e.target.closest && e.target.closest('button'); if (e.key === 'Enter' && b) return; if (e.key === ' ') e.preventDefault(); if (e.key !== 'Tab') key(e.key); });
  addEventListener('keyup', e => { if (e.key === ' ') e.preventDefault(); });
  function fit() { const k = Math.min(innerWidth / 1600, innerHeight / 900); stage.style.transform = `translate(${(innerWidth - 1600 * k) / 2}px,${(innerHeight - 900 * k) / 2}px) scale(${k})`; }
  addEventListener('resize', fit); fit(); draw(true);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
