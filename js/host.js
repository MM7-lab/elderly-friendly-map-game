(() => {
  const bc = new BroadcastChannel('efmap'), $ = id => document.getElementById(id);
  let S = null, last = 0, sig = '';
  const send = (a, v) => bc.postMessage({ a, v }), byId = id => LOCATIONS.find(l => l.id === id);
  const b = (a, t, v = '', c = '', d = false) => `<button type="button" class="${c}" data-a="${a}" data-v="${v}" ${d ? 'disabled' : ''}>${t}</button>`;
  const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`, mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  function picks(s) {
    if (S.over && S.over.t === 'duel') return S.over.ids.map((id, i) => b('win', `${i + 1}. ${byId(id).name} 多人`, id, 'go')).join('') + b('lot', '平手抽籤') + b('close', '再傾下');
    if (S.over && S.over.t === 'done') return b('next', '睇成果', '', 'go') + b('close', '繼續改造');
    if (S.over && S.over.t === 'fixed') return b('close', '繼續', '', 'go');
    if (S.saved) return b('resume', '繼續上次進度', '', 'go') + b('restart', '重新開始');
    if (s.type === 'quiz') return GAME.quiz.options.map((o, i) => b('quiz', `${i + 1}. ${o}`, i, '', S.quiz !== null)).join('');
    if (s.type === 'find') return byId(s.loc).issues.map((q, i) => b('spot', `${i + 1}. ${q.d}`, i, '', (S.found[s.loc] || []).includes(i))).join('');
    if (s.type === 'invest') return LOCATIONS.map((l, i) => b('node', `${i + 1}. ${l.name}（${l.cost}）`, l.id, S.sel.includes(l.id) ? 'sel' : '', S.fixed.includes(l.id) || l.cost > S.left)).join('') + (S.sel.length === 1 ? b('buy', '直接改善', S.sel[0], 'go') : '') + (S.sel.length === 2 ? b('duel', '二選一投票', '', 'go') : '') + b('undo', '取消上一個改善', '', '', !S.fixed.length);
    if (s.type === 'result') return b('compare', '改造前／後');
    if (s.type === 'reflect') return GAME.reflect.map((q, i) => b('pick', `問題 ${i + 1}`, i, S.pick === i ? 'sel' : '')).join('');
    return '';
  }
  function draw() {
    const s = STEPS[S.step], h = s.host, l = s.loc && byId(s.loc), nx = STEPS[S.step + 1], pk = picks(s);
    $('name').textContent = `${S.step + 1}／${STEPS.length}　${s.name}`;
    $('main').innerHTML = `<div class="box say"><h2>照讀</h2>${h.open}</div><div class="box"><h2>追問</h2>${li(h.follow)}</div>` + (l ? `<div class="box"><h2>參考答案</h2>${li(l.issues.map(q => `${q.d} → <b>${q.n}</b>`))}改善：${l.fixes.join('、')}</div><div class="box"><h2>冷場或答得太短</h2>${h.short}<h2 style="margin-top:10px">答得唔啱點接</h2>${h.wrong}</div><div class="box"><h2>過場</h2>${h.bridge}</div>` : `<div class="box"><h2>帶領提示</h2>${h.tip}</div>`);
    $('side').innerHTML = `<div class="box"><div class="ctl">${b('prev', '← 返回')}${b('next', '下一步 →', '', 'go')}</div></div>${pk ? `<div class="box"><h2>呢一步嘅操作${s.type === 'invest' ? `（剩 ${S.left} 個幣）` : ''}</h2><div class="ctl">${pk}</div></div>` : ''}<div class="box"><h2>工具</h2><div class="ctl">${b('vote', '舉手倒數')}${b('quick', S.quick ? '取消趕時間' : '趕時間（只玩 3 個地點）', '', S.quick ? 'sel' : '')}<select id="jump" aria-label="跳去">${STEPS.map((x, i) => `<option value="${i}" ${i === S.step ? 'selected' : ''}>${i + 1}. ${x.name}</option>`).join('')}</select></div></div><div class="box"><h2>下一步</h2>${nx ? nx.name : '接落小組分享環節'}</div>`;
  }
  bc.onmessage = e => { if (!e.data || !e.data.state) return; S = e.data.state; last = Date.now(); const n = JSON.stringify(S); if (n !== sig) { sig = n; draw(); } };
  function tick() {
    bc.postMessage({ hello: 1 }); $('link').className = 'link' + (Date.now() - last < 3500 ? ' ok' : ''); if (!S) return;
    const now = Date.now(), sec = STEPS[S.step].sec, u = Math.max(0, Math.floor((now - S.stepStart) / 1000)), all = S.start ? Math.max(0, Math.floor((now - S.start) / 1000)) : 0;
    $('t1').textContent = sec ? `呢段 ${mmss(u)}／${mmss(sec)}` : '未開始計時'; $('t1').className = 'clock' + (sec && u > sec ? ' late' : sec && u > sec * .8 ? ' warn' : '');
    $('t2').textContent = `總計 ${mmss(all)}／10:00`; $('t2').className = 'clock' + (all > 600 ? ' late' : all > 510 ? ' warn' : '');
  }
  document.addEventListener('click', e => { const x = e.target.closest('[data-a]'); if (x) send(x.dataset.a, x.dataset.v); });
  document.addEventListener('change', e => { if (e.target.id === 'jump') send('jump', e.target.value); });
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.tagName === 'SELECT' || e.key === 'Tab' || e.key.toLowerCase() === 'f') return; if (e.key === 'Enter' && e.target.tagName === 'BUTTON') return; if ([' ', 'PageDown', 'PageUp'].includes(e.key)) e.preventDefault(); bc.postMessage({ key: e.key }); });
  addEventListener('keyup', e => { if (e.key === ' ') e.preventDefault(); });
  setInterval(tick, 1000); tick();
})();
