/* Coach Book — helpers shared by the coach app (index.html) and the client page (client.html) */
const CB = {
  esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
  uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  },
  today() {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  },
  fmtDate(iso, withYear) {
    if (!iso) return '';
    const d = new Date(iso + 'T12:00:00');
    if (isNaN(d)) return iso;
    const o = { weekday: 'short', day: 'numeric', month: 'short' };
    if (withYear || d.getFullYear() !== new Date().getFullYear()) o.year = 'numeric';
    return d.toLocaleDateString('en-GB', o);
  },
  num(v) {
    const n = parseFloat(String(v ?? '').replace(',', '.'));
    return isFinite(n) ? n : 0;
  },
  firstInt(v) {
    const m = String(v ?? '').match(/\d+/);
    return m ? +m[0] : '';
  },
  kgFromLoad(v) {
    const m = String(v ?? '').match(/(\d+(?:[.,]\d+)?)\s*kg/i);
    return m ? CB.num(m[1]) : '';
  },
  // Epley estimated 1-rep max (only sensible up to ~12 reps)
  e1rm(w, r) {
    w = CB.num(w); r = CB.num(r);
    if (!(w > 0 && r > 0)) return 0;
    if (r === 1) return w;
    return Math.round(w * (1 + Math.min(r, 12) / 30) * 10) / 10;
  },
  norm(name) {
    return String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
  },
  // UK numbers: 07xxx -> 447xxx. Returns digits only, for wa.me links.
  waPhone(p) {
    let d = String(p || '').replace(/[^\d+]/g, '');
    if (d.startsWith('+')) d = d.slice(1);
    else if (d.startsWith('00')) d = d.slice(2);
    else if (d.startsWith('0')) d = '44' + d.slice(1);
    return d.replace(/\D/g, '');
  },
  waLink(phone, text) {
    const p = CB.waPhone(phone);
    return 'https://wa.me/' + (p || '') + '?text=' + encodeURIComponent(text);
  },
  b64u(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  unb64u(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    const bin = atob(str);
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  },
  // Turn an object into a short, link-safe code (compressed when the browser can)
  async pack(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream !== 'undefined') {
      try {
        const out = await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer();
        return 'z' + CB.b64u(new Uint8Array(out));
      } catch (e) { /* fall through */ }
    }
    return 'j' + CB.b64u(bytes);
  },
  async unpack(code) {
    code = String(code || '').trim();
    const kind = code[0];
    const data = CB.unb64u(code.slice(1));
    let bytes = data;
    if (kind === 'z') {
      if (typeof DecompressionStream === 'undefined') throw new Error('This browser is too old to open this link. Please update it.');
      bytes = new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
    } else if (kind !== 'j') throw new Error('That code is not recognised.');
    return JSON.parse(new TextDecoder().decode(bytes));
  },
  // Simple SVG line chart. points: [{x:label, y:number}]
  lineChart(points, opts = {}) {
    const pts = points.filter(p => p.y > 0);
    if (pts.length < 2) return '<p class="muted small">Add at least two entries to see a chart.</p>';
    const W = 320, H = 120, P = 18;
    const ys = pts.map(p => p.y);
    let lo = Math.min(...ys), hi = Math.max(...ys);
    if (hi - lo < 1) { lo -= 1; hi += 1; }
    const X = i => P + (i * (W - 2 * P)) / (pts.length - 1);
    const Y = v => H - P - ((v - lo) * (H - 2 * P)) / (hi - lo);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p.y).toFixed(1)).join(' ');
    const col = opts.color || 'var(--accent)';
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${CB.esc(opts.label || 'chart')}">
      <path d="${d}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      ${pts.map((p, i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="3.5" fill="${col}"/>`).join('')}
      <text x="${P}" y="12" class="ct">${CB.esc(hi)}${CB.esc(opts.unit || '')}</text>
      <text x="${P}" y="${H - 3}" class="ct">${CB.esc(lo)}${CB.esc(opts.unit || '')}</text>
    </svg>`;
  },
  // PR events across a list of sessions [{id,date,exercises:[{name,sets:[{w,r}]}]}]
  prs(sessions) {
    const best = {}, events = [];
    [...sessions].sort((a, b) => (a.date || '').localeCompare(b.date || '')).forEach(s => {
      (s.exercises || []).forEach(ex => {
        const k = CB.norm(ex.name);
        if (!k) return;
        let topW = 0, topWr = 0, topE = 0, topEset = null;
        (ex.sets || []).forEach(st => {
          const w = CB.num(st.w), r = CB.num(st.r);
          if (!(w > 0 && r > 0)) return;
          if (w > topW || (w === topW && r > topWr)) { topW = w; topWr = r; }
          const e = CB.e1rm(w, r);
          if (e > topE) { topE = e; topEset = { w, r }; }
        });
        if (!topW) return;
        const b = best[k];
        if (b) {
          if (topW > b.w) events.push({ sid: s.id, date: s.date, name: ex.name, kind: 'Heaviest', text: `${topW}kg × ${topWr}` });
          else if (topE > b.e) events.push({ sid: s.id, date: s.date, name: ex.name, kind: 'Rep PR', text: `${topEset.w}kg × ${topEset.r} (est. 1RM ${topE}kg)` });
        }
        best[k] = { name: ex.name, w: Math.max(topW, b ? b.w : 0), e: Math.max(topE, b ? b.e : 0), date: s.date,
          wr: b && b.w >= topW ? b.wr : topWr };
      });
    });
    return { best, events };
  }
};
