(function (root) {
  const D = typeof module !== 'undefined' ? require('./data.js') : root.QD;
  const M = { attach: ['Closeness and space (attachment)', 14], wants: ['What was asked for and what is received', 14], needs: ['On a hard day: need and giving', 12], ennea: ['Enneagram', 10], instinct: ['Instincts', 9], mbti: ['MBTI', 9], heat: ['Arguing and making up', 7], love: ['Love languages', 8], mission: ['Life goals', 8], money: ['Money', 3], sore: ['Sensitive spots', 2], axes: ['The six axes', 2], commit: ['Commitment', 1], action: ['Action style (Kolbe)', 1] };
  const BANDS = { strong: 60, check: 55 }, GUARD = { chase: .62, wants: .37 }, LET = { ei: .15, sn: .35, ft: .25, jp: .25 }, NEED = ['feel', 'calm', 'fix', 'space'], LOVE = ['words', 'time', 'deeds', 'gifts'], INST = ['sp', 'so', 'sx'], GOAL = ['family', 'spirit', 'achieve', 'help', 'calm', 'new'], AXK = ['give', 'hold', 'balance', 'drive', 'yield', 'bond'], ACK = ['dig', 'track', 'spark', 'build'], REP = ['sorry', 'plan', 'warm', 'talk', 'go'], QUA = ['calm', 'warm', 'loyal', 'fun', 'order', 'deep', 'strong', 'free'];
  const TNAME = { 1: 'the Reformer', 2: 'the Giver', 3: 'the Achiever', 4: 'the Individualist', 5: 'the Investigator', 6: 'the Loyalist', 7: 'the Adventurer', 8: 'the Challenger', 9: 'the Peacemaker' };
  const H = 1, O = .65, L = .3;
  const ENN = {
    '1-1': [L, "Both have high standards and may keep correcting each other"],
    '1-2': [O, "Both care for everyone, and need to learn to say what they need"],
    '1-3': [O, "An efficient team that must remember to rest"],
    '1-4': [O, "Order versus feeling: each can both balance and irritate"],
    '1-5': [O, "Calm and honest, and need to show more warmth"],
    '1-6': [H, "Two responsible people you can rely on"],
    '1-7': [O, "One brings order and one joy, as long as they do not become parent and child"],
    '1-8': [L, "Two strong wills that may clash"],
    '1-9': [H, "One calms and one drives"],
    '2-2': [L, "Both give, and both wait to be given to"],
    '2-3': [O, "A warm, successful couple that must look after the relationship itself"],
    '2-4': [H, "Both speak feelings and grow close easily"],
    '2-5': [O, "One wants closeness and one quiet, and they complete each other if they talk about it"],
    '2-6': [H, "A devoted and caring home"],
    '2-7': [O, "Warm and happy, but they put off hard talks"],
    '2-8': [H, "One softens and one protects"],
    '2-9': [O, "Very pleasant, but it is hard for them to say what they want"],
    '3-3': [L, "Two engines, and little time for home"],
    '3-4': [H, "Success and depth: each completes the other"],
    '3-5': [O, "Efficient and smart, and need closeness too"],
    '3-6': [H, "One gives courage and one caution"],
    '3-7': [L, "Both run forward, and no one stops"],
    '3-8': [L, "Both want to lead"],
    '3-9': [H, "One gives direction and one gives rest"],
    '4-4': [L, "One's feeling amplifies the other's"],
    '4-5': [H, "Both love depth"],
    '4-6': [O, "Feeling and loyalty, when there is enough reassurance"],
    '4-7': [O, "One deep and one light: complementary, but not always understanding"],
    '4-8': [L, "A lot of intensity and storms from both sides"],
    '4-9': [H, "One calms and one awakens"],
    '5-5': [O, "Quiet and respect, and closeness must be initiated"],
    '5-6': [H, "Both think carefully and prepare"],
    '5-7': [O, "One brings movement and one depth, with different energy"],
    '5-8': [H, "One understands and one carries out"],
    '5-9': [H, "A quiet home without pressure"],
    '6-6': [L, "Very loyal, and worry twice as much"],
    '6-7': [L, "Caution versus optimism, a recurring argument about risks"],
    '6-8': [H, "One protects and one is loyal"],
    '6-9': [H, "Steady and calming, even if they decide slowly"],
    '7-7': [L, "Lots of fun, and they run from hard things"],
    '7-8': [L, "Lots of power, and no one stops"],
    '7-9': [H, "Joy and calm together"],
    '8-8': [L, "Both want to decide"],
    '8-9': [H, "One strong and one calming"],
    '9-9': [O, "A quiet home where it is hard to say what bothers you"] };
  const AX = { give: 'Giving', hold: 'Boundaries', balance: 'Harmony', drive: 'Drive', yield: 'Yielding', bond: 'Connection' };
  const AXT = {
    'give-give': [O, "Two givers, who need to learn to receive too"],
    'give-hold': [H, "Giving and boundaries complete each other"],
    'balance-give': [H, "A warm and understanding home"],
    'drive-give': [O, "Great power together, as long as one does not only serve the other"],
    'give-yield': [H, "Very few quarrels"],
    'bond-give': [H, "Much closeness and warmth"],
    'hold-hold': [L, "Both stand their ground"],
    'hold-yield': [O, "Smooth on the outside, but one may always give in"],
    'drive-hold': [O, "They do a lot, and need to rest"],
    'balance-hold': [L, "Direct versus gentle, so it is easy to misunderstand"],
    'bond-hold': [O, "Both loyal, and show it differently"],
    'yield-yield': [O, "Very quiet, but hard to decide"],
    'drive-yield': [O, "Complementary, if the leader remembers to ask"],
    'bond-yield': [H, "Soft closeness without drama"],
    'drive-drive': [L, "Both are running, and the home waits"],
    'balance-drive': [O, "One fast and one sensitive"],
    'bond-drive': [O, "One builds outside and one at home"],
    'balance-balance': [O, "They understand each other, but do not say what they want"],
    'balance-bond': [H, "Feeling and devotion go well together"],
    'bond-bond': [O, "Very devoted, and alarmed by any distance"],
    'balance-yield': [H, "A soft home, with no need to win"] };
  const ACT = { 'dig-dig': [0.8, "Both check first"], 'dig-track': [1, "One checks and one organizes"], 'dig-spark': [0.3, "One checks everything and one has already started"], 'build-dig': [0.7, "One reads and one tries"], 'track-track': [0.8, "Both work in order"], 'spark-track': [0.3, "Order versus a quick start"], 'build-track': [1, "One organizes and one carries out"], 'spark-spark': [0.7, "Both start fast"], 'build-spark': [1, "One initiates and one builds"], 'build-build': [0.8, "Both like working with their hands"] };
  const NAMES = { n: { feel: 'Someone who understands him', calm: 'A calm person', fix: 'Help with a solution', space: 'Quiet' }, l: { words: 'Kind words', time: 'Time together', deeds: 'Acts of help', gifts: 'Gifts' }, i: { sp: 'Security and money', so: 'A place in the community', sx: 'The closest person' }, t: { family: 'Family', spirit: 'Torah and spirituality', achieve: 'Success', help: 'Giving to others', calm: 'A quiet life', new: 'New experiences' }, k: { dig: 'Checks', track: 'Organizes', spark: 'Initiates', build: 'Builds' } };
  const TG = { 1: [.1, .25, .5, .15], 2: [.6, .2, .2, 0], 3: [.1, .2, .6, .1], 4: [.7, .1, 0, .2], 5: [0, .1, .3, .6], 6: [.3, .3, .3, .1], 7: [.1, .5, .2, .2], 8: [.05, .3, .6, .05], 9: [.2, .5, 0, .3] };
  const TL = { 1: [.1, .2, .6, .1], 2: [.3, .1, .35, .25], 3: [.2, .1, .4, .3], 4: [.4, .3, .05, .25], 5: [.1, .5, .3, .1], 6: [.1, .35, .45, .1], 7: [.2, .4, .05, .35], 8: [.05, .15, .5, .3], 9: [.1, .5, .3, .1] };
  const QN = { calm: ['Calm', 'Calm', 'Calm'], warm: ['Warmth and care', 'Warm and caring', 'Warm and caring'], loyal: ['Loyalty and stability', 'Loyal and steady', 'Loyal and steady'], fun: ['Joy and humor', 'Cheerful and funny', 'Cheerful and funny'], order: ['Order and responsibility', 'Organized and responsible', 'Organized and responsible'], deep: ['Depth', 'Thinks deeply', 'Thinks deeply'], strong: ['Leadership', 'Knows how to lead', 'Knows how to lead'], free: ['Independence', 'Independent', 'Independent'] };
  const REPN = { sorry: 'An apology', plan: 'A plan', warm: 'A sign that things are good again', talk: 'A calm talk', go: 'Time alone' };
  const key = (a, b) => (a < b ? a + '-' + b : b + '-' + a), mean = a => a.reduce((x, y) => x + y, 0) / a.length, clip = v => Math.max(0, Math.min(1, v));
  const both = (a, b) => (2 * Math.min(a, b) + Math.max(a, b)) / 3;
  const share = o => { const w = Object.entries(o).map(([k, u]) => [k, 3 ** u]), s = w.reduce((t, x) => t + x[1], 0); return Object.fromEntries(w.map(([k, x]) => [k, x / s])); };
  const meet = (p, q) => { const ks = Object.keys(p), m = 1 / ks.length; return ks.reduce((t, k) => t + (p[k] - m) * (q[k] - m), 0); }, side = (a, b) => 4 * (a - .5) * (b - .5);
  const table = (p, q, T) => { let s = 0; for (const a in p) for (const b in q) s += p[a] * q[b] * T[key(a, b)][0]; return s; };
  const whole = o => { const m = Object.values(o).reduce((a, b) => a + b, 0) || 1; return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v / m])); };
  const gets = (need, give) => Object.keys(need).reduce((t, k) => t + need[k] * give[k], 0), top = o => Object.keys(o).sort((a, b) => o[b] - o[a])[0], sorted = o => Object.keys(o).sort((a, b) => o[b] - o[a]);
  const GRID = Object.fromEntries(D.LIST.map(q => [q.id, [...new Set(q.o.flatMap(o => Object.keys(o.k)))].map(k => { const v = q.o.map(o => o.k[k] || 0), a = mean(v); return { k, v, a, up: Math.max(...v) - a, dn: a - Math.min(...v) }; })]));
  const ALL = [...new Set(D.LIST.flatMap(q => GRID[q.id].map(g => g.k)))], SCAL = ['ei', 'sn', 'ft', 'jp', 'anx', 'avo', 'save', 'commit', 'critic', 'unseen', 'loud', 'now', 'direct'];
  const SURE = { ei: .8, sn: .8, ft: 1, jp: .9, anx: .65, avo: .65, save: .55, commit: .4, critic: .4, unseen: .4, loud: .3, now: .5, direct: .65 };
  const memo = new WeakMap();
  function read(p) {
    if (memo.has(p.answers)) return memo.get(p.answers);
    const pt = Object.fromEntries(ALL.map(k => [k, 0])), up = { ...pt }, dn = { ...pt };
    for (const q of D.LIST) { const c = p.answers[q.id]; if (c == null || !q.o[c]) continue; for (const g of GRID[q.id]) { pt[g.k] += g.v[c] - g.a; up[g.k] += g.up; dn[g.k] += g.dn; } }
    const t = {}; for (const k of SCAL) t[k] = clip(.5 + .5 * SURE[k] * (pt[k] >= 0 ? (up[k] ? pt[k] / up[k] : 0) : pt[k] / dn[k]));
    const r = make(t, pt); const ord = D.LIST.map(q => D.order(String(p.id || ''), q).indexOf(p.answers[q.id])), same = Math.max(...[0, 1, 2, 3, 4, 5].map(i => ord.filter(x => x === i).length));
    r.doubt = same >= 30 ? 'An answer in the same place on the screen was chosen almost every time' : ''; memo.set(p.answers, r); return r;
  }
  function make(t, pt) {
    const g = (pre, ks, by = .7) => share(Object.fromEntries(ks.map(k => [k, by * (pt[pre + k] || 0)])));
    const r = { t, ennea: g('e', [1, 2, 3, 4, 5, 6, 7, 8, 9], 1), inst: g('', INST, .5), axes: g('ax_', AXK), goals: g('t_', GOAL), act: g('k_', ACK), need: g('n_', NEED), lneed: g('l_', LOVE), rep: g('r_', REP), want: g('w_', QUA) }, e = r.ennea;
    const byType = (T, i) => Object.keys(T).reduce((s, k) => s + e[k] * T[k][i], 0);
    r.give = whole(Object.fromEntries(NEED.map((k, i) => [k, .4 * r.need[k] + .35 * byType(TG, i) + .25 * (k === 'feel' ? t.ft : k === 'fix' ? 1 - t.ft : .5) / 2])));
    r.lgive = whole(Object.fromEntries(LOVE.map((k, i) => [k, .6 * r.lneed[k] + .4 * byType(TL, i)])));
    const raw = { calm: e[9] + .5 * e[5] - .5 * e[4] - .3 * e[8] + .6 * (1 - t.anx), warm: e[2] + .5 * e[9] + .7 * t.ft + .5 * r.need.feel, loyal: e[6] + .5 * e[1] + .6 * t.commit + .5 * r.inst.sp, fun: e[7] + .4 * t.ei + .6 * r.goals.new, order: e[1] + .8 * t.jp + .8 * r.act.track, deep: e[4] + e[5] + .7 * (1 - t.sn), strong: e[8] + .6 * e[3] + r.axes.drive + .3 * (1 - t.ft), free: e[5] + .7 * t.avo + .8 * r.axes.hold };
    r.raw = raw; r.qual = Object.fromEntries(QUA.map(k => [k, clip(.5 + .22 * (raw[k] - AVG[k][0]) / AVG[k][1])]));
    r.letters = ['ei', 'sn', 'ft', 'jp'].map(k => (Math.abs(t[k] - .5) < .05 ? '?' : t[k] > .5 ? k[0] : k[1]).toUpperCase()).join('');
    r.type = +top(r.ennea); r.style = t.anx >= .6 ? (t.avo >= .6 ? 'both' : 'close') : t.avo >= .6 ? 'space' : 'steady'; r.doubt = ''; return r;
  }
  const AVG = { calm: [.41, .35], warm: [.64, .35], loyal: [.62, .33], fun: [.43, .31], order: [.72, .37], deep: [.56, .35], strong: [.49, .34], free: [.55, .35] };
  const NORM = { attach: [.566, .089], wants: [.481, .048], needs: [-.004, .054], ennea: [.698, .200], instinct: [.000, .084], mbti: [.001, .079], heat: [-.000, .096], love: [-.004, .042], mission: [.001, .048], money: [.818, .116], sore: [.585, .097], axes: [.743, .075], commit: [.469, .112], action: [.732, .066] };
  const mw = (x, y) => (x.gender === 'm' ? [x, y] : [y, x]);
  const score = (x, y) => { const [m, w] = mw(x, y); return pairOf(read(m), read(w)); };
  function pairOf(r, s) {
    const a = r.t, b = s.t, chase = Math.max(Math.min(a.anx, b.avo), Math.min(b.anx, a.avo)), pace = side(a.now, b.now), tone = side(a.direct, b.direct);
    const toM = meet(r.need, s.give), toW = meet(s.need, r.give), lM = meet(r.lneed, s.lgive), lW = meet(s.lneed, r.lgive), wM = gets(r.want, s.qual), wW = gets(s.want, r.qual), avg = k => (a[k] + b[k]) / 2;
    const hit = (p, o) => (p.t.critic * (.5 * o.t.direct + .5 * Math.min(1, 2 * (o.ennea[1] + o.ennea[8]))) + p.t.unseen * (1 - o.qual.warm) + p.t.loud * (1 - o.qual.calm)) / 1.5;
    const parts = {
      attach: 1 - (.6 * chase + .25 * avg('avo') + .15 * avg('anx')), wants: both(wM, wW), needs: both(toM, toW), love: both(lM, lW), ennea: table(r.ennea, s.ennea, ENN), instinct: meet(r.inst, s.inst),
      mbti: Object.keys(LET).reduce((t, k) => t + LET[k] * side(a[k], b[k]), 0), heat: .4 * pace + .3 * tone + 3 * meet(r.rep, s.rep), mission: meet(r.goals, s.goals),
      money: 1 - Math.abs(a.save - b.save) - .4 * Math.max(0, .5 - avg('save')), sore: 1 - (hit(r, s) + hit(s, r)) / 2, axes: table(r.axes, s.axes, AXT), commit: both(a.commit, b.commit), action: table(r.act, s.act, ACT) };
    const rawParts = { ...parts }; for (const k in parts) parts[k] = clip(.5 + .2 * (parts[k] - NORM[k][0]) / NORM[k][1]);
    const total = Object.keys(M).reduce((t, k) => t + M[k][1] * parts[k], 0), guards = [];
    if (chase >= GUARD.chase) guards.push('One needs a lot of closeness and the other a lot of space'); if (wM < GUARD.wants) guards.push('She does not look like what he asked for'); if (wW < GUARD.wants) guards.push('He does not look like what she asked for');
    const shown = Math.round(total); let band = shown >= BANDS.strong ? 'strong' : shown >= BANDS.check ? 'check' : 'low'; if (band === 'strong' && guards.length) band = 'check';
    return { total, shown, band, parts, rawParts, guards, d: { r, s, toM, toW, lM, lW, wM, wW, chase, pace } };
  }
  const THIRD = { need: [-.024, .013], love: [-.019, .009], want: [.459, .517] }, say3 = k => v => (v >= THIRD[k][1] ? 'yes' : v >= THIRD[k][0] ? 'partly' : 'a little'), got = say3('need'), gotL = say3('love'), gotQ = say3('want');
  const STY = { steady: ['is calm in the relationship', 'is calm in the relationship'], close: ['needs a lot of closeness', 'needs a lot of closeness'], space: ['needs a lot of space', 'needs a lot of space'], both: ['needs both a lot of closeness and a lot of space', 'needs both a lot of closeness and a lot of space'] };
  function explain(x, y) {
    const [m, w] = mw(x, y), z = score(m, w), { r, s } = z.d, a = r.t, b = s.t, N = NAMES, her = x => x.replace('him', 'her'), low = x => x.toLowerCase(), com = GOAL.map(k => [k, Math.min(r.goals[k], s.goals[k])]).sort((p, q) => q[1] - p[1]).filter(p => p[1] >= .2).slice(0, 2).map(p => low(N.t[p[0]]));
    const ax = [top(r.axes), top(s.axes)], ac = [top(r.act), top(s.act)], dif = ['ei', 'sn', 'ft', 'jp'].filter(k => Math.abs(a[k] - b[k]) >= .5).length, two = o => sorted(o).slice(0, 2), qn = o => two(o).map(k => low(QN[k][0])).join(' and ');
    const say = {
      attach: `He ${STY[r.style][0]}, she ${STY[s.style][1]}.`, wants: `He asked for ${qn(r.want)}. She looks like that: ${gotQ(z.d.wM)}. She asked for ${qn(s.want)}. He looks like that: ${gotQ(z.d.wW)}.`,
      needs: `He mainly needs ${low(N.n[top(r.need)])}, and gets it from her: ${got(z.d.toM)}. She mainly needs ${low(her(N.n[top(s.need)]))}, and gets it from him: ${got(z.d.toW)}.`,
      ennea: `He is a ${r.type} (${TNAME[r.type]}), she is a ${s.type} (${TNAME[s.type]}). ${ENN[key(r.type, s.type)][1]}.`, instinct: `His strongest: ${low(N.i[top(r.inst)])}. Her strongest: ${low(N.i[top(s.inst)])}.`, mbti: `He is ${r.letters}, she is ${s.letters}. ${dif ? `A big gap in ${dif} of the 4 letters.` : 'No big gap in any letter.'}`,
      heat: `${z.d.pace <= -.12 ? 'One wants to finish at once and one needs a break.' : 'Their pace in an argument fits.'} To make up he needs ${low(REPN[top(r.rep)])}, she needs ${low(REPN[top(s.rep)])}.`,
      love: `He mainly needs ${low(N.l[top(r.lneed)])}, and gets it from her: ${gotL(z.d.lM)}. She mainly needs ${low(N.l[top(s.lneed)])}, and gets it from him: ${gotL(z.d.lW)}.`, mission: com.length ? `Important to both: ${com.join(', ')}.` : 'There is no one goal that is very important to both.',
      money: Math.abs(a.save - b.save) >= .4 ? `${a.save > b.save ? 'He saves more than she does' : 'She saves more than he does'}.` : a.save + b.save < .8 ? 'Both like to spend.' : 'A similar approach to money.',
      sore: z.parts.sore >= .62 ? 'Their habits do not hurt the sensitive spots.' : "One's habits can hurt a sensitive spot of the other.", axes: `His: ${AX[ax[0]]}, hers: ${AX[ax[1]]}. ${AXT[key(...ax)][1]}.`,
      commit: Math.min(a.commit, b.commit) >= .6 ? 'Both lean on loyalty and stability.' : Math.max(a.commit, b.commit) >= .6 ? 'One leans on stability, and one needs more renewal.' : 'Both need renewal to feel they chose well.', action: `His: ${low(N.k[ac[0]])}, hers: ${low(N.k[ac[1]])}. ${ACT[key(...ac)][1]}.` };
    const ks = Object.keys(M); return { ...z, say, good: ks.filter(k => z.parts[k] >= SPLIT[k][1]), effort: ks.filter(k => z.parts[k] <= SPLIT[k][0]) };
  }
  const SPLIT = Object.fromEntries(Object.keys(M).map(k => [k, [.38, .63]]));
  const TAG = { ei: ['E, energy from people', 'I, energy from quiet'], sn: ['S, details', 'N, ideas'], ft: ['F, feeling', 'T, logic'], jp: ['J, order and plan', 'P, flexibility'], anx: ['Need for closeness'], avo: ['Need for space'], critic: ['Sensitivity to criticism'], unseen: ['Sensitivity to lack of attention'], loud: ['Sensitivity to a raised voice'], now: ['Talk right away', 'Wait and calm down'], direct: ['Direct speech', 'Gentle speech'], sp: ['Instinct: security and home'], so: ['Instinct: social and community'], sx: ['Instinct: the closest person'] };
  const NEEDN = { feel: 'Understanding', calm: 'Calm', fix: 'Solution', space: 'Space' }, PREF = { n: ['Need', NEEDN], l: ['Love language', NAMES.l], t: ['Goal', NAMES.t], ax: ['Axis', AX], k: ['Style', NAMES.k], r: ['Making up', REPN], w: ['Looking for', Object.fromEntries(QUA.map(k => [k, QN[k][0]]))] };
  function tags(o) {
    const L = [], types = Object.keys(o.k).filter(k => /^e[1-9]$/.test(k)).map(k => k[1]); if (types.length) L.push(types.length > 1 ? `Enneagram ${types.slice(0, -1).join(', ')} or ${types[types.length - 1]}` : `${Math.max(...types.map(t => o.k['e' + t])) < 1 ? 'A little ' : ''}Enneagram ${types[0]} (${TNAME[types[0]]})`);
    for (const k in o.k) { const v = o.k[k]; if (/^e[1-9]$/.test(k)) continue; if (k === 'save') { if (v !== .5) L.push(v > .5 ? 'Saving' : 'Enjoying money'); continue; } if (k === 'commit') { L.push(v > .5 ? 'Stability' : 'Renewal'); continue; } const [p, x] = k.split('_'), few = Math.abs(v) < 1 ? 'A little: ' : ''; L.push(few + (x ? `${PREF[p][0]}: ${PREF[p][1][x]}` : TAG[k][v > 0 ? 0 : 1])); }
    return L.length ? L.join(' · ') : 'In the middle, adds to neither side';
  }
  const TOPIC = { ei: 'mbti', sn: 'mbti', ft: 'mbti', jp: 'mbti', sp: 'instinct', so: 'instinct', sx: 'instinct', anx: 'attach', avo: 'attach', unseen: 'sore', critic: 'sore', loud: 'sore', now: 'heat', direct: 'heat', save: 'money', commit: 'commit', n: 'needs', l: 'love', r: 'heat', t: 'mission', k: 'action', ax: 'axes', w: 'wants' };
  const topics = q => { const c = {}; for (const o of q.o) for (const k in o.k) { const t = /^e[1-9]$/.test(k) ? 'ennea' : TOPIC[k.split('_')[0]]; c[t] = Math.max(c[t] || 0, Math.abs(o.k[k])); } return Object.keys(c).sort((a, b) => c[b] - c[a] || M[b][1] - M[a][1]).filter(t => c[t] >= .7); };
  const sources = q => { const m = new Map(); for (const [l, n] of q.src) m.set(l, [...(m.get(l) || []), ...(n ? String(n).split(',') : [])]); return [...m].map(([l, n]) => ({ name: D.LINK[l][0], url: D.LINK[l][1], at: n.length ? ` (${n.length > 1 ? (l === 'collive' ? 'items' : 'questions') : (l === 'collive' ? 'item' : 'question')} ${n.sort((a, b) => a - b).join(', ')})` : '' })); };
  const validAnswers = a => !!a && D.LIST.every(q => Number.isInteger(a[q.id]) && a[q.id] >= 0 && a[q.id] < q.o.length);
  function missing(p) {
    const e = [], f = p.profile || {}, okv = (q, v) => q.opts.some(o => o[0] === v); if (!['m', 'f'].includes(p.gender)) e.push('gender'); if (!D.FACTS) return e;
    for (const q of D.CARD) { if (q.only && q.only !== p.gender) continue; const v = f[q.id]; if (q.type === 'number' ? !(Number.isInteger(v) && v >= 18 && v <= 99) : q.type === 'one' ? !okv(q, v) : !(Array.isArray(v) && v.length && v.every(x => okv(q, x)))) e.push(q.id); }
    if (f.ageMin > f.ageMax) e.push('ageMax'); return e;
  }
  const ready = p => !missing(p).length && validAnswers(p.answers);
  function blocks(x, y) {
    if (x.gender === y.gender) return ['Same gender']; const [m, w] = mw(x, y), o = new Set(), has = v => v != null && v !== '', no = (l, v) => Array.isArray(l) && has(v) && !l.includes(v), apart = (a, b) => Array.isArray(a) && Array.isArray(b) && !a.some(k => b.includes(k));
    for (const [f, g] of [[m.profile, w.profile], [w.profile, m.profile]]) {
      if (has(g.age) && ((has(f.ageMin) && g.age < f.ageMin) || (has(f.ageMax) && g.age > f.ageMax))) o.add('Age'); if (no(f.statusOk, g.status)) o.add('Marital status'); if (g.kids === 'yes' && f.kidsOk === 'no') o.add('Existing children');
      if (no(f.communityOk, g.community)) o.add('Community'); if (no(f.learnOk, g.learn)) o.add('Learning and livelihood'); if (f.want === 'yes' && g.want === 'no') o.add('Wanting children'); }
    if (m.profile.kohen === 'yes' && w.profile.status === 'divorced') o.add('Kohen and divorcee');
    if (apart(m.profile.places, w.profile.places)) o.add('Place of residence'); if (apart(m.profile.langs, w.profile.langs)) o.add('Shared language');
    return [...o];
  }
  function matchPool(people, cap = 3, seen = new Set(), used = {}) {
    const ok = people.filter(p => ready(p) && !read(p).doubt), men = ok.filter(p => p.gender === 'm'), women = ok.filter(p => p.gender === 'f'), all = [], n = { ...used }, picks = [], why = {}; ok.forEach(p => (why[p.id] = { passed: 0, good: 0, blocked: {} }));
    for (const m of men) for (const w of women) { if (!!m.fake !== !!w.fake) continue; const b = blocks(m, w); if (b.length) { for (const i of [m.id, w.id]) b.forEach(t => (why[i].blocked[t] = (why[i].blocked[t] || 0) + 1)); continue; }
      const s = score(m, w); for (const i of [m.id, w.id]) { why[i].passed++; if (s.band !== 'low') why[i].good++; } if (s.band !== 'low' && !seen.has(m.id + '~' + w.id)) all.push({ m: m.id, w: w.id, total: s.total, band: s.band }); }
    all.sort((a, b) => (b.band === 'strong') - (a.band === 'strong') || b.total - a.total || (a.m + a.w < b.m + b.w ? -1 : 1));
    for (const p of all) if ((n[p.m] || 0) < cap && (n[p.w] || 0) < cap) { picks.push(p); n[p.m] = (n[p.m] || 0) + 1; n[p.w] = (n[p.w] || 0) + 1; }
    return { picks, all, why, count: n };
  }
  const API = { M, BANDS, GUARD, LET, ENN, AXT, ACT, TNAME, AX, STY, NAMES, QN, REPN, TG, TL, AVG, SPLIT, SURE, tags, topics, sources, GRID, read, make, pairOf, score, explain, missing, validAnswers, ready, blocks, matchPool, share, top, sorted };
  if (typeof module !== 'undefined') module.exports = API; else root.QE = API;
})(typeof window !== 'undefined' ? window : globalThis);
