/*
  peashell.js
  ,}⁂{' — a typewriter-macro candygloss for Aster.

  the grooves and bumps on the bodies of whales,
  the scrimshaw marks pressed into ivory at the maritime museum —
  scored before Man ever got there. peashell is the same instinct:
  structure you can feel with a fingertip, cut with a typewriter.

  it is the dibolite stratum — a linearized symbolic flowchart —
  laid over Aster's imperative JS the way DIBOL lay over PAL-8.
  the house no longer *is* the flowchart. it reads one.

  four suits carry everything:
    ()  entity    a thing, a tag, an atom
    []  list      positional block
    {}  set       key -> value bag
    <>  action    a call; children are its arguments (prefix / rpn)
                  resolves to: a macro, a registered verb, or a page global.

  the tree is written in indentation, OR flattened inline with markers:
    .    a line ends here
    ._   indent the following
    _.   outdent the following   (-. tolerated, same meaning)

  envelopes and conductors are transparent — they mark, they do not nest:
    \/  start      /\  end      ||  conductor      --  section      ~~ ~ comment

  NIHIL VIBRAT NISI PER FREQUENTIAM RETE
*/

(function (root) {
  'use strict';

  // -------------------------------------------------------------------
  // the known glyphs — first token on a line. anything else is a bare word.
  const SUITS = new Set(['()', '[]', '{}', '<>']);

  // markers that carve but do not nest: their children rise to the parent.
  const TRANSPARENT = new Set([
    // bridge: oe's start/stop dialects alias to the canon fences \/ /\
    '_-', '-_', 'o-', '-o', '_o', 'o_', 'GO', 'STOP',
    'root', '\\/', '/\\', '||', '--', '//', '\\\\'
  ]);

  // -------------------------------------------------------------------
  // 0. inline expander — . / ._ / _. become real lines and real indent.
  //    if the source carries no inline markers, it passes through untouched.
  function expandInline(src) {
    if (!/(^|\s)(\.|\._|_\.|-\.)(\s|$)/.test(src)) return src;

    const toks = src.split(/\s+/).filter(Boolean);
    const out = [];
    let indent = 0;
    let line = [];
    const flush = () => {
      if (line.length) { out.push('  '.repeat(indent) + line.join(' ')); line = []; }
    };
    for (const t of toks) {
      if (t === '.') flush();
      else if (t === '._') { flush(); indent++; }
      else if (t === '_.' || t === '-.') { flush(); indent = Math.max(0, indent - 1); }
      else line.push(t);
    }
    flush();
    return out.join('\n');
  }

  // -------------------------------------------------------------------
  // 1. reader — a stack fold over physical lines.
  //    indentation descends; outdentation pops. comments and blanks fall away.
  function readPeashell(src) {
    const rawlines = expandInline(src).split('\n');

    const root2 = { glyph: 'root', val: '', kids: [] };
    const stack = [{ node: root2, indent: -1 }];

    for (const rawline of rawlines) {
      // split a ~~ / ~ label off: kept on the node, ignored by eval.
      let label = '';
      let code = rawline;
      const t = code.indexOf('~');
      if (t !== -1) { label = code.slice(t).replace(/^~+\s?/, '').trim(); code = code.slice(0, t); }
      if (!code.trim()) continue;                    // a bare label / comment line

      const indent = code.length - code.trimStart().length;
      const parts = code.trim().split(/\s+/);
      let glyph = parts.shift();
      const val = parts.join(' ');

      if (/^-+$/.test(glyph)) glyph = '--';           // any dash-run is a section marker

      const node = { glyph, val, kids: [], label };
      while (indent <= stack[stack.length - 1].indent) stack.pop();
      stack[stack.length - 1].node.kids.push(node);
      stack.push({ node, indent });
    }
    return root2;
  }

  // -------------------------------------------------------------------
  // 2. atoms — a bare token becomes a number if it looks like one, else a string.
  function atomVal(tok) {
    if (tok === undefined || tok === '') return undefined;
    const n = Number(tok);
    return Number.isNaN(n) ? tok : n;
  }

  // -------------------------------------------------------------------
  // 3. the macro table — actions the <> suit can name (by word or by glyph).
  const MACROS = {
    // arithmetic, prefix / rpn
    'add': a => a.flat(Infinity).reduce((s, x) => s + x, 0),
    '++': a => a.flat(Infinity).reduce((s, x) => s + x, 0),
    'subtract': a => { const f = a.flat(Infinity); return f.slice(1).reduce((s, x) => s - x, f[0]); },
    '--': a => { const f = a.flat(Infinity); return f.slice(1).reduce((s, x) => s - x, f[0]); },
    'multiply': a => a.flat(Infinity).reduce((s, x) => s * x, 1),
    'mult': a => a.flat(Infinity).reduce((s, x) => s * x, 1),   // your spelling, welcomed
    '*': a => a.flat(Infinity).reduce((s, x) => s * x, 1),
    '%>': a => a.flat(Infinity).reduce((s, x) => s * x, 1),   // multiply
    'divide': a => { const f = a.flat(Infinity); return f.slice(1).reduce((s, x) => s / x, f[0]); },
    '%<': a => { const f = a.flat(Infinity); return f.slice(1).reduce((s, x) => s / x, f[0]); },

    // strings
    'concat': a => a.join(''),
    "''": a => a.join(''),          // the '' join
    'enquote': a => '"' + a.join('') + '"',
    'nq': a => String(a.join('')).replace(/^['"]|['"]$/g, ''),
    'space-outer': a => ' ' + a.join('') + ' ',

    // colour: hex byte-pairs -> #rrggbb(aa). a lone '#' is garnish, dropped.
    // no fourth pair means no alpha.
    'trimhex32': a => '#' + a.map(String).filter(x => x !== '#').join(''),

    // canon quotation combinator (oe legend: "" quadquote)
    'quadquote': a => '"' + a.join('\n') + '"',
    '""':        a => '"' + a.join('\n') + '"',

    // output (oe legend: >- send to output). prints, then passes the value on.
    '>-': a => { const v = a.length <= 1 ? a[0] : a; console.log(v); return v; }
  };

  // -------------------------------------------------------------------
  // 3b. verbs — the stations a <> may name beyond arithmetic.
  //     a chart calls the house's own hands (getCodeMirror, loadYAML, …)
  //     by naming them: a registered verb first, then any page global.
  const VERBS = {};
  const ENV = {};   // bindings: _= assigns, () resolves -- the input registers behind a sum.
  function defverb(name, fn) {
    if (MACROS[name]) advise(name);   // she clears her throat; she never bars the door
    VERBS[name] = fn;
    return fn;
  }

  // advisories authored IN peashell (suimorphic), read by peashell.
  function advisoriesFrom(src) {
    const out = {};
    (function walk(n) {
      if (n.glyph === '{}' && n.val === 'advisories') {
        for (const k of n.kids) out[k.glyph] = k.label || k.val || '';
      }
      n.kids.forEach(walk);
    })(readPeashell(src || ''));
    return out;
  }

  function advise(name) {
    const msg = advisoriesFrom(peashell.advisories)[name];
    if (msg) console.info('peashell advisory [' + name + ']: ' + msg);
    else console.info('peashell: [' + name + '] now shadows a built-in (hand > handbook, yours to do).');
  }

  function applyAction(name, args) {
    // hand > handbook: the author's own word wins first, then the page,
    // then the built-in macro as graceful fallback. permissive override, first class.
    // one contract: every action receives the evaluated child-list as an array (args).
    if (VERBS[name]) return VERBS[name](args);              // your hand (a registered verb)
    const g = root[name];                                   // the page's own hand (a global fn)
    if (typeof g === 'function') return g(args);
    if (MACROS[name]) return MACROS[name](args);            // the handbook (built-in macro)
    console.warn('peashell: unknown action <>', name);
    return args;
  }

  // -------------------------------------------------------------------
  // 4. evaluate — reduce a node to a JS value (number, string, list, set),
  //    firing any <> deeds in order as it goes.
  function evaluate(node) {
    if (!node) return undefined;

    if (TRANSPARENT.has(node.glyph)) {
      // a program yields the value out front -- its last statement (>- sends to output).
      const vals = node.kids.map(evaluate).filter(v => v !== undefined);
      return vals.length ? vals[vals.length - 1] : undefined;
    }

    switch (node.glyph) {
      case '<>':
        return applyAction(node.val, node.kids.map(evaluate));
      case '>-': case '>^': case '>|':
        return applyAction(node.glyph, node.kids.map(evaluate));
      case '()':
        // entity/atom: children -> reduce; a bound name -> its value; else a literal.
        if (node.kids.length) return evaluate({ glyph: 'root', kids: node.kids, val: '' });
        return Object.prototype.hasOwnProperty.call(ENV, node.val) ? ENV[node.val] : atomVal(node.val);
      case '_=': case '=>': {
        // assign: _= name (child value | inline value). the input register behind a sum.
        const rest = (node.val || '').trim();
        const sp = rest.indexOf(' ');
        const name = sp === -1 ? rest : rest.slice(0, sp);
        const value = node.kids.length
          ? evaluate({ glyph: 'root', kids: node.kids, val: '' })
          : atomVal(sp === -1 ? '' : rest.slice(sp + 1).trim());
        ENV[name] = value;
        return value;
      }
      case '=_':
        delete ENV[(node.val || '').trim()];
        return undefined;
      case '[]':
        return node.kids.map(evaluate);
      case '{}':
        return setOf(node.kids);
      default:
        // a bare word (or a bare phrase): its whole line is the value
        return node.kids.length ? evaluate({ glyph: 'root', kids: node.kids, val: '' })
                                : atomVal([node.glyph, node.val].filter(Boolean).join(' '));
    }
  }

  // a {} set: each child is a key; its subtree is the value.
  function setOf(kids) {
    const o = {};
    for (const k of kids) o[k.glyph] = valueUnder(k);
    return o;
  }

  // the value beneath a key — bare tokens join with a space; anything richer is evaluated.
  function valueUnder(node) {
    if (!node.kids.length) return atomVal(node.val);
    const allBare = node.kids.every(k => !SUITS.has(k.glyph) && !k.kids.length);
    if (allBare) return node.kids.map(k => k.glyph).join(' ');
    const v = evaluate({ glyph: 'root', kids: node.kids, val: '' });
    return Array.isArray(v) ? v.join(' ') : v;
  }

  // -------------------------------------------------------------------
  // 5. beget — shoot a list, get a living element that knows its line.
  function beget(spec, creator) {
    if (typeof spec === 'string') return document.createTextNode(spec);
    let [tag, ...rest] = spec;
    const el = document.createElement(tag);

    if (rest[0] && rest[0].constructor === Object) {
      for (const [k, v] of Object.entries(rest.shift())) el.setAttribute(k, v);
    }

    el.creator = creator || null;                                  // who shot me
    el.superCreator = creator ? creator.superCreator : el;         // head of the line
    el.realm = () => el.querySelectorAll('*');                     // all below you is yours
    el.reign = fn => el.realm().forEach(fn);                       // sovereign, over-watching

    rest.forEach(kid => { const c = beget(kid, el); if (c) el.appendChild(c); });
    return el;
  }

  // -------------------------------------------------------------------
  // 6. render — map suit nodes into beget-arrays, then beget them.
  //    () with a tag-word is an element; {} is its props; [] holds more elements.
  function specOf(node) {
    if (TRANSPARENT.has(node.glyph)) {
      for (const k of node.kids) { const s = specOf(k); if (s) return s; }
      return null;
    }
    if (node.glyph !== '()') return null;

    const tag = node.val;
    const props = {};
    const kids = [];

    for (const k of node.kids) {
      if (k.glyph === '{}') Object.assign(props, setOf(k.kids));
      else if (k.glyph === '()') { const s = specOf(k); if (s) kids.push(s); }
      else if (k.glyph === '[]') {
        for (const c of k.kids) { const s = specOf(c); if (s) kids.push(s); }
      } else {
        // a bare key sitting directly on the entity is a prop
        props[k.glyph] = valueUnder(k);
      }
    }

    const spec = [tag];
    if (Object.keys(props).length) spec.push(props);
    spec.push(...kids);
    return spec;
  }

  function render(src) {
    const spec = specOf(readPeashell(src));
    return spec ? beget(spec) : null;
  }

  // plant a rendered element (or list of top-level elements) into the page.
  function plant(src, parent) {
    const where = parent || (typeof document !== 'undefined' ? document.body : null);
    const el = render(src);
    if (el && where) where.appendChild(el);
    return el;
  }

  // -------------------------------------------------------------------
  // 7. run — evaluate a chart for its deeds (side effects), in order.
  //    runBlocks reads every <script type="peashell"> on the page and
  //    runs it: the house starting itself from the chart.
  function run(src) { return evaluate(readPeashell(src)); }

  function runBlocks(doc) {
    const d = doc || (typeof document !== 'undefined' ? document : null);
    if (!d) return [];
    return Array.from(d.querySelectorAll('script[type="peashell"]')).map(s => {
      try { return run(s.textContent); }
      catch (e) { console.error('peashell block failed:', e); return undefined; }
    });
  }

  // -------------------------------------------------------------------
  // the public pipe
  const peashell = function (src) { return readPeashell(src); };
  peashell.expandInline = expandInline;
  peashell.read = readPeashell;
  peashell.evaluate = evaluate;
  peashell.eval = src => evaluate(readPeashell(src));
  peashell.render = render;
  peashell.plant = plant;
  peashell.beget = beget;
  peashell.macros = MACROS;
  peashell.verbs = VERBS;
  peashell.defverb = defverb;
  peashell.run = run;
  peashell.runBlocks = runBlocks;
  peashell.advisoriesFrom = advisoriesFrom;

  // advisories -- suimorphic: peashell's own cautions, written in peashell,
  // mutable as grass. reassign peashell.advisories to bend the seminar.
  peashell.advisories = `
() peashell
  {} advisories
    add       ~~ a Dont Do That: you are shadowing built-in add. many disagree - say your piece.
`;

  // expose
  peashell.env = ENV;
  root.peashell = peashell;
  root.beget = root.beget || beget;
  if (typeof module !== 'undefined' && module.exports) module.exports = peashell;

  // -------------------------------------------------------------------
  // a small proof, run once at load: 2 + 2, the peashell way.
  const PROOF = `
    \\/  begin
    <>  add
      ()  2
      ()  2
    /\\  end
  `;
  try {
    const four = peashell.eval(PROOF);
    if (typeof console !== 'undefined') console.log('peashell proof — 2 + 2 =', four);
  } catch (e) { /* silence, the tree still stands */ }

})(typeof globalThis !== 'undefined' ? globalThis : this);
