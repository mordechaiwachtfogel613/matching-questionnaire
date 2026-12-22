(function (root) {
  const node = typeof module !== 'undefined', D = node ? require('./data.js') : root.QD, E = node ? require('./engine.js') : root.QE;
  const rng = s => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const MEN = 'Avi Benny Gadi David Hillel Zev Chaim Tuvia Yossi Yaakov Levi Meir Moshe Natan Amos Pinchas Tzvi Rafi Shlomo Shmuel'.split(' '), WOM = 'Esther Batya Gila Dina Hadas Zehava Chana Tova Yael Leah Miriam Naomi Adina Penina Tzivia Rivka Rachel Ruth Sara Tamar'.split(' ');
  const SC = ['ei', 'sn', 'ft', 'jp', 'anx', 'avo', 'save', 'commit', 'critic', 'unseen', 'loud', 'now', 'direct'], GR = { sp: ['sp', 'so', 'sx'], ax: ['give', 'hold', 'balance', 'drive', 'yield', 'bond'].map(k => 'ax_' + k), t: ['family', 'spirit', 'achieve', 'help', 'calm', 'new'].map(k => 't_' + k), k: ['dig', 'track', 'spark', 'build'].map(k => 'k_' + k), n: ['feel', 'calm', 'fix', 'space'].map(k => 'n_' + k), l: ['words', 'time', 'deeds', 'gifts'].map(k => 'l_' + k), r: ['sorry', 'plan', 'warm', 'talk', 'go'].map(k => 'r_' + k), w: ['calm', 'warm', 'loyal', 'fun', 'order', 'deep', 'strong', 'free'].map(k => 'w_' + k) };
  function couples(each, seed, noise = .1) {
    const r = rng(seed), gauss = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.28318 * r()), clamp = v => Math.max(-1, Math.min(1, v)), pick = a => a[Math.floor(r() * a.length)], out = [];
    const soul = () => { const s = {}; for (const k of SC) s[k] = clamp(.6 * gauss()); for (const g in GR) for (const k of GR[g]) s[k] = .9 * gauss(); s.type = 1 + Math.floor(r() * 9); return s; };
    const aff = (s, k) => (/^e[1-9]$/.test(k) ? (+k[1] === s.type ? 1.6 : -.2) : SC.includes(k) ? 1.8 * s[k] : 1.3 * s[k]);
    const fill = s => { const a = {}; for (const q of D.LIST) { if (r() < noise) { a[q.id] = Math.floor(r() * q.o.length); continue; } const u = q.o.map(o => Object.entries(o.k).reduce((t, [k, v]) => t + v * aff(s, k), 0) - .45 * Math.log(-Math.log(r() + 1e-12) + 1e-12)); a[q.id] = u.indexOf(Math.max(...u)); } return a; };
    const truth = s => { const t = Object.fromEntries(SC.map(k => [k, .5 + .5 * s[k]])), pt = {}; for (let i = 1; i <= 9; i++) pt['e' + i] = i === s.type ? 3 : 0; for (const g in GR) for (const k of GR[g]) pt[k] = (g === 'sp' ? 2.4 : 1.7) * s[k]; return E.make(t, pt); };
    for (const kind of ['good', 'random', 'hard']) for (let i = 0; i < each; i++) {
      const a = soul(), ta = truth(a), n = out.length + 1; let b = soul(); if (kind !== 'random') { let best = null; for (let k = 0; k < 40; k++) { const c = soul(), v = E.pairOf(ta, truth(c)).total * (kind === 'good' ? 1 : -1); if (best === null || v > best) { best = v; b = c; } } }
      const age = 20 + Math.floor(r() * r() * 14), com = pick(['litvish', 'hasidic', 'sephardi', 'dati']), learn = com === 'dati' ? 'work' : pick(['full', 'half', 'work']), more = r() < .6;
      const prof = (g, y) => ({ age: y, status: 'single', kids: 'no', community: com, learn, want: 'yes', places: ['il'], langs: ['he'], ageMin: Math.max(18, g ? y - 2 : y - 6), ageMax: g ? y + 7 : y + 2, statusOk: ['single'], kidsOk: 'no', communityOk: more && com !== 'dati' ? ['litvish', 'hasidic', 'sephardi'] : [com], learnOk: more ? ['full', 'half', 'work'] : [learn], ...(g ? {} : { kohen: 'no' }) });
      const mk = (g, s, y, nm) => ({ id: 'f' + n + (g ? 'w' : 'm'), name: nm + ' ' + n, contact: '', gender: g ? 'f' : 'm', fake: true, couple: n, kind, done: true, profile: prof(g, y), answers: fill(s) });
      out.push({ n, kind, ta, tb: truth(b), sa: a, sb: b, m: mk(0, a, age, MEN[(n - 1) % 20]), w: mk(1, b, Math.max(18, age - Math.floor(r() * 3)), WOM[(n - 1) % 20]) });
    }
    return out;
  }
  function report(cs) {
    const men = cs.map(c => c.m), wom = cs.map(c => c.w), mean = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0), rows = cs.map(c => { const t = E.score(c.m, c.w); return { c, ...t, rankM: wom.filter(w => E.score(c.m, w).total > t.total).length + 1, rankW: men.filter(m => E.score(m, c.w).total > t.total).length + 1 }; });
    const by = k => rows.filter(x => x.c.kind === k); let win = 0; for (const g of by('good')) for (const h of by('hard')) win += g.total > h.total ? 1 : 0;
    const beat = x => 1 - (x.rankM + x.rankW - 2) / 2 / Math.max(1, cs.length - 1); return { rows, avg: Object.fromEntries(['good', 'random', 'hard'].map(k => [k, mean(by(k).map(x => x.total))])), beat: Object.fromEntries(['good', 'random', 'hard'].map(k => [k, mean(by(k).map(beat))])), win: win / (by('good').length * by('hard').length) };
  }
  const API = { couples, report, rng }; if (node) module.exports = API; else root.QS = API;
})(typeof window !== 'undefined' ? window : globalThis);
