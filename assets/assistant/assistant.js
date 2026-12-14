/* ZOA site assistant: a small 3D robot in the corner that opens a chat. */
const HERE = new URL('.', import.meta.url);
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/+esm';
const GLTF_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js/+esm';
const API = new URL('/api/chat', location.origin);
const MAIL = 'zoacollectioncompany@gmail.com';
const IG = 'https://www.instagram.com/zoa.agency/';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const T = {
  tr: {
    open: 'ZOA asistanını aç', close: 'Asistanı kapat', hint: 'Soru sor', title: 'ZOA Asistan', sub: 'Yapay zeka · anında yanıt',
    hello: 'Merhaba, ben ZOA\'nın asistanıyım. Hizmetler, süreç ya da teklif hakkında ne sormak istersin?',
    ph: 'Sorunu yaz…', send: 'Gönder',
    chips: ['Hangi hizmetleri veriyorsunuz?', 'Süreç nasıl işliyor?', 'Nasıl teklif alırım?'],
    note: 'Yanıtları yapay zeka üretir, hata yapabilir.',
    fail: 'Şu an yanıt veremiyorum. Bize ' + MAIL + ' adresinden ya da Instagram\'da @zoa.agency üzerinden yazabilirsin: ' + IG,
    rate: 'Kısa sürede çok soru geldi. Birkaç dakika sonra tekrar dene ya da bize ' + MAIL + ' adresinden yaz.',
  },
  en: {
    open: 'Open the ZOA assistant', close: 'Close the assistant', hint: 'Ask a question', title: 'ZOA Assistant', sub: 'AI · instant answers',
    hello: 'Hi, I\'m ZOA\'s assistant. What would you like to know about our services, process or getting a quote?',
    ph: 'Type your question…', send: 'Send',
    chips: ['What services do you offer?', 'How does the process work?', 'How do I get a quote?'],
    note: 'Answers are AI-generated and can be wrong.',
    fail: 'I can\'t answer right now. You can reach us at ' + MAIL + ' or on Instagram @zoa.agency: ' + IG,
    rate: 'That\'s a lot of questions in a short time. Try again in a few minutes, or email us at ' + MAIL + '.',
  },
};
const lang = () => (document.documentElement.lang || 'en').toLowerCase().startsWith('tr') ? 'tr' : 'en';

const css = `
#zb{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:96;font-family:'DM Sans',system-ui,sans-serif;color:#f5f4f0;}
#zb *{box-sizing:border-box;}
#zbBtn{position:relative;display:block;width:76px;height:76px;margin-left:auto;padding:0;border-radius:50%;cursor:pointer;
  border:1px solid rgba(245,244,240,.16);background:radial-gradient(circle at 50% 38%,#4a4a4e 0%,#232325 55%,#101011 100%);
  box-shadow:0 14px 36px -10px rgba(0,0,0,.9),0 0 0 0 rgba(245,244,240,.25);transition:transform .35s cubic-bezier(.16,1,.3,1),border-color .3s,box-shadow .5s;
  opacity:0;transform:translateY(18px) scale(.8);-webkit-tap-highlight-color:transparent;}
#zb.in #zbBtn{opacity:1;transform:none;}
#zbBtn:hover{transform:scale(1.07);border-color:rgba(245,244,240,.4);}
#zbBtn:focus-visible,#zbSend:focus-visible,#zbX:focus-visible,.zb-chip:focus-visible{outline:2px solid #f5f4f0;outline-offset:3px;}
#zb.in:not(.open) #zbBtn{animation:zbPing 3.2s 1.2s 2;}
@keyframes zbPing{0%{box-shadow:0 14px 36px -10px rgba(0,0,0,.9),0 0 0 0 rgba(245,244,240,.3);}60%,100%{box-shadow:0 14px 36px -10px rgba(0,0,0,.9),0 0 0 16px rgba(245,244,240,0);}}
#zbCv,#zbFlat{position:absolute;left:50%;bottom:0;width:132%;height:132%;transform:translateX(-50%);pointer-events:none;}
#zbCv{opacity:0;transition:opacity .6s;}
#zb.gl #zbCv{opacity:1;}
#zb.gl #zbFlat{display:none;}
#zbFlat{width:100%;height:100%;display:grid;place-items:center;}
#zbFlat i{display:block;width:42px;height:34px;border-radius:11px;background:#060607;border:3px solid #2e2e31;position:relative;}
#zbFlat i::before,#zbFlat i::after{content:'';position:absolute;top:9px;width:6px;height:11px;border-radius:2px;background:#f5f4f0;}
#zbFlat i::before{left:9px;}#zbFlat i::after{right:9px;}
#zbHint{position:absolute;right:86px;bottom:22px;white-space:nowrap;font-size:12px;letter-spacing:.04em;padding:8px 13px;border-radius:14px 14px 3px 14px;
  background:#f5f4f0;color:#0a0a0a;font-weight:500;opacity:0;transform:translateX(10px);transition:opacity .5s,transform .6s cubic-bezier(.16,1,.3,1);pointer-events:none;}
#zb.hint:not(.open) #zbHint{opacity:1;transform:none;}
#zbPanel{position:absolute;right:0;bottom:90px;width:min(360px,calc(100vw - 32px));height:min(500px,calc(100dvh - 190px));min-height:300px;display:flex;flex-direction:column;
  background:rgba(9,9,10,.94);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid rgba(245,244,240,.14);border-radius:18px;overflow:hidden;
  box-shadow:0 30px 80px -20px rgba(0,0,0,.95);transform-origin:100% 100%;opacity:0;visibility:hidden;transform:translateY(14px) scale(.94);
  transition:opacity .28s,transform .4s cubic-bezier(.16,1,.3,1),visibility .28s;cursor:auto;}
#zb.open #zbPanel{opacity:1;visibility:visible;transform:none;}
#zbHead{display:flex;align-items:center;gap:10px;padding:14px 14px 13px 18px;border-bottom:1px solid rgba(245,244,240,.08);}
#zbHead b{display:block;font-family:'Syne','DM Sans',sans-serif;font-size:14px;font-weight:700;letter-spacing:.02em;}
#zbHead span{display:block;font-size:11px;color:rgba(245,244,240,.5);margin-top:2px;}
#zbHead div{flex:1;min-width:0;}
#zbX{width:32px;height:32px;border-radius:50%;border:0;background:rgba(245,244,240,.07);color:#f5f4f0;font-size:17px;line-height:1;cursor:pointer;}
#zbX:hover{background:rgba(245,244,240,.16);}
#zbLog{flex:1;overflow-y:auto;padding:16px 14px 6px;display:flex;flex-direction:column;gap:9px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#333 transparent;}
.zb-m{max-width:86%;padding:10px 13px;font-size:13.5px;line-height:1.5;border-radius:15px;white-space:pre-wrap;overflow-wrap:anywhere;animation:zbIn .35s cubic-bezier(.16,1,.3,1);}
@keyframes zbIn{from{opacity:0;transform:translateY(8px);}}
.zb-m.a{align-self:flex-start;background:rgba(245,244,240,.08);border-bottom-left-radius:4px;color:#ecebe7;}
.zb-m.u{align-self:flex-end;background:#f5f4f0;color:#0a0a0a;border-bottom-right-radius:4px;font-weight:400;}
.zb-m a{color:inherit;text-decoration:underline;text-underline-offset:2px;}
.zb-dots{display:inline-flex;gap:4px;padding:3px 0;}
.zb-dots i{width:6px;height:6px;border-radius:50%;background:#f5f4f0;opacity:.3;animation:zbDot 1.1s infinite;}
.zb-dots i:nth-child(2){animation-delay:.15s;}.zb-dots i:nth-child(3){animation-delay:.3s;}
@keyframes zbDot{30%{opacity:1;transform:translateY(-3px);}60%{opacity:.3;transform:none;}}
#zbChips{display:flex;flex-wrap:wrap;gap:6px;padding:4px 14px 8px;}
.zb-chip{font:inherit;font-size:12px;color:#f5f4f0;background:transparent;border:1px solid rgba(245,244,240,.2);border-radius:999px;padding:7px 11px;cursor:pointer;transition:background .2s,border-color .2s;}
.zb-chip:hover{background:rgba(245,244,240,.1);border-color:rgba(245,244,240,.45);}
#zbForm{display:flex;gap:8px;padding:10px 12px 8px;border-top:1px solid rgba(245,244,240,.08);}
#zbIn{flex:1;min-width:0;font:inherit;font-size:16px;color:#f5f4f0;background:rgba(245,244,240,.06);border:1px solid transparent;border-radius:12px;padding:10px 12px;outline:none;cursor:text;}
#zbIn::placeholder{color:rgba(245,244,240,.38);}
#zbIn:focus{border-color:rgba(245,244,240,.35);}
#zbSend{flex:none;width:42px;border:0;border-radius:12px;background:#f5f4f0;color:#0a0a0a;cursor:pointer;display:grid;place-items:center;transition:opacity .2s;}
#zbSend:disabled{opacity:.35;cursor:default;}
#zbNote{font-size:10.5px;color:rgba(245,244,240,.36);text-align:center;padding:0 12px 10px;}
@media(max-width:640px){
  #zbBtn{width:64px;height:64px;}
  #zbHint{right:74px;bottom:17px;}
  #zbPanel{bottom:76px;height:min(480px,calc(100dvh - 150px));}
}
@media(prefers-reduced-motion:reduce){#zb *{animation:none!important;transition:none!important;}}
`;

const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (html) e.innerHTML = html; return e; };
document.head.appendChild(el('style', { id: 'zb-css' })).textContent = css;

const root = el('div', { id: 'zb' });
root.innerHTML = `
<div id="zbPanel" role="dialog" aria-modal="false" aria-labelledby="zbTitle" aria-hidden="true">
  <div id="zbHead"><div><b id="zbTitle"></b><span id="zbSub"></span></div><button id="zbX" type="button">×</button></div>
  <div id="zbLog" aria-live="polite"></div>
  <div id="zbChips"></div>
  <form id="zbForm" autocomplete="off"><input id="zbIn" type="text" maxlength="500" enterkeyhint="send"><button id="zbSend" type="submit"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
  <div id="zbNote"></div>
</div>
<div id="zbHint"></div>
<button id="zbBtn" type="button" aria-expanded="false" aria-controls="zbPanel"><span id="zbFlat"><i></i></span><canvas id="zbCv" aria-hidden="true"></canvas></button>`;
document.body.appendChild(root);
const $ = (id) => document.getElementById(id);
const btn = $('zbBtn'), panel = $('zbPanel'), log = $('zbLog'), chips = $('zbChips'), form = $('zbForm'), input = $('zbIn'), sendBtn = $('zbSend');

/* ── conversation ── */
let msgs = [];
try { msgs = JSON.parse(sessionStorage.getItem('zbMsgs') || '[]').filter((m) => m && typeof m.content === 'string').slice(-20); } catch (e) {}
const save = () => { try { sessionStorage.setItem('zbMsgs', JSON.stringify(msgs.slice(-20))); } catch (e) {} };
let busy = false, mood = 'idle', nodAt = -1;

function fill(node, text) {
  node.textContent = '';
  text.split(/(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g).forEach((part, i) => {
    if (i % 2 === 0) { node.appendChild(document.createTextNode(part)); return; }
    const trail = (part.match(/[.,;:!?)]+$/) || [''])[0], core = trail ? part.slice(0, -trail.length) : part;
    const a = el('a', core.includes('@') && !core.startsWith('http') ? { href: 'mailto:' + core } : { href: core, target: '_blank', rel: 'noopener' });
    a.textContent = core; node.appendChild(a);
    if (trail) node.appendChild(document.createTextNode(trail));
  });
}
function bubble(role, text) {
  const b = el('div', { class: 'zb-m ' + (role === 'user' ? 'u' : 'a') });
  fill(b, text); log.appendChild(b); log.scrollTop = log.scrollHeight; return b;
}
function texts() {
  const t = T[lang()];
  $('zbTitle').textContent = t.title; $('zbSub').textContent = t.sub; $('zbHint').textContent = t.hint; $('zbNote').textContent = t.note;
  input.placeholder = t.ph; input.setAttribute('aria-label', t.ph); sendBtn.setAttribute('aria-label', t.send); $('zbX').setAttribute('aria-label', t.close);
  btn.setAttribute('aria-label', root.classList.contains('open') ? t.close : t.open);
  const hello = log.querySelector('[data-hello]'); if (hello) fill(hello, t.hello);
  chips.textContent = '';
  if (!msgs.length) t.chips.forEach((c) => { const b = el('button', { class: 'zb-chip', type: 'button' }); b.textContent = c; b.onclick = () => ask(c); chips.appendChild(b); });
}
bubble('assistant', T[lang()].hello).setAttribute('data-hello', '');
msgs.forEach((m) => bubble(m.role, m.content));
texts();
new MutationObserver(texts).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

async function ask(text) {
  text = String(text || '').trim().slice(0, 500);
  if (!text || busy) return;
  busy = true; sendBtn.disabled = true; input.value = ''; chips.textContent = '';
  msgs.push({ role: 'user', content: text }); bubble('user', text); save();
  const wait = el('div', { class: 'zb-m a' }, '<span class="zb-dots"><i></i><i></i><i></i></span>');
  log.appendChild(wait); log.scrollTop = log.scrollHeight; mood = 'think';
  let reply = '', ok = false;
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang: lang(), messages: msgs.slice(-10) }) });
    if (r.status === 429) reply = T[lang()].rate;
    else if (r.ok) { reply = String((await r.json()).reply || '').trim(); ok = !!reply; }
  } catch (e) {}
  if (!reply) reply = T[lang()].fail;
  wait.remove(); bubble('assistant', reply);
  if (ok) { msgs.push({ role: 'assistant', content: reply }); } else { msgs.pop(); }
  save(); busy = false; sendBtn.disabled = false; mood = 'idle'; nodAt = performance.now();
  if (matchMedia('(hover:hover)').matches) input.focus();
}
form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });

function toggle(open) {
  root.classList.toggle('open', open); root.classList.remove('hint');
  btn.setAttribute('aria-expanded', String(open)); panel.setAttribute('aria-hidden', String(!open));
  btn.setAttribute('aria-label', open ? T[lang()].close : T[lang()].open);
  if (open) { log.scrollTop = log.scrollHeight; if (matchMedia('(hover:hover)').matches) setTimeout(() => input.focus(), 250); nodAt = performance.now(); }
  else btn.focus({ preventScroll: true });
}
btn.addEventListener('click', () => toggle(!root.classList.contains('open')));
$('zbX').addEventListener('click', () => toggle(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('open')) toggle(false); });

/* ── arrival: wait for the site's intro to finish ── */
function arrive() {
  root.classList.add('in');
  let seen = false; try { seen = sessionStorage.getItem('zbSeen') === '1'; sessionStorage.setItem('zbSeen', '1'); } catch (e) {}
  if (!seen) { setTimeout(() => root.classList.add('hint'), 1400); setTimeout(() => root.classList.remove('hint'), 8000); }
  const go = () => start3d().catch(() => {});
  if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 2000 }); else setTimeout(go, 600);
}
(function waitIntro(n) {
  if (document.readyState === 'complete' && (!document.getElementById('loader') || n > 40)) return setTimeout(arrive, 500);
  setTimeout(() => waitIntro(n + 1), 250);
})(0);

/* ── the robot ── */
let hover = false, px = 0, py = 0, moved = false;
btn.addEventListener('pointerenter', () => { hover = true; });
btn.addEventListener('pointerleave', () => { hover = false; });
addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; px = e.clientX; py = e.clientY; moved = true; }, { passive: true });

async function start3d() {
  const cv = $('zbCv');
  const [THREE, { GLTFLoader }] = await Promise.all([import(THREE_URL), import(GLTF_URL)]);
  const renderer = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2.5));
  const size = () => { const s = cv.clientWidth || 100; renderer.setSize(s, s, false); };
  size(); addEventListener('resize', size, { passive: true });
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 30);
  cam.position.set(0, 1.12, 5.6); cam.lookAt(0, 0.97, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x101012, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 3.2); key.position.set(-2.2, 3, 4); scene.add(key);
  const rimA = new THREE.DirectionalLight(0xffffff, 5); rimA.position.set(3, 2.2, -2.5); scene.add(rimA);
  const rimB = new THREE.DirectionalLight(0xffffff, 2.4); rimB.position.set(-3, 1.5, -2); scene.add(rimB);

  const gltf = await new GLTFLoader().loadAsync(new URL('zoa-bot.glb', HERE).href);
  const bot = gltf.scene; scene.add(bot);
  const part = (n) => bot.getObjectByName(n);
  const head = part('Head'), eyeL = part('EyeL'), eyeR = part('EyeR'), armL = part('ArmL'), armR = part('ArmR'), tip = part('AntennaTip');
  let glow = null;
  bot.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material;
    if (m.name === 'Shell') { m.color.set(0x2a2a2e); m.roughness = 0.5; m.metalness = 0.1; }
    if (m.name === 'Trim') { m.color.set(0x55555b); m.metalness = 0.25; m.roughness = 0.4; }
    if (m.name === 'Screen') { m.color.set(0x020203); m.roughness = 0.28; m.metalness = 0; }
    if (m.name === 'Glow') glow = m;
  });
  if (tip && glow) tip.material = glow.clone();
  root.classList.add('gl');

  let yaw = 0, pitch = 0, wave = 0, blinkAt = performance.now() + 1800, last = 0, visible = !document.hidden;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
  const draw = (now) => {
    const t = now / 1000;
    const r = btn.getBoundingClientRect();
    const dx = (px - (r.left + r.width / 2)) / Math.max(innerWidth, 1), dy = (py - (r.top + r.height / 2)) / Math.max(innerHeight, 1);
    const thinking = mood === 'think';
    let ty = moved ? Math.max(-0.42, Math.min(0.42, dx * 1.1)) : 0, tp = moved ? Math.max(-0.22, Math.min(0.2, dy * 0.6)) : 0;
    if (thinking) { ty = Math.sin(t * 1.7) * 0.28; tp = -0.16; }
    yaw += (ty - yaw) * 0.09; pitch += (tp - pitch) * 0.09;
    let nod = 0; if (nodAt > 0) { const k = (now - nodAt) / 700; if (k < 1) nod = Math.sin(k * Math.PI * 2) * 0.2 * (1 - k); else nodAt = -1; }
    if (head) { head.rotation.y = yaw; head.rotation.x = pitch + nod; head.rotation.z = Math.sin(t * 0.9) * 0.035 + (thinking ? 0.1 : 0); }
    bot.position.y = Math.sin(t * 1.6) * 0.025; bot.rotation.y = yaw * 0.25;
    // eyes: blink, and a left-right pulse while thinking
    let ey = 1;
    if (now > blinkAt) { const k = (now - blinkAt) / 150; ey = k < 1 ? Math.abs(1 - 2 * k) * 0.9 + 0.1 : 1; if (k >= 1) blinkAt = now + 2200 + Math.random() * 3800; }
    if (eyeL && eyeR) {
      eyeL.scale.y = thinking ? 0.55 + 0.45 * Math.sin(t * 7) ** 2 : ey;
      eyeR.scale.y = thinking ? 0.55 + 0.45 * Math.cos(t * 7) ** 2 : ey;
    }
    if (tip) tip.material.emissiveIntensity = thinking ? 2 + 5 * (0.5 + 0.5 * Math.sin(t * 9)) : 4;
    wave += ((hover && !root.classList.contains('open') ? 1 : 0) - wave) * 0.12;
    if (armR) armR.rotation.z = wave * (2.35 + Math.sin(t * 9) * 0.32) + Math.sin(t * 1.6) * 0.04;
    if (armL) armL.rotation.z = -Math.sin(t * 1.6 + 1) * 0.04 - (thinking ? 0.5 : 0);
    renderer.render(scene, cam);
  };
  if (reduce) { draw(0); return; }
  const loop = (now) => { requestAnimationFrame(loop); if (!visible || now - last < 24) return; last = now; draw(now); };
  requestAnimationFrame(loop);
}
