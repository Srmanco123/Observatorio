(() => {
const root = document.querySelector('.ob'); if (!root) return;
const unit = (s) => /mil\s*M/.test(s) ? 1e9 : /\bM\b|M\s*€/.test(s) ? 1e6 : /\bmil\b/.test(s) ? 1e3 : 1;
const val = (s) => { s = (s || '').trim(); if (!s || s === '—') return null; const d = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/); if (d) return +(d[3] + d[2] + d[1]); const m = s.replace(/ /g, ' ').match(/^[+−-]?\s*[\d.]+(,\d+)?/); if (!m) return null; let n = parseFloat(m[0].replace(/[\s.]/g, '').replace(',', '.').replace('−', '-')); if (isNaN(n)) return null; return n * unit(s); };
let busy = false;
function rowsOf(t) { const all = [...t.rows]; const hi = all.findIndex((r) => r.querySelector('th')); return {head: hi >= 0 ? all[hi] : null, body: all.filter((r, i) => i !== hi && !r.querySelector('th'))}; }
function apply(t) { if (busy) return; busy = true; try { const {head, body} = rowsOf(t); const q = (t._q || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  body.forEach((r) => { r.style.display = !q || r.textContent.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q) ? '' : 'none'; });
  if (t._sk != null && head) { const k = t._sk, dir = t._sd; const keyed = body.map((r) => { const c = r.cells[k]; const txt = c ? c.textContent : ''; return {r, n: val(txt), s: txt.trim().toLowerCase()}; });
    keyed.sort((a, b) => { if (a.n != null && b.n != null) return dir * (a.n - b.n); if (a.n != null) return -1; if (b.n != null) return 1; return dir * a.s.localeCompare(b.s, 'es'); });
    const parent = body[0] ? body[0].parentNode : null; if (parent) keyed.forEach((x) => parent.appendChild(x.r)); }
  if (head) [...head.cells].forEach((c, i) => { c.dataset.sort = t._sk === i ? (t._sd > 0 ? '▲' : '▼') : ''; });
  const n = body.filter((r) => r.style.display !== 'none').length; if (t._cnt) t._cnt.textContent = q ? n + ' de ' + body.length + ' filas' : body.length + ' filas'; } finally { setTimeout(() => { busy = false; }, 0); } }
function enhance(t) { if (t._enh) return; const {head, body} = rowsOf(t); if (!head) return; t._enh = true;
  [...head.cells].forEach((c, i) => { c.classList.add('tb-sort'); c.title = 'Ordenar'; c.addEventListener('click', () => { t._sd = t._sk === i ? -t._sd : (val((rowsOf(t).body[0] || {cells: []}).cells[i] ? rowsOf(t).body[0].cells[i].textContent : '') != null ? -1 : 1); t._sk = i; apply(t); }); });
  const bar = document.createElement('div'); bar.className = 'tb-bar'; const inp = document.createElement('input'); inp.type = 'search'; inp.className = 'q tb-q'; inp.placeholder = 'Filtrar esta tabla'; inp.setAttribute('aria-label', 'Filtrar tabla'); const cnt = document.createElement('span'); cnt.className = 'muted'; t._cnt = cnt;
  inp.addEventListener('input', () => { t._q = inp.value; apply(t); }); bar.append(inp, cnt); const host = t.closest('.scroll, [style*="overflow"]') || t; const prev = host.previousElementSibling; if (prev && prev.classList.contains('tb-bar')) { const pi = prev.querySelector('input'); if (pi && pi.value) { inp.value = pi.value; t._q = pi.value; } prev.remove(); } const card = t.closest('.card'); const own = card && [...card.querySelectorAll('input[type=search]')].some((x) => !x.classList.contains('tb-q')); if (own) { inp.hidden = true; } host.parentNode.insertBefore(bar, host);
  new MutationObserver(() => { if (!busy) apply(t); }).observe(t, {childList: true, subtree: true}); apply(t); }
const scan = () => root.querySelectorAll('table').forEach(enhance);
new MutationObserver(() => scan()).observe(root, {childList: true, subtree: true}); scan();
})();

// ---- Solo en móvil (pantallas de 700 px o menos): nada de esto actúa en PC.
(() => {
const root = document.querySelector('.ob'); if (!root) return;
const MQ = window.matchMedia('(max-width: 700px)');
const css = document.createElement('style');
css.textContent = `@media (max-width: 700px){
.ob .hrow{grid-template-columns:minmax(0,42%) minmax(0,1fr) auto !important}
.ob .hrow .lab{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ob .hrow .val{min-width:0}
.ob .pt-sw{min-width:0;flex-basis:100%}
.ob .pt-sw input{max-width:none;width:100%}
.ob .tl button{min-width:7.5rem}
.ob .ex-wrap{height:72vh !important;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch}
.ob .nn-cols{gap:26px !important;padding:0 8px !important}
.ob .nn-col{width:calc(100vw - 64px) !important;scroll-snap-align:start}
.ob .nn-it{font-size:13.5px;padding:6px 4px}
.ob .nn-hint{display:block}
.ob .pt-modal{left:6px !important;right:6px !important;width:auto !important;max-width:none !important}
.ob table{font-size:12.5px}
.ob .card{padding:12px}
}
.ob .nn-hint{display:none;font-size:11.5px;color:var(--color-fg-muted);margin:2px 0 6px}`;
document.head.append(css);
let busy = false;
const fit = () => {
  if (!MQ.matches || busy) return; busy = true;
  try {
    root.querySelectorAll('svg').forEach((s) => {
      if (s.classList.contains('nn-svg') || s.hasAttribute('viewBox') || s.closest('.scroll')) return;
      const w = +s.getAttribute('width'), h = +s.getAttribute('height');
      const host = s.parentElement; if (!w || !h || !host) return;
      const avail = host.clientWidth; if (!avail || w <= avail + 2) return;
      s.setAttribute('viewBox', `0 0 ${w} ${h}`); s.setAttribute('width', '100%'); s.removeAttribute('height');
      s.style.height = 'auto'; s.style.maxWidth = '100%'; s.style.display = 'block';
    });
    root.querySelectorAll('div').forEach((d) => { if (d.style.minWidth === '520px' && !d.closest('.scroll')) { const w = document.createElement('div'); w.className = 'scroll'; w.style.overflowX = 'auto'; d.before(w); w.append(d); } });
    const ex = root.querySelector('.ex-wrap'); if (ex && !root.querySelector('.nn-hint')) { const h = document.createElement('div'); h.className = 'nn-hint'; h.textContent = 'Desliza a la izquierda o a la derecha para pasar de una capa a otra.'; ex.before(h); }
  } finally { setTimeout(() => { busy = false; }, 0); }
};
let t = null; const sched = () => { clearTimeout(t); t = setTimeout(fit, 120); };
new MutationObserver(sched).observe(root, {childList: true, subtree: true});
MQ.addEventListener ? MQ.addEventListener('change', sched) : MQ.addListener(sched);
sched();
})();
