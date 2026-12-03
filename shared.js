/* Coach Book — helpers shared by the coach app (index.html) and the client page (client.html) */
const CB = {
  VERSION: '1.7',
  // Health screening questions (based on the standard PAR-Q). Any "yes" = advise GP clearance before training.
  PARQ: [
    'Has a doctor ever told you that you have a heart condition or high blood pressure?',
    'Do you get chest pain at rest, in daily life, or when you exercise?',
    'In the last 12 months, have you lost your balance from dizziness, or passed out?',
    'Have you been diagnosed with any other long-term medical condition?',
    'Do you take prescribed medication for a long-term condition?',
    'In the last 12 months, have you had a bone, joint or muscle problem that more exercise could make worse?',
    'Has a doctor ever said you should only exercise under medical supervision?'
  ],
  CONDS: [['back', 'Lower back pain'], ['knee', 'Knee pain / injury'], ['shoulder', 'Shoulder pain / injury'], ['wrist', 'Wrist / elbow pain'], ['hip', 'Hip pain'],
    ['bp', 'High blood pressure'], ['diabetes', 'Diabetes'], ['asthma', 'Asthma'], ['heart', 'Heart condition, chest pain or fainting'],
    ['pregnant', 'Pregnant or given birth in the last 12 months'], ['surgery', 'Surgery or major injury in the last 6 months'], ['meds', 'Medication that affects exercise']],
  GOAL_LABELS: [['muscle', 'Build muscle'], ['glutes', 'Grow glutes'], ['fatloss', 'Lose weight / fat'], ['strength', 'Get stronger'], ['general', 'Get fitter & healthier']],
  JOBS: ['Desk-based', 'On my feet', 'Physical / manual'],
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
  /* ---------- auto-progression (same rules as the Jarvis SBD tracker) ---------- */
  parseReps(s) {
    s = String(s || '');
    if (/amrap|failure/i.test(s)) return { kind: 'amrap' };
    if (/\d\s*(s|sec|secs|min|mins|m)\b/i.test(s) && !/each/i.test(s)) return { kind: 'time' };
    const m = s.match(/(\d+)\s*[-–]\s*(\d+)/);
    if (m) return { kind: 'range', lo: +m[1], hi: +m[2] };
    const n = CB.firstInt(s);
    return n ? { kind: 'range', lo: n, hi: n } : { kind: 'none' };
  },
  // Effort target from text like "RIR 2", "RIR 1-2", "RPE 7-8". Works on the RPE scale inside (RPE = 10 - RIR).
  parseEffort(s) {
    s = String(s || '');
    let m = s.match(/rir\s*(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?/i);
    if (m) { const a = +m[1], b = m[2] ? +m[2] : a; return { has: true, unit: 'RIR', lo: Math.min(a, b), hi: Math.max(a, b), rpeLo: 10 - Math.max(a, b), rpeHi: 10 - Math.min(a, b) }; }
    m = s.match(/rpe\s*(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?/i);
    if (m) { const a = +m[1], b = m[2] ? +m[2] : a; return { has: true, unit: 'RPE', lo: Math.min(a, b), hi: Math.max(a, b), rpeLo: Math.min(a, b), rpeHi: Math.max(a, b) }; }
    if (/failure/i.test(s)) return { has: true, unit: 'RIR', lo: 0, hi: 0, rpeLo: 10, rpeHi: 10 };
    return { has: false, unit: 'RIR' };
  },
  effortLabel(F) { return F.has ? `${F.unit} ${F.lo === F.hi ? F.lo : F.lo + '-' + F.hi}` : ''; },
  toRPE(v, unit) { const n = parseFloat(v); if (!isFinite(n)) return null; return unit === 'RPE' ? n : 10 - n; },
  increment(name) {
    const n = CB.norm(name);
    if (/dumbbell|\bdb\b|kettlebell|goblet|bulgarian|split squat|lunge|step-up|lateral raise|hammer curl|bicep curl|rear delt|farmer/.test(n)) return 2;
    if (/squat|deadlift|leg press|hip thrust|romanian|rdl|trap bar|sled|glute bridge|hack|shrug/.test(n)) return 5;
    return 2.5;
  },
  roundKg(v, step) { const s = step === 2 ? 1 : 2.5; return Math.max(0, Math.round(v / s) * s); },
  // Decide next session's weight from one logged exercise and its targets
  nextWeight(ex, spec) {
    const R = CB.parseReps(spec.reps), F = CB.parseEffort(spec.eff), unit = ex.unit || F.unit;
    let sets = (ex.sets || []).filter(s => s.done);
    if (!sets.length) sets = (ex.sets || []).filter(s => CB.num(s.r) > 0);
    sets = sets.filter(s => CB.num(s.r) > 0 || s.done);
    if (!sets.length) return null;
    const w = Math.max(...sets.map(s => CB.num(s.w)));
    if (!(w > 0)) return /push-up|pull-up|chin-up|dips|plank|leg raise|bridge|crunch|walk|bike|row(ing)? machine|treadmill/i.test(ex.name) ? { kg: '', change: 0, reason: 'Bodyweight: add reps or a harder variation' } : null;
    if (R.kind !== 'range') return { kg: w, change: 0, reason: 'Same weight' };
    const assisted = /assist/i.test(ex.name), inc = CB.increment(ex.name) * (assisted ? -1 : 1);
    const missed = sets.some(s => CB.num(s.r) < R.lo);
    const rpes = sets.map(s => CB.toRPE(s.e, unit)).filter(v => v !== null);
    const maxR = rpes.length ? Math.max(...rpes) : null;
    const down = () => { const st = Math.abs(inc) === 2 ? 1 : 2.5; let v = CB.roundKg(assisted ? w * 1.05 : w * 0.95, Math.abs(inc)); if (v === w) v = assisted ? w + st : Math.max(0, w - st); return v; };
    let kg = w, reason;
    if (missed) { kg = down(); reason = `Missed reps (below ${R.lo}), down 5%`; }
    else if (F.has && maxR !== null && maxR >= F.rpeHi + 1.5) { kg = down(); reason = 'Felt much harder than planned, down 5%'; }
    else if (sets.every(s => CB.num(s.r) >= R.hi) && (!F.has || maxR === null || maxR <= F.rpeHi)) {
      const easy = F.has && maxR !== null && maxR <= F.rpeLo - 1.5;
      kg = CB.roundKg(w + inc * (easy ? 2 : 1), Math.abs(inc));
      reason = easy ? 'Hit every rep and it felt easy, double jump' : `Hit ${R.hi} reps on every set`;
    }
    else if (sets.every(s => CB.num(s.r) >= R.hi)) reason = 'Reps hit but effort above target, same weight';
    else reason = `Same weight, aim for ${R.hi} reps on every set`;
    return { kg, change: Math.round((kg - w) * 10) / 10, reason };
  },
  // Working weights for every exercise in a programme. prog: {days:[{id, exercises:[{name,reps,load}]}]}
  workMap(prog, sessions) {
    const out = {};
    const sorted = [...(sessions || [])].sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.created || 0) - (a.created || 0));
    (prog.days || []).forEach(d => (d.exercises || []).forEach(x => {
      const k = CB.norm(x.name); if (!k) return;
      const key = d.id + '|' + k;
      const find = s => (s.exercises || []).find(e => CB.norm(e.name) === k && (e.sets || []).some(st => st.done || CB.num(st.r) > 0));
      let s = sorted.find(s => s.dayId === d.id && find(s)) || sorted.find(find);
      if (s) {
        const e = find(s), r = CB.nextWeight(e, e.spec || { reps: x.reps, eff: x.load });
        if (r) { out[key] = { ...r, date: s.date, last: e.sets.filter(st => st.done || CB.num(st.r) > 0).map(st => `${st.w || 'BW'}×${st.r}`).join(', ') }; return; }
      }
      const start = CB.kgFromLoad(x.load);
      out[key] = { kg: start, change: 0, reason: start ? 'Starting weight' : 'First session: pick a weight that matches the target effort', date: '' };
    }));
    return out;
  },
  // Build a logging exercise from a programme exercise + its working weight
  makeLogEx(x, w) {
    const F = CB.parseEffort(x.load), R = CB.parseReps(x.reps);
    const n = CB.firstInt(x.sets) || 3;
    const kg = w && w.kg !== '' && w.kg != null ? w.kg : '';
    return { name: x.name, pid: x.id || '', spec: { reps: x.reps, eff: x.load }, unit: F.unit, notes: x.notes || '',
      target: [x.sets && x.reps ? `${x.sets} × ${x.reps}` : '', CB.effortLabel(F) || (CB.kgFromLoad(x.load) ? '' : x.load), x.rest ? 'rest ' + x.rest : ''].filter(Boolean).join(' · '),
      sets: Array.from({ length: n }, () => ({ w: kg, r: '', e: '', done: false })) };
  },
  // One exercise card in the logger: Set | kg | Reps | RIR | tick  (same layout as the Jarvis tracker)
  exCard(x, xi, o = {}) {
    const E = CB.esc, spec = x.spec || {};
    const F = CB.parseEffort(spec.eff), R = CB.parseReps(spec.reps), unit = x.unit || F.unit;
    const repPh = R.kind === 'range' ? (R.lo === R.hi ? R.lo : R.lo + '-' + R.hi) : (spec.reps || '');
    const effPh = F.has ? (F.lo === F.hi ? F.lo : F.lo + '-' + F.hi) : '';
    const w = o.work;
    const ww = w && w.kg !== '' && w.kg != null
      ? `<div class="workw"><span class="small muted" style="font-weight:800">Working weight</span><span class="kg">${E(w.kg)}kg</span>${CB.changeTag(w)}<div class="why">${E(w.reason)}${w.last ? ` · last time ${E(w.last)}` : ''}</div></div>`
      : (w && w.reason ? `<div class="workw"><div class="why">${E(w.reason)}${w.last ? ` · last time ${E(w.last)}` : ''}</div></div>` : '');
    return `<div class="card">
      <div class="row">${o.editName ? `<input class="grow" style="margin:0;font-weight:800" list="exlist" data-bind="exercises.${xi}.name" value="${E(x.name)}" placeholder="Exercise">` : o.canSwap ? `<button class="exname grow" data-a="swapEx" data-x="${xi}" aria-label="Change exercise">${E(x.name)} <span class="swapico">⇄ change</span></button>` : `<h3 class="grow" style="margin:0">${E(x.name)}</h3>`}
        ${o.canDelete ? `<button class="icon x" data-a="sexDel" data-x="${xi}" aria-label="Remove exercise">✕</button>` : ''}</div>
      ${x.target ? `<div class="target" style="margin:4px 0 0"><b style="color:var(--ink)">${E(x.target)}</b></div>` : ''}
      ${x.notes ? `<div class="target" style="margin:2px 0 0">💬 ${E(x.notes)}</div>` : ''}
      ${ww}
      <div class="sets5 hd" style="margin-top:8px"><span>Set</span><span>kg</span><span>Reps</span><span>${E(unit)}</span><span>Done</span></div>
      ${(x.sets || []).map((s, si) => `<div class="sets5 ${s.done ? 'done' : ''}"><span class="n">${si + 1}</span>
        <input inputmode="decimal" data-bind="exercises.${xi}.sets.${si}.w" value="${E(s.w)}" placeholder="kg">
        <input inputmode="numeric" data-bind="exercises.${xi}.sets.${si}.r" value="${E(s.r)}" placeholder="${E(repPh)}">
        <input inputmode="decimal" data-bind="exercises.${xi}.sets.${si}.e" value="${E(s.e == null ? '' : s.e)}" placeholder="${E(effPh)}">
        <button class="tick" data-a="tick" data-x="${xi}" data-s="${si}" aria-label="Mark set ${si + 1} done">✓</button></div>`).join('')}
      <div class="btns" style="margin-bottom:0"><button class="btn soft sm" data-a="setAdd" data-x="${xi}">+ Set</button>${(x.sets || []).length > 1 ? `<button class="btn ghost sm" data-a="setDel" data-x="${xi}">− Set</button>` : ''}</div>
    </div>`;
  },
  // Tick a set. Blank reps/effort are filled with the target so a tick means "done as planned".
  tickSet(x, si) {
    const s = x.sets[si], spec = x.spec || {};
    s.done = !s.done;
    if (s.done) {
      const R = CB.parseReps(spec.reps), F = CB.parseEffort(spec.eff);
      if (!(CB.num(s.r) > 0) && R.kind === 'range') s.r = R.lo;
      if ((s.e === '' || s.e == null) && F.has) s.e = F.unit === 'RIR' ? F.hi : F.lo;
    }
  },
  // Typing a weight fills the empty weight boxes below it in the same exercise
  cascadeKg(obj, path) {
    const m = String(path).match(/^exercises\.(\d+)\.sets\.(\d+)\.w$/); if (!m) return;
    const x = obj.exercises[+m[1]], v = x.sets[+m[2]].w;
    for (let i = +m[2] + 1; i < x.sets.length; i++) {
      const st = x.sets[i]; if (st.done || (st.w !== '' && st.w != null && st._auto !== true)) continue;
      st.w = v; st._auto = true;
      const el = document.querySelector(`[data-bind="exercises.${m[1]}.sets.${i}.w"]`); if (el) el.value = v;
    }
    x.sets[+m[2]]._auto = false;
  },
  /* Signatures are kept as pen strokes on a 600 x 200 grid, so they fit easily in a WhatsApp link */
  sigPad(cv, sig, onChange) {
    const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#0d0f14';
    const sx = 600 / r.width, sy = 200 / r.height;
    (sig.strokes || []).forEach(s => { ctx.beginPath(); ctx.moveTo(s[0] / sx, s[1] / sy); for (let i = 2; i < s.length; i += 2) ctx.lineTo(s[i] / sx, s[i + 1] / sy); if (s.length === 2) ctx.lineTo(s[0] / sx + .3, s[1] / sy + .3); ctx.stroke(); });
    let cur = null, t;
    const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); const [x, y] = pos(e); cur = [Math.round(x * sx), Math.round(y * sy)]; sig.strokes.push(cur); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + .3, y + .3); ctx.stroke(); });
    cv.addEventListener('pointermove', e => { if (!cur) return; e.preventDefault(); const [x, y] = pos(e); cur.push(Math.round(x * sx), Math.round(y * sy)); ctx.lineTo(x, y); ctx.stroke(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => cv.addEventListener(ev, () => { if (!cur) return; cur = null; clearTimeout(t); t = setTimeout(onChange, 300); }));
  },
  cleanSig(sig) {
    if (!sig || !Array.isArray(sig.strokes)) return null;
    let n = 0; const strokes = [];
    for (const s of sig.strokes) { if (!Array.isArray(s) || n > 8000) break; const pts = s.slice(0, 2000).map((v, i) => Math.max(0, Math.min(i % 2 ? 200 : 600, Math.round(+v) || 0))); if (pts.length >= 2) { strokes.push(pts.length % 2 ? pts.slice(0, -1) : pts); n += pts.length; } }
    return strokes.length ? { strokes } : null;
  },
  sigToDataURL(sig) {
    const cv = document.createElement('canvas'); cv.width = 600; cv.height = 200;
    const o = cv.getContext('2d'); o.fillStyle = '#fff'; o.fillRect(0, 0, 600, 200); o.strokeStyle = '#0d0f14'; o.lineWidth = 3.5; o.lineCap = 'round'; o.lineJoin = 'round';
    sig.strokes.forEach(s => { o.beginPath(); o.moveTo(s[0], s[1]); for (let i = 2; i < s.length; i += 2) o.lineTo(s[i], s[i + 1]); if (s.length === 2) o.lineTo(s[0] + .5, s[1] + .5); o.stroke(); });
    return cv.toDataURL('image/jpeg', 0.75);
  },
  // Like-for-like swaps, grouped by movement pattern
  ALT: [
    ['Squat', ['Back Squat', 'Front Squat', 'Box Squat', 'Safety Bar Squat', 'Smith Machine Squat', 'Hack Squat', 'Leg Press', 'Goblet Squat', 'Belt Squat']],
    ['Hip hinge', ['Deadlift', 'Sumo Deadlift', 'Trap Bar Deadlift', 'Romanian Deadlift', 'Dumbbell Romanian Deadlift', 'Stiff-Leg Deadlift', 'Good Morning', 'Cable Pull-through', 'Back Extension']],
    ['Hip thrust', ['Hip Thrust', 'Smith Machine Hip Thrust', 'Hip Thrust Machine', 'B-Stance Hip Thrust', 'Glute Bridge', 'Single-Leg Glute Bridge', 'Cable Pull-through']],
    ['Glute isolation', ['Cable Kickback', 'Glute Kickback Machine', 'Hip Abduction', 'Cable Hip Abduction', 'Banded Lateral Walk', 'Back Extension']],
    ['Single leg', ['Bulgarian Split Squat', 'Split Squat', 'Smith Machine Split Squat', 'Walking Lunge', 'Reverse Lunge', 'Step-up', 'Lateral Lunge', 'Single-Leg Leg Press']],
    ['Quads', ['Leg Extension', 'Single-Leg Leg Extension', 'Hack Squat', 'Leg Press', 'Spanish Squat', 'Sissy Squat']],
    ['Hamstring curl', ['Leg Curl', 'Seated Leg Curl', 'Lying Leg Curl', 'Nordic Curl', 'Stability Ball Leg Curl', 'Romanian Deadlift']],
    ['Calves', ['Calf Raise', 'Seated Calf Raise', 'Leg Press Calf Raise', 'Smith Machine Calf Raise', 'Single-Leg Calf Raise']],
    ['Chest press', ['Bench Press', 'Dumbbell Bench Press', 'Machine Chest Press', 'Smith Machine Bench Press', 'Floor Press', 'Push-up']],
    ['Incline press', ['Incline Bench Press', 'Incline Dumbbell Press', 'Incline Machine Press', 'Smith Machine Incline Press', 'Landmine Press']],
    ['Chest fly', ['Cable Fly', 'Pec Deck', 'Dumbbell Fly', 'Low-to-High Cable Fly']],
    ['Shoulder press', ['Overhead Press', 'Dumbbell Shoulder Press', 'Machine Shoulder Press', 'Arnold Press', 'Seated Barbell Press', 'Landmine Press']],
    ['Side delts', ['Lateral Raise', 'Cable Lateral Raise', 'Machine Lateral Raise', 'Seated Lateral Raise']],
    ['Rear delts', ['Rear Delt Fly', 'Face Pull', 'Reverse Pec Deck', 'Cable Rear Delt Fly', 'Band Pull-apart']],
    ['Vertical pull', ['Pull-up', 'Chin-up', 'Assisted Pull-up', 'Lat Pulldown', 'Close-Grip Lat Pulldown', 'Single-Arm Lat Pulldown', 'Straight-Arm Pulldown']],
    ['Row', ['Barbell Row', 'Dumbbell Row', 'Seated Cable Row', 'Chest-Supported Row', 'T-Bar Row', 'Machine Row', 'Inverted Row']],
    ['Biceps', ['Bicep Curl', 'Barbell Curl', 'EZ-Bar Curl', 'Hammer Curl', 'Cable Curl', 'Preacher Curl', 'Incline Dumbbell Curl']],
    ['Triceps', ['Tricep Pushdown', 'Rope Pushdown', 'Skull Crusher', 'Overhead Tricep Extension', 'Close-Grip Bench Press', 'Dips', 'Assisted Dips']],
    ['Traps', ['Shrug', 'Dumbbell Shrug', 'Trap Bar Shrug', 'Farmer\'s Carry']],
    ['Core', ['Plank', 'Dead Bug', 'Hanging Leg Raise', 'Captain\'s Chair Knee Raise', 'Cable Crunch', 'Ab Wheel Rollout', 'Pallof Press']],
    ['Carries & sled', ['Farmer\'s Carry', 'Suitcase Carry', 'Sled Push', 'Sled Pull', 'Kettlebell Swing']],
    ['Cardio', ['Rowing Machine', 'Assault Bike', 'Exercise Bike', 'Ski Erg', 'Treadmill', 'Stair Climber', 'Cross Trainer']]
  ],
  alternatives(name) {
    const n = CB.norm(name), out = [];
    let groups = CB.ALT.filter(g => g[1].some(x => CB.norm(x) === n));
    if (!groups.length) {
      // not in the list: match on the most telling words in the name
      const generic = /^(dumbbell|barbell|machine|cable|smith|single|arm|leg|seated|standing|incline|close|grip|the|and|with|of|assisted|b-stance)$/;
      const words = n.split(/[\s-]+/).filter(w => w.length > 2 && !generic.test(w));
      let best = 0;
      CB.ALT.forEach(g => { const sc = Math.max(0, ...g[1].map(x => words.filter(w => CB.norm(x).includes(w)).length)); if (sc > best) { best = sc; groups = [g]; } else if (sc && sc === best) groups.push(g); });
      if (!best) groups = [];
    }
    groups.forEach(g => g[1].forEach(x => { if (CB.norm(x) !== n && !out.includes(x)) out.push(x); }));
    return { groups: groups.map(g => g[0]), list: out };
  },
  DECLARATION: 'I confirm my answers are true to the best of my knowledge. I will tell my coach about any change in my health. I understand exercise carries some risk, and I will stop and say if I feel unwell.',
  addSet(x) { const l = x.sets[x.sets.length - 1] || {}; x.sets.push({ w: l.w || '', r: '', e: '', done: false }); },
  keepSets(x) { return (x.sets || []).filter(s => s.done || CB.num(s.r) > 0).map(s => ({ w: CB.num(s.w) || '', r: CB.num(s.r) || '', e: s.e === '' || s.e == null ? '' : CB.num(s.e), done: !!s.done })); },
  howItWorks: 'Tick each set when it\'s done. A tick fills in the target reps and effort, so change them if it went differently. After the session, weights update for next time: hit the top of the rep range on every set at or under the target effort → weight goes up (2.5kg most lifts, 5kg big leg lifts, 2kg dumbbells, double if it felt very easy). Miss reps or go well over the target effort → down 5%. Otherwise keep the weight and aim for more reps.',

  changeTag(w) {
    if (!w || w.kg === '' || w.kg == null) return '';
    if (w.change > 0) return `<span class="pill good">▲ +${w.change}kg</span>`;
    if (w.change < 0) return `<span class="pill bad">▼ ${w.change}kg</span>`;
    return w.date ? '<span class="pill">= same</span>' : '';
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
