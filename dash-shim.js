// Sustituto mínimo del runtime de los artefactos de Claude para la versión pública en GitHub Pages.
// Carga los conjuntos de datos desde data/<nombre>.json, resuelve los cálculos (dash.calc) y avisa a la página.
(() => {
  const DS = {}, CALC = {}, subs = [];
  let params = {};
  try { params = JSON.parse(sessionStorage.getItem('ob-params') || '{}'); } catch (e) { params = {}; }
  const h = decodeURIComponent(location.hash.slice(1));
  if (h) params.tab = h;
  let pending = false;
  const notify = () => {
    if (pending) return; pending = true;
    requestAnimationFrame(() => { pending = false; subs.forEach((f) => { try { f(); } catch (e) { console.error(e); } }); });
  };
  const load = (name) => {
    if (DS[name]) return DS[name];
    const st = DS[name] = {status: 'loading', data: null};
    fetch('data/' + name + '.json', {cache: 'no-cache'})
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((j) => { st.status = 'ok'; st.data = j; for (const k in CALC) delete CALC[k].res; notify(); })
      .catch((e) => { st.status = r404(e) ? 'missing' : 'error'; st.error = e; notify(); });
    return st;
  };
  const r404 = (e) => String(e && e.message) === '404';
  const data = (name) => {
    const c = CALC[name];
    if (!c) { const s = load(name); return {status: s.status, data: s.data, error: s.error}; }
    if (c.res) return c.res;
    const ins = (c.def.inputs || []).map((n) => data(n));
    const bad = ins.find((x) => x.status !== 'ok');
    if (bad) return {status: bad.status === 'error' ? 'error' : 'loading', data: null};
    try { c.res = {status: 'ok', data: c.def.fn(...ins.map((x) => x.data))}; }
    catch (e) { console.error('calc ' + name, e); c.res = {status: 'error', data: null, error: e}; }
    return c.res;
  };
  window.dash = {
    data,
    calc: (name, def) => { CALC[name] = {def}; },
    onData: (f) => { subs.push(f); notify(); },
    params: () => ({...params}),
    setParams: (p) => { params = {...params, ...p}; Object.keys(params).forEach((k) => { if (params[k] == null) delete params[k]; }); try { sessionStorage.setItem('ob-params', JSON.stringify(params)); } catch (e) {} notify(); },
    setLink: (t) => { try { history.replaceState(null, '', '#' + encodeURIComponent(t)); } catch (e) {} },
    colors: ['#2b6cb0', '#d9622b', '#2f9e6b', '#c2410c', '#7c5cc4', '#b7791f', '#0e7490', '#be185d', '#4d7c0f', '#6b7280'],
  };
  window.addEventListener('hashchange', () => { const t = decodeURIComponent(location.hash.slice(1)); if (t && t !== params.tab) { params.tab = t; notify(); } });
})();
