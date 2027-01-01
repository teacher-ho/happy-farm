/* 행복 농장 공용: 픽셀 캐릭터 + 글꼴 (아이 사진·이름 없음) */
(function(){
  const base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  const FONT = 'PXFont', NS = document.currentScript && document.currentScript.dataset.ns;
  // 미니게임 저장 공간 분리 (학교 버전 기록과 섞이지 않게)
  if(NS){ try{ const sp = Storage.prototype, gi = sp.getItem, si = sp.setItem, ri = sp.removeItem, k = x => x === 'pxProfile' ? x : NS + x;
    sp.getItem = function(x){ return gi.call(this, k(x)); }; sp.setItem = function(x, v){ return si.call(this, k(x), v); }; sp.removeItem = function(x){ return ri.call(this, k(x)); }; }catch(e){} }
  try{
    const st = document.createElement('style');
    st.textContent = `@font-face{font-family:'${FONT}';src:url('${base}hyeja.ttf') format('truetype');font-display:swap}
h1,h2,h3,h4,button,.btn,.hd,title{font-family:'${FONT}','Apple SD Gothic Neo','Malgun Gothic',sans-serif!important}
img.px,canvas.px{image-rendering:pixelated;image-rendering:crisp-edges}`;
    document.head.appendChild(st);
    // 캔버스 글씨도 같은 글꼴로
    const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'font');
    if(d && d.set) Object.defineProperty(CanvasRenderingContext2D.prototype, 'font', {configurable:true, get(){ return d.get.call(this); },
      set(v){ v = String(v); const big = /\b(bold|[6-9]00)\b/.test(v) || +((v.match(/(\d+(?:\.\d+)?)px/) || [])[1] || 0) >= 22; if(big && !v.includes(FONT)) v = v.replace(/(\d+(?:\.\d+)?(?:px|pt|em|rem)(?:\/\S+)?\s+)(.+)$/, `$1'${FONT}', $2`); d.set.call(this, v); }});
    if(document.fonts && document.fonts.load) document.fonts.load(`20px '${FONT}'`).catch(() => {});
  }catch(e){}

  const SKIN = ['#ffe0c2', '#f6c99f', '#e0a878', '#b97a4e'];
  const HAIR = ['#2b2b2b', '#6b4226', '#b5762f', '#e8c15a', '#d9534f', '#8e6bd6', '#4d96ff'];
  const CLOTH = ['#ff595e', '#ff924c', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff85c0', '#f8f9fa', '#343a40'];
  const OPT = {
    g:{n:'성별', v:['남자', '여자']},
    hs:{n:'머리 모양', v:['짧은머리', '뾰족머리', '단발', '양갈래', '긴머리', '뽀글머리']},
    hc:{n:'머리 색', c:HAIR}, sk:{n:'피부색', c:SKIN},
    acc:{n:'꾸미기', v:['없음', '안경', '모자', '리본', '왕관']},
    top:{n:'옷 색', c:CLOTH}, bot:{n:'바지·치마 색', c:CLOTH}, sh:{n:'신발 색', c:CLOTH}
  };
  const DEF = {g:0, hs:0, hc:0, sk:0, acc:0, top:4, bot:8, sh:0};
  const fix = c => { const o = {...DEF, ...(c || {})}; for(const k in OPT){ const n = (OPT[k].v || OPT[k].c).length; o[k] = Math.max(0, Math.min(n - 1, o[k] | 0)); } return o; };

  // 16 x 24 픽셀 캐릭터
  function draw(g, cfg, x, y, s, frame, expr){
    const c = fix(cfg), P = (px, py, w, h, col) => { g.fillStyle = col; g.fillRect(x + px*s, y + py*s, w*s, h*s); };
    const sk = SKIN[c.sk], hc = HAIR[c.hc], top = CLOTH[c.top], bot = CLOTH[c.bot], sh = CLOTH[c.sh], dark = 'rgba(0,0,0,.22)';
    // 긴 머리(뒤)
    if(c.hs === 4) P(3, 3, 10, 11, hc);
    if(c.hs === 3){ P(1, 5, 3, 6, hc); P(12, 5, 3, 6, hc); }
    // 얼굴
    P(4, 3, 8, 8, sk); P(3, 5, 1, 3, sk); P(12, 5, 1, 3, sk);
    // 머리카락(앞)
    if(c.hs === 0){ P(4, 1, 8, 3, hc); P(3, 2, 1, 3, hc); P(12, 2, 1, 3, hc); }
    if(c.hs === 1){ P(4, 1, 8, 3, hc); P(5, 0, 1, 1, hc); P(8, 0, 1, 1, hc); P(10, 0, 1, 1, hc); P(3, 2, 1, 2, hc); P(12, 2, 1, 2, hc); }
    if(c.hs === 2){ P(3, 1, 10, 3, hc); P(3, 4, 1, 5, hc); P(12, 4, 1, 5, hc); }
    if(c.hs === 3){ P(4, 1, 8, 3, hc); P(3, 2, 1, 3, hc); P(12, 2, 1, 3, hc); }
    if(c.hs === 4){ P(3, 1, 10, 3, hc); P(3, 4, 1, 6, hc); P(12, 4, 1, 6, hc); }
    if(c.hs === 5){ P(3, 0, 10, 4, hc); P(2, 2, 1, 4, hc); P(13, 2, 1, 4, hc); P(4, 4, 1, 1, hc); P(11, 4, 1, 1, hc); }
    // 눈·볼·입
    P(6, 6, 1, 2, '#222'); P(9, 6, 1, 2, '#222');
    if(c.g === 1){ P(5, 8, 1, 1, '#ff9aa2'); P(10, 8, 1, 1, '#ff9aa2'); }
    if(expr === 1){ P(6, 8, 4, 3, '#7a1f1f'); P(7, 10, 2, 1, '#ff6b6b'); }
    else if(expr === 2){ P(6, 9, 4, 1, '#c0392b'); P(5, 8, 1, 1, '#f5a3a3'); P(10, 8, 1, 1, '#f5a3a3'); }
    else if(expr === 3){ P(6, 9, 1, 1, '#c0392b'); P(7, 10, 2, 1, '#c0392b'); P(9, 9, 1, 1, '#c0392b'); P(5, 6, 1, 1, sk); P(10, 6, 1, 1, sk); }
    else P(7, 9, 2, 1, '#c0392b');
    // 꾸미기
    if(c.acc === 1){ P(5, 6, 3, 1, '#333'); P(8, 6, 3, 1, '#333'); P(5, 7, 1, 1, '#333'); P(7, 7, 1, 1, '#333'); P(8, 7, 1, 1, '#333'); P(10, 7, 1, 1, '#333'); }
    if(c.acc === 2){ P(3, 0, 10, 2, top); P(3, 2, 11, 1, top); P(3, 2, 11, 1, dark); }
    if(c.acc === 3){ P(10, 0, 2, 2, '#ff4d8d'); P(13, 0, 2, 2, '#ff4d8d'); P(12, 1, 1, 1, '#c2185b'); }
    if(c.acc === 4){ P(5, -1, 6, 2, '#ffd43b'); P(5, -2, 1, 1, '#ffd43b'); P(7, -2, 2, 1, '#ffd43b'); P(10, -2, 1, 1, '#ffd43b'); P(7, 0, 2, 1, '#e03131'); }
    // 목·몸
    P(7, 11, 2, 1, sk);
    P(4, 12, 8, 7, top); P(4, 12, 8, 1, dark);
    const sw = frame === 1 ? 1 : frame === 2 ? -1 : 0;
    P(2, 13 + sw, 2, 5, top); P(12, 13 - sw, 2, 5, top); P(2, 18 + sw, 2, 1, sk); P(12, 18 - sw, 2, 1, sk);
    // 아래
    if(c.g === 1){ P(3, 18, 10, 3, bot); P(5, 21, 2, 1, sk); P(9, 21, 2, 1, sk); }
    else { P(4, 18, 8, 2, bot); P(4, 20, 3, 2 + (frame === 1 ? -1 : 0), bot); P(9, 20, 3, 2 + (frame === 2 ? -1 : 0), bot); }
    P(4, 22 + (frame === 1 ? -1 : 0), 3, 2, sh); P(9, 22 + (frame === 2 ? -1 : 0), 3, 2, sh);
  }

  const cache = {};
  function faceSrc(cfg, bg, expr){ const key = JSON.stringify(fix(cfg)) + (bg || '') + (expr || ''); if(cache[key]) return cache[key];
    const cv = document.createElement('canvas'); cv.width = cv.height = 160; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
    if(bg){ g.fillStyle = bg; g.beginPath(); g.arc(80, 80, 79, 0, 7); g.fill(); }
    draw(g, cfg, 80 - 8*9, 80 - 7.5*9 + 6, 9, 0, expr); return cache[key] = cv.toDataURL(); }
  function bodySrc(cfg, s){ s = s || 6; const cv = document.createElement('canvas'); cv.width = 16*s; cv.height = 26*s; const g = cv.getContext('2d'); draw(g, cfg, 0, 2*s, s, 0); return cv.toDataURL(); }

  const PRESET = [
    ['별빛', {g:1, hs:3, hc:1, sk:0, acc:3, top:6, bot:4, sh:7}], ['하늘', {g:0, hs:0, hc:0, sk:1, acc:0, top:4, bot:8, sh:0}],
    ['구름', {g:1, hs:2, hc:0, sk:0, acc:0, top:7, bot:5, sh:6}], ['바다', {g:0, hs:1, hc:6, sk:1, acc:2, top:3, bot:4, sh:7}],
    ['햇살', {g:1, hs:4, hc:3, sk:0, acc:0, top:2, bot:0, sh:0}], ['초롱', {g:0, hs:5, hc:1, sk:2, acc:1, top:0, bot:8, sh:8}],
    ['보리', {g:0, hs:0, hc:2, sk:1, acc:0, top:1, bot:4, sh:0}], ['단비', {g:1, hs:3, hc:0, sk:1, acc:0, top:4, bot:6, sh:7}],
    ['콩콩', {g:0, hs:1, hc:0, sk:3, acc:0, top:5, bot:8, sh:2}], ['달님', {g:1, hs:2, hc:5, sk:0, acc:4, top:5, bot:7, sh:5}],
    ['새싹', {g:0, hs:0, hc:1, sk:0, acc:2, top:3, bot:1, sh:3}], ['솔방울', {g:1, hs:5, hc:4, sk:2, acc:0, top:8, bot:2, sh:1}]];
  const KEY = 'pxProfile';
  const load = () => { try{ const p = JSON.parse(localStorage.getItem(KEY) || 'null'); return p && p.cfg ? {name:String(p.name || '').slice(0, 8), cfg:fix(p.cfg)} : null; }catch(e){ return null; } };
  const save = p => { try{ localStorage.setItem(KEY, JSON.stringify({name:String(p.name || '').slice(0, 8), cfg:fix(p.cfg)})); }catch(e){} };
  // 게임용 캐릭터 목록: 0번 = 내 캐릭터, 나머지 = 기본 캐릭터
  function roster(n){ const me = load(), L = PRESET.map(([name, cfg]) => ({name, cfg}));
    if(me) L.unshift({name:me.name || '나', cfg:me.cfg, me:true}); return L.slice(0, n || L.length); }

  function editor(onDone, opt){ opt = opt || {}; const cur = load() || {name:'', cfg:{...PRESET[Math.floor(Math.random()*PRESET.length)][1]}}; let cfg = fix(cur.cfg);
    const ov = document.createElement('div'); ov.id = 'pxEd';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(30,20,10,.55);display:flex;align-items:center;justify-content:center;padding:10px';
    ov.innerHTML = `<div style="background:#fff8ec;border:5px solid #5a3d1e;border-radius:20px;max-width:620px;width:100%;max-height:96vh;overflow:auto;padding:14px;color:#5a3d1e;box-shadow:0 8px 0 #5a3d1e">
      <div style="font-size:24px;text-align:center;margin-bottom:8px">🧑‍🎨 나의 캐릭터 만들기</div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start;justify-content:center">
        <div style="text-align:center"><canvas id="pxPrev" class="px" width="128" height="208" style="background:#cfe8ff;border:4px solid #5a3d1e;border-radius:14px"></canvas>
          <div><input id="pxName" maxlength="8" placeholder="별명 (진짜 이름 X)" style="width:150px;margin-top:8px;font-size:17px;padding:6px;border:3px solid #5a3d1e;border-radius:10px;text-align:center"></div>
          <div style="font-size:12px;margin-top:4px;color:#a0522d">진짜 이름 말고 별명을 써요!</div>
          <button id="pxRnd" style="margin-top:6px;font-size:15px;border:3px solid #5a3d1e;border-radius:10px;background:#fff;padding:4px 10px;cursor:pointer">🎲 아무거나</button></div>
        <div id="pxOpt" style="flex:1;min-width:250px"></div></div>
      <div style="text-align:center;margin-top:12px"><button id="pxOk" style="font-size:22px;border:4px solid #5a3d1e;border-radius:14px;background:#8ac926;color:#fff;padding:8px 26px;cursor:pointer;box-shadow:0 4px 0 #5a3d1e">✔ 이대로 시작!</button>
      ${opt.cancel ? '<button id="pxNo" style="font-size:18px;border:4px solid #5a3d1e;border-radius:14px;background:#fff;padding:6px 16px;margin-left:6px;cursor:pointer">닫기</button>' : ''}</div></div>`;
    document.body.appendChild(ov); const $ = id => ov.querySelector('#' + id); $('pxName').value = cur.name || '';
    const render = () => { const g = $('pxPrev').getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 128, 208); draw(g, cfg, 0, 12, 8, 0);
      $('pxOpt').innerHTML = Object.entries(OPT).map(([k, o]) => `<div style="margin:4px 0"><div style="font-size:14px">${o.n}</div><div style="display:flex;flex-wrap:wrap;gap:4px">${(o.v || o.c).map((v, i) => o.c
        ? `<button data-k="${k}" data-i="${i}" style="width:30px;height:30px;border-radius:8px;border:${cfg[k] === i ? '4px solid #5a3d1e' : '2px solid #c9a97e'};background:${v};cursor:pointer"></button>`
        : `<button data-k="${k}" data-i="${i}" style="font-size:13px;padding:3px 8px;border-radius:8px;border:3px solid ${cfg[k] === i ? '#5a3d1e' : '#e0cba8'};background:${cfg[k] === i ? '#ffca3a' : '#fff'};color:#5a3d1e;cursor:pointer">${v}</button>`).join('')}</div></div>`).join('');
      $('pxOpt').querySelectorAll('[data-k]').forEach(b => b.onclick = () => { cfg[b.dataset.k] = +b.dataset.i; render(); }); };
    render();
    $('pxRnd').onclick = () => { for(const k in OPT) cfg[k] = Math.floor(Math.random()*(OPT[k].v || OPT[k].c).length); render(); };
    $('pxName').onkeydown = e => e.stopPropagation();
    $('pxOk').onclick = () => { const name = ($('pxName').value || '').replace(/[<>]/g, '').trim().slice(0, 8); if(!name){ $('pxName').focus(); $('pxName').style.borderColor = '#e03131'; return; }
      const p = {name, cfg}; save(p); ov.remove(); if(onDone) onDone(p); };
    if($('pxNo')) $('pxNo').onclick = () => ov.remove(); }

  window.HFPX = {draw, faceSrc, bodySrc, fix, OPT, PRESET, load, save, roster, editor, FONT,
    faceSrcs:n => roster(n).map(r => faceSrc(r.cfg)), names:n => roster(n).map(r => r.name),
    home:(document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '') + 'farm_home.html'};
})();
