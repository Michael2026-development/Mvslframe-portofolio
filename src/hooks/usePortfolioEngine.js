import { useEffect } from 'react';

export function usePortfolioEngine() {
  useEffect(() => {
    let initialized = false;
    if (initialized) return undefined;
    initialized = true;
    const cleanups = [];
    const origAdd = window.addEventListener.bind(window);
    const trackWindow = (type, fn, opts) => {
      origAdd(type, fn, opts);
      cleanups.push(() => window.removeEventListener(type, fn, opts));
    };


  var root = document.getElementById('eaRoot');
  if (!root) return;

  /* ------------------------------------------------------------------ *
   *  math helpers
   * ------------------------------------------------------------------ */
  var ol = function (v, min, max) {
    if (min === undefined) min = 0;
    if (max === undefined) max = 1;
    return Math.min(max, Math.max(min, v));
  };
  function Ce(v, a, b) { return ol((v - a) / (b - a)); }   // clamped progress a..b
  function $e(a, b, t) { return a + (b - a) * t; }          // lerp
  function Jt(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; } // easeInOutCubic
  function aa(t) { return 1 - Math.pow(1 - t, 3); }        // easeOutCubic
  function sa(top, total, vh) { return ol(-top / Math.max(1, total - vh)); }          // pin progress
  function xi(g, j, d) {
    return {
      x: $e(g.x, j.x, d), y: $e(g.y, j.y, d), s: $e(g.s, j.s, d),
      r: $e(g.r, j.r, d), ry: $e(g.ry, j.ry, d), o: $e(g.o, j.o, d)
    };
  }
  function rc(w) { return w >= 1024 ? w / 1440 : w >= 768 ? w / 1180 : Math.max(.5, w / 640); }
  function fn(w, h) { return Math.min(rc(w), Math.max(.5, h / 862)); }
  function toggle(el, cls, on) { if (el) el.classList.toggle(cls, !!on); }

  var qn = 8;   // hero deck size
  var ca = 7;   // story deck size

  /* ---- hero deck geometry ---- */
  function ua(i, n, vw, vh) {            // fanned arc across the bottom (landing state)
    var L = fn(vw, vh), v = i - (n - 1) / 2;
    var O = vw < 768 ? Math.min(40, (vw - 150) / (n - 1)) : 120 * L;
    var isPortrait = vh > vw * 1.05;
    var cy = vh * (isPortrait ? .56 : .64);
    return { x: vw / 2 + v * O, y: cy + v * v * 1.2 * L, s: .92 * L, r: v * 2.4, ry: -18, o: 1 };
  }
  function sf(i, n, cx, cy, vw, vh) {    // tight vertical stack (pinned state)
    var O = fn(vw, vh), B = i - (n - 1) / 2;
    return { x: cx + B * 2.5 * O, y: cy - B * 1.8 * O, s: .84 * O, r: B * 1.6 - 5, ry: -10, o: 1 };
  }
  function ec(i, vw, vh) {               // diagonal cascade for "Selected work"
    var T = fn(vw, vh);
    return vw < 768
      ? { x: vw * .27 + i * vw * .13, y: vh * .66 + i * vh * .035, s: .62 * T, r: 0, ry: -8, o: 1 }
      : { x: vw * .473 + i * 155 * T, y: vh * .62 + i * 40 * T, s: T, r: 0, ry: -12, o: 1 };
  }

  /* ---- story deck geometry ---- */
  function uf(i, vw, vh) {               // loose cluster (upper-left → lower-right)
    var T = fn(vw, vh);
    return vw < 768
      ? { x: vw * .2 + i * vw * .1, y: vh * .3 + i * vh * .075, s: .55 * T, r: 0, ry: -6, o: 1 }
      : { x: 190 * T + i * 172 * T, y: vh * .22 + i * vh * .1, s: T, r: 0, ry: -8, o: 1 };
  }
  function lc(vw, vh) {                  // folder panel geometry
    var d = fn(vw, vh);
    if (vw < 768) {
      var L = vw * .88, v = 8, O = (L - 2 * v) / 3;
      return { x: vw * .06, y: vh * .42, w: L, cell: O, gap: v, head: 92 };
    }
    var T = 606 * d;
    return { x: vw - 102 * d - T, y: vh / 2 - 290 * d, w: T, cell: 192 * d, gap: 12 * d, head: 140 * d };
  }
  var fa = [3, -1, 0, 1, 2, 4, 5];       // slot order inside the folder grid (index 1 = info card → hidden)
  function cf(i, vw, vh) {
    var T = lc(vw, vh), L = Math.max(0, fa[i]), v = L % 3, O = Math.floor(L / 3);
    return {
      x: T.x + T.cell / 2 + v * (T.cell + T.gap),
      y: T.y + T.head + T.cell / 2 + O * (T.cell + T.gap),
      s: T.cell / 230, r: 0, ry: 0, o: fa[i] < 0 ? 0 : 1
    };
  }
  function df(g, j, d) { return .18 + .82 * ol((g * (d + 2) - j) / 2); }

  /* ---- featured portrait geometry ---- */
  function ff(p, vw, vh) {               // orange frame expands from a wide flat strip into the centred spotlight
    var T = fn(vw, vh), L = Jt(Ce(p, 0, .5)), v = Math.min(390 * T, vw * .62), O = v * (460 / 390);
    var B = { x: vw * .03, y: vh * .76, w: vw * .94, h: vh * .9 };
    var W = { x: vw / 2 - v / 2, y: vh * .53 - O / 2, w: v, h: O };
    return { x: $e(B.x, W.x, L), y: $e(B.y, W.y, L), w: $e(B.w, W.w, L), h: $e(B.h, W.h, L), rad: $e(18, 16, L) };
  }
  var mobileWallSlots = [
    [0, 0], [1, 0], [2, 0],
    [0, 1], null,   [2, 1],
    [0, 2], null,   [1, 2], [2, 2]
  ];
  function pf(i, vw, vh) {               // wall cards final 5×3 grid (desktop) / 3×3 frame (mobile)
    var T = fn(vw, vh);
    if (vw < 768) {
      var slot = mobileWallSlots[i];
      if (!slot) return null;
      var Bm = vw * .32;
      return { x: vw / 2 + (slot[0] - 1) * Bm, y: vh * [.2, .52, .83][slot[1]] };
    }
    var v = i % 5, O = Math.floor(i / 5), B = 246 * T;
    return { x: vw / 2 + (v - 2) * B, y: vh * [.21, .53, .86][O] };
  }

  /* ---- doodle ball physics ---- */
  function tc(g, j, d, T, L) {
    if (L === undefined) L = 2600;
    for (var a = 0; a < g.length; a++) {
      var v = g[a];
      v.vy += L * T; v.x += v.vx * T; v.y += v.vy * T;
      if (v.y + v.r > d) {
        v.y = d - v.r; v.vy = -v.vy * .28; v.vx *= .92;
        if (Math.abs(v.vy) < 30) v.vy = 0;
      }
      if (v.x - v.r < 0) { v.x = v.r; v.vx = Math.abs(v.vx) * .4; }
      if (v.x + v.r > j) { v.x = j - v.r; v.vx = -Math.abs(v.vx) * .4; }
      v.a += v.vx * T * 180 / (Math.PI * v.r);
    }
    for (var i = 0; i < g.length; i++) {
      for (var k = i + 1; k < g.length; k++) {
        var B = g[i], W = g[k];
        var we = W.x - B.x, Ne = W.y - B.y, te = Math.hypot(we, Ne) || .001, ae = B.r + W.r;
        if (te >= ae) continue;
        var ze = we / te, Me = Ne / te, ne = (ae - te) / 2;
        B.x -= ze * ne; B.y -= Me * ne; W.x += ze * ne; W.y += Me * ne;
        var J = (W.vx - B.vx) * ze + (W.vy - B.vy) * Me;
        if (J < 0) {
          var qe = -1.25 * J / 2;
          B.vx -= qe * ze; B.vy -= qe * Me; W.vx += qe * ze; W.vy += qe * Me;
        }
      }
    }
  }
  function hf(g) { return g.every(function (j) { return Math.abs(j.vx) < 6 && Math.abs(j.vy) < 6; }); }

  /* ------------------------------------------------------------------ *
   *  DOM references
   * ------------------------------------------------------------------ */
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  var nav = $('#eaNav');

  var stage1 = $('#stage1'), pin1 = $('#pin1'), hero = $('#hero'), work = $('#work');
  var heroCards = $$('#heroDeck .ea-card');
  var tag1 = pin1 ? pin1.querySelector('.ea-t1') : null;
  var tag2 = pin1 ? pin1.querySelector('.ea-t2') : null;

  var stage2 = $('#stage2'), pin2 = $('#pin2'), whether = $('#whether'), folder = $('#folder'), vision = $('#vision');
  var storyCards = $$('#storyDeck .ea-card');
  var whetherWords = whether ? Array.prototype.slice.call(whether.querySelectorAll('.ea-sw')) : [];

  var stage3 = $('#stage3'), pin3 = $('#pin3'), lead = $('#lead'), orange = $('#orange');
  var walls = new Array(15).fill(null);
  $$('#stage3 .ea-wall').forEach(function (el) { walls[+el.getAttribute('data-i')] = el; });

  var bands = $('#bands'), bandA = $('#bandA'), bandB = $('#bandB');
  var limeSec = $('#limeSec'), marqueeTrack = $('#marqueeTrack');
  var pilebox = $('#pilebox'), balls = $$('#pilebox .ea-ball');

  /* ------------------------------------------------------------------ *
   *  animation state
   * ------------------------------------------------------------------ */
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var V = mq.matches;                              // reduced-motion flag
  root.classList.toggle('ea-reduce', V);
  root.classList.add('ea-ready');

  var de = performance.now();                      // mount timestamp
  var raf = 0, Fn = de;

  var le = { on: false, bs: [], W: 0, H: 0, started: false };   // pilebox balls

  function Nr(el, st, w, h) {
    if (!el) return;
    el.style.transform = 'translate3d(' + (st.x - w / 2).toFixed(1) + 'px,' + (st.y - h / 2).toFixed(1) + 'px,0)' +
      ' perspective(1400px) rotateY(' + st.ry.toFixed(2) + 'deg) rotate(' + st.r.toFixed(2) + 'deg)' +
      ' scale(' + st.s.toFixed(4) + ')';
    el.style.opacity = st.o.toFixed(3);
  }

  /* ---- pilebox: spawn doodle balls ---- */
  function Gn() {
    var box = pilebox;
    if (!box || le.started) return;
    le.started = true;
    le.W = box.clientWidth;
    le.H = box.clientHeight;
    var n = balls.length;
    var r = le.W < 500 ? 24 : 36;
    le.bs = balls.map(function (q, i) {
      return {
        x: r + le.W * .04 + i * .618 * le.W * .3 % (le.W * .3),
        y: -60 - i * 70 - i % 3 * 30,
        vx: (i % 2 ? 1 : -1) * (40 + i * 37 % 90),
        vy: 0, a: i * 47 % 360, r: r
      };
    });
    if (V || n === 0) {
      for (var k = 0; k < 900; k++) tc(le.bs, le.W, le.H, 1 / 120);
    } else {
      le.on = true;
    }
  }
  function jr() {
    le.bs.forEach(function (b, i) {
      var el = balls[i];
      if (el) el.style.transform = 'translate3d(' + (b.x - b.r).toFixed(1) + 'px,' + (b.y - b.r).toFixed(1) + 'px,0) rotate(' + b.a.toFixed(1) + 'deg)';
    });
  }

  /* ------------------------------------------------------------------ *
   *  main frame (scroll-scrubbed choreography)
   * ------------------------------------------------------------------ */
  function Yn(now) {
    raf = 0;
    var ke = Math.min(.05, (now - Fn) / 1000);
    Fn = now;
    var ge = V ? 99 : (now - de) / 1000;           // seconds since mount
    var q = root.clientWidth;
    var keep = false;

    toggle(nav, 'ea-solid', root.getBoundingClientRect().top < -40);
    if (nav) {
      var docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      nav.style.setProperty('--nav-p', ol(window.scrollY / docMax, 0, 1).toFixed(4));
    }

    /* ================= STAGE 1 — hero → selected work ================= */
    if (stage1 && pin1) {
      var X = pin1.clientHeight;
      var Le = stage1.getBoundingClientRect();
      var _ = sa(Le.top, stage1.offsetHeight, X);

      var ve = Jt(Ce(ge, 1.35, 2.35));             // intro: stack → arc
      var xe = Jt(Ce(_, .06, .28));
      var ft = ve * (1 - xe);
      var isPort1 = X > q * 1.05;
      var hn = $e(X * (isPort1 ? .56 : .64), X * .8, Jt(Ce(_, .1, .34)));
      var Rt = Jt(Ce(_, .34, .46));
      var St = ec(0, q, X);
      var Be = $e(q / 2, St.x, Rt);
      var G = $e(hn, St.y, Rt);
      var Ae = aa(Ce(ge, .35, 1.25));

      for (var se = 0; se < qn; se++) {
        var Te = xi(sf(se, qn, Be, G, q, X), ua(se, qn, q, X), ft);
        var jt = Jt(Ce(_, .44 + se * .02, .62 + se * .02));
        if (jt > 0) Te = xi(Te, ec(se, q, X), jt);
        if (se === qn - 1 && ge < 1.6) {
          Te = Object.assign({}, Te, {
            y: $e(X + 260, Te.y, Ae),
            r: $e(-32, Te.r, Jt(Ce(ge, .6, 1.6))),
            ry: $e(0, Te.ry, Ae)
          });
        } else if (se < qn - 1) {
          Te.o = Ce(ge, .95, 1.15);
        }
        Nr(heroCards[se], Te, 260, 282);
      }

      if (hero) {
        var foot = hero.querySelector('.ea-hero-foot');
        var h1El = hero.querySelector('.ea-h1');
        var fj = ua(0, qn, q, X);
        var lc1 = ua(1, qn, q, X);
        var rc1 = ua(qn - 2, qn, q, X);
        var cardHalfH = 141 * fj.s;
        var cardTopL = lc1.y - cardHalfH;
        var cardTopR = rc1.y - cardHalfH;
        var cardTopMin = Math.min(cardTopL, cardTopR);

        if (isPort1 && h1El) {
          var h1H = h1El.offsetHeight || 96;
          var desiredHeroTop = Math.max(118, Math.min(cardTopMin - h1H - 96, X * 0.28));
          hero.style.top = desiredHeroTop.toFixed(1) + 'px';
        } else {
          hero.style.top = '';
        }

        if (foot) {
          foot.style.top = (ua(3, qn, q, X).y + cardHalfH + 26 - hero.offsetTop).toFixed(1) + 'px';
          foot.style.opacity = (1 - Ce(_, .03, .12)).toFixed(3);
        }
        if (tag1 && tag2) {
          var liftL = q < 768 ? 44 : 48;
          var liftR = q < 768 ? 38 : 42;
          tag1.style.top = (cardTopL - liftL).toFixed(1) + 'px';
          tag1.style.left = Math.max(18, lc1.x - (q < 768 ? 58 : 74)).toFixed(1) + 'px';
          tag1.style.right = 'auto';
          tag2.style.top = (cardTopR - liftR).toFixed(1) + 'px';
          tag2.style.left = 'auto';
          tag2.style.right = Math.max(18, q - rc1.x - (q < 768 ? 54 : 70)).toFixed(1) + 'px';
        }
        var hT = Jt(Ce(_, .04, .3));
        hero.style.transform = 'translate3d(0,' + (-hT * X * .42).toFixed(1) + 'px,0)';
        hero.style.opacity = (1 - Ce(_, .2, .34)).toFixed(3);
        hero.style.visibility = _ > .36 ? 'hidden' : 'visible';
      }
      toggle(pin1, 'ea-tags1', ge > 2.3 && _ < .2);
      toggle(pin1, 'ea-tags2', _ > .68);
      toggle(work, 'ea-in', _ > .4);
      if (ge < 2.6) keep = true;
    }

    /* ================= STAGE 2 — "Whether you're…" → folder grid ================= */
    if (stage2 && pin2) {
      var X2 = pin2.clientHeight;
      var Le2 = stage2.getBoundingClientRect();
      var p2 = sa(Le2.top, stage2.offsetHeight, X2);

      var ve2 = Ce(p2, 0, .32);
      var xe2 = fn(q, X2);
      var ft2 = q < 768 ? q * .5 : q * .52;
      var hn2 = q < 768 ? X2 * .3 : X2 * .33;

      for (var G2 = 0; G2 < ca; G2++) {
        var Ae2 = G2 - (ca - 1) / 2;
        var Qe2 = Math.max(0, Math.sin(ol(ve2 * 6 - (ca - 1 - G2) * .7, 0, 1) * Math.PI));
        var s2 = {
          x: ft2 + Ae2 * 7 * xe2 + Qe2 * 40 * xe2 * (G2 % 2 ? 1 : -1),
          y: hn2 - Ae2 * 3 * xe2 - Qe2 * 70 * xe2,
          s: (q < 768 ? .62 : 1.05) * xe2,
          r: Ae2 * 5 + Math.sin(ve2 * 7 + G2) * 5 + Qe2 * 12,
          ry: -6,
          o: G2 === 1 ? 0 : 1
        };
        var Te2 = Jt(Ce(p2, .34 + G2 * .015, .52 + G2 * .015));
        if (Te2 > 0) s2 = xi(s2, uf(G2, q, X2), Te2);
        if (G2 === 1) s2.o = Ce(p2, .36, .46) * (1 - Ce(p2, .58, .66));
        var jt2 = Math.max(0, fa[G2]);
        var ul = Jt(Ce(p2, .6 + jt2 * .015, .78 + jt2 * .015));
        if (ul > 0 && G2 !== 1) s2 = xi(s2, cf(G2, q, X2), ul);
        Nr(storyCards[G2], s2, 230, G2 === 1 ? 280 : 230);
      }

      /* word-by-word reveal */
      for (var wi = 0; wi < whetherWords.length; wi++) {
        whetherWords[wi].style.opacity = df(V ? 1 : ve2, wi, whetherWords.length).toFixed(3);
      }
      if (whether) {
        var wG = Ce(p2, .3, .4);
        whether.style.opacity = (1 - wG).toFixed(3);
        whether.style.transform = 'translate3d(0,' + (-wG * 60).toFixed(1) + 'px,0)';
        whether.style.visibility = p2 > .42 ? 'hidden' : 'visible';
      }
      if (folder) {
        var fG = lc(q, X2);
        var fA = aa(Ce(p2, .6, .74));
        folder.style.left = fG.x.toFixed(1) + 'px';
        folder.style.top = fG.y.toFixed(1) + 'px';
        folder.style.width = fG.w.toFixed(1) + 'px';
        folder.style.height = (fG.head + 2 * fG.cell + fG.gap + (q < 768 ? 10 : 28 * xe2)).toFixed(1) + 'px';
        folder.style.opacity = fA.toFixed(3);
        folder.style.transform = 'translate3d(0,' + ((1 - fA) * 40).toFixed(1) + 'px,0)';
      }
      toggle(vision, 'ea-in', p2 > .66);
      toggle(pin2, 'ea-doodled', p2 > .7);
    }

    /* ================= STAGE 3 — featured portrait ================= */
    if (stage3 && pin3) {
      var X3 = pin3.clientHeight;
      var Le3 = stage3.getBoundingClientRect();
      var p3 = sa(Le3.top, stage3.offsetHeight, X3);
      var v3 = ff(p3, q, X3);

      if (orange) {
        orange.style.left = v3.x.toFixed(1) + 'px';
        orange.style.top = v3.y.toFixed(1) + 'px';
        orange.style.width = v3.w.toFixed(1) + 'px';
        orange.style.height = v3.h.toFixed(1) + 'px';
        orange.style.borderRadius = v3.rad.toFixed(1) + 'px';
      }
      toggle(pin3, 'ea-card-on', p3 > .52);
      if (lead) {
        lead.style.transform = 'translate3d(-50%,' + (-Ce(p3, 0, .4) * X3 * .4).toFixed(1) + 'px,0)';
        lead.style.opacity = (1 - Ce(p3, .12, .32)).toFixed(3);
      }
      var hn3 = fn(q, X3);
      var Rt3 = q < 768 ? q * .27 : 195 * hn3;
      var St3 = Rt3 * (210 / 195);
      for (var G3 = 0; G3 < walls.length; G3++) {
        var Be3 = walls[G3];
        if (!Be3) continue;
        var Ae3 = pf(G3, q, X3);
        if (!Ae3) {
          Be3.style.opacity = '0';
          Be3.style.visibility = 'hidden';
          continue;
        }
        Be3.style.visibility = 'visible';
        var Qe3 = aa(Ce(p3, .35 + (G3 % 5) * .03, .55 + (G3 % 5) * .03));
        var ox = (Ae3.x - q / 2) * (1 - Qe3) * .5;
        var oy = (Ae3.y - X3 * .53) * (1 - Qe3) * .5;
        Be3.style.width = Rt3.toFixed(1) + 'px';
        Be3.style.height = St3.toFixed(1) + 'px';
        Be3.style.transform = 'translate3d(' + (Ae3.x - Rt3 / 2 + ox).toFixed(1) + 'px,' + (Ae3.y - St3 / 2 + oy).toFixed(1) + 'px,0) scale(' + (.7 + .3 * Qe3).toFixed(3) + ')';
        Be3.style.opacity = Qe3.toFixed(3);
      }
    }

    /* ================= avatar marquee bands ================= */
    if (bands) {
      var br = bands.getBoundingClientRect();
      var vh = window.innerHeight;
      var bp = ol((vh - br.top) / (vh + br.height));
      var bs = rc(q);
      if (bandA) bandA.style.transform = 'translate3d(' + (40 * bs - bp * 420 * bs).toFixed(1) + 'px,0,0)';
      if (bandB) bandB.style.transform = 'translate3d(' + (-380 * bs + bp * 420 * bs).toFixed(1) + 'px,0,0)';
    }

    /* ================= lime marquee + doodle ball pit ================= */
    if (limeSec) {
      var lr = limeSec.getBoundingClientRect();
      var lvh = window.innerHeight;
      var track = marqueeTrack;
      if (track) {
        var half = track.scrollWidth / 2 || 1;
        var mx = ((window.scrollY * .6 + (V ? 0 : ge * 40)) % half + half) % half;
        track.style.transform = 'translate3d(' + (-mx).toFixed(1) + 'px,0,0)';
        if (!V && lr.bottom > 0 && lr.top < lvh) keep = true;
      }
      if (lr.top < lvh * .7 && lr.bottom > 0) Gn();
    }

    if (le.on) {
      for (var si = 0; si < 4; si++) tc(le.bs, le.W, le.H, ke / 4);
      if (hf(le.bs) && le.bs.every(function (b) { return b.y > 0; })) le.on = false;
      else keep = true;
    }
    if (le.started) jr();
    if (keep) raf = requestAnimationFrame(Yn);
  }

  function $t() { if (!raf) raf = requestAnimationFrame(Yn); }

  /* ------------------------------------------------------------------ *
   *  events
   * ------------------------------------------------------------------ */
  function onPointer(e) {
    var box = pilebox;
    if (!box || !le.started || V) return;
    var r = box.getBoundingClientRect();
    var px = e.clientX - r.left, py = e.clientY - r.top;
    var hit = false;
    for (var i = 0; i < le.bs.length; i++) {
      var b = le.bs[i];
      var dx = b.x - px, dy = b.y - py, dist = Math.hypot(dx, dy);
      if (dist < b.r * 2.2) {
        b.vx += dx / (dist || 1) * 520;
        b.vy -= 520 + Math.random() * 300;
        hit = true;
      }
    }
    if (hit) { le.on = true; $t(); }
  }
  if (pilebox) pilebox.addEventListener('pointermove', onPointer);

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) entries[i].target.classList.add('ea-in');
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: .12 });
  $$('[data-rv]').forEach(function (el) { io.observe(el); });

  function onResize() {
    if (pilebox && le.started) {
      le.W = pilebox.clientWidth;
      le.H = pilebox.clientHeight;
      le.on = true;
    }
    $t();
  }
  function onMotionChange() {
    V = mq.matches;
    root.classList.toggle('ea-reduce', V);
    $t();
  }
  trackWindow('scroll', $t, { passive: true });
  trackWindow('resize', onResize);
  if (mq.addEventListener) mq.addEventListener('change', onMotionChange);
  else if (mq.addListener) mq.addListener(onMotionChange);

  window.setTimeout(function () {
    if (hero) hero.classList.add('ea-in');
  }, V ? 0 : 150);

  /* ------------------------------------------------------------------ *
   *  small interactions (banner, archive strips, like, theme)
   * ------------------------------------------------------------------ */
  /* hero banner slider */
  var bannerImgs = $$('#banner > img');
  var bannerIdx = 0;
  function setBanner(i) {
    bannerIdx = (i + bannerImgs.length) % bannerImgs.length;
    bannerImgs.forEach(function (im, k) {
      im.classList.toggle('on', k === bannerIdx);
      im.alt = k === bannerIdx ? 'Project 01 — campaign portrait' : '';
    });
  }
  var bPrev = $('#bannerPrev'), bNext = $('#bannerNext');
  if (bPrev) bPrev.addEventListener('click', function () { setBanner(bannerIdx - 1); });
  if (bNext) bNext.addEventListener('click', function () { setBanner(bannerIdx + 1); });

  /* archive strips: one open at a time; click or hover opens that strip */
  var stripsList = $$('[data-strips]');
  stripsList.forEach(function (list) {
    var items = $$('.ea-strip', list);
    function openStrips(i) {
      items.forEach(function (s, j) {
        s.classList.toggle('is-open', i === j);
        var btn = s.querySelector('.ea-strip__btn');
        if (btn) btn.setAttribute('aria-expanded', i === j ? 'true' : 'false');
      });
    }
    items.forEach(function (s, i) {
      var btn = s.querySelector('.ea-strip__btn');
      if (btn) btn.addEventListener('click', function () { openStrips(i); });
      s.addEventListener('mouseenter', function () {
        if (window.matchMedia && matchMedia('(hover:hover)').matches) openStrips(i);
      });
    });
  });

  /* like button */
  var likeBtn = $('#likeBtn');
  if (likeBtn) {
    var heartSvg = likeBtn.querySelector('svg');
    likeBtn.addEventListener('click', function () {
      var on = likeBtn.classList.toggle('on');
      likeBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (heartSvg) heartSvg.setAttribute('fill', on ? 'currentColor' : 'none');
    });
  }

  /* theme toggle */
  var themeBtn = $('#themeBtn');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var syncFooterTheme = function () {};
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var dark = root.classList.toggle('ea-dark');
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', dark ? 'Light theme' : 'Dark theme');
      if (themeMeta) themeMeta.setAttribute('content', dark ? '#0f0f10' : '#f6f6f5');
      syncFooterTheme();
    });
  }

  /* ------------------------------------------------------------------ *
   *  top bar animations, sliding active pill, scrollspy & section arrival
   * ------------------------------------------------------------------ */
  var navLinksWrap = $('#eaNavLinks');
  var navPill = $('#navPill');
  var desktopLinks = navLinksWrap ? $$('.ea-link', navLinksWrap) : [];
  var mobileMenu = $('#eaMobileMenu');
  var mobileLinks = mobileMenu ? $$('.ea-mlink', mobileMenu) : [];
  var allNavLinks = desktopLinks.concat(mobileLinks);
  var activeHref = '';
  var hoverLink = null;
  var spyLockedUntil = 0;

  /* Top bar entrance */
  if (nav) {
    if (V) nav.classList.add('ea-nav-ready');
    else requestAnimationFrame(function () { nav.classList.add('ea-nav-ready'); });
  }

  /* Sliding capsule pill positioning */
  function movePill(el) {
    if (!navPill || !navLinksWrap) return;
    if (!el || el.offsetWidth === 0) {
      navPill.classList.remove('is-on');
      return;
    }
    var pr = navLinksWrap.getBoundingClientRect();
    var er = el.getBoundingClientRect();
    navPill.style.setProperty('--px', (er.left - pr.left).toFixed(1) + 'px');
    navPill.style.setProperty('--pw', er.width.toFixed(1) + 'px');
    navPill.classList.add('is-on');
  }
  function syncPill() {
    if (hoverLink) { movePill(hoverLink); return; }
    var act = desktopLinks.find(function (a) { return a.classList.contains('is-active'); });
    movePill(act || null);
  }
  desktopLinks.forEach(function (a) {
    a.addEventListener('pointerenter', function () { hoverLink = a; movePill(a); });
    a.addEventListener('focus', function () { hoverLink = a; movePill(a); });
  });
  if (navLinksWrap) {
    navLinksWrap.addEventListener('pointerleave', function () { hoverLink = null; syncPill(); });
    navLinksWrap.addEventListener('focusout', function (e) {
      if (!navLinksWrap.contains(e.relatedTarget)) { hoverLink = null; syncPill(); }
    });
  }

  function setActiveHref(href) {
    if (href === activeHref) return;
    activeHref = href;
    allNavLinks.forEach(function (a) {
      var on = a.getAttribute('href') === href;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    syncPill();
  }

  /* Scrollspy across the 6 top-bar target sections */
  var spyIds = ['#gate', '#stage2', '#story', '#archive', '#pricing', '#contact'];
  var spyTargets = spyIds.map(function (id) {
    return { href: id, el: document.querySelector(id) };
  }).filter(function (item) { return !!item.el; });

  function updateScrollSpy() {
    if (performance.now() < spyLockedUntil) return;
    var mid = window.innerHeight * 0.42;
    var best = '';
    for (var i = 0; i < spyTargets.length; i++) {
      var r = spyTargets[i].el.getBoundingClientRect();
      if (r.top <= mid && r.bottom >= mid * 0.4) {
        best = spyTargets[i].href;
      }
    }
    setActiveHref(best);
  }
  trackWindow('scroll', updateScrollSpy, { passive: true });
  trackWindow('resize', function () { syncPill(); updateScrollSpy(); });
  updateScrollSpy();

  /* Per-section arrival choreography */
  var arriveTimers = new WeakMap();
  function triggerSectionArrival(target) {
    if (!target || V) return;
    var prev = arriveTimers.get(target);
    if (prev) clearTimeout(prev);

    target.classList.remove('ea-arrive');
    void target.offsetWidth; // flush so re-clicking the same button replays cleanly
    target.classList.add('ea-arrive');

    /* Special interactive accents per section */
    if (target.id === 'stage2' && pin2) {
      pin2.classList.remove('ea-doodled');
      void pin2.offsetWidth;
      pin2.classList.add('ea-doodled');
    } else if (target.id === 'limeSec' && le.started && le.bs.length) {
      for (var i = 0; i < le.bs.length; i++) {
        le.bs[i].vy -= 420 + (i % 4) * 110;
        le.bs[i].vx += (i % 2 ? 1 : -1) * 140;
      }
      le.on = true;
      $t();
    } else if (target.id === 'archive') {
      var strips = $$('#archive .ea-strip');
      if (strips.length) {
        var openIdx = strips.findIndex(function (s) { return s.classList.contains('is-open'); });
        if (openIdx < 0) strips[0].classList.add('is-open');
      }
    }

    var tid = window.setTimeout(function () {
      target.classList.remove('ea-arrive');
      arriveTimers.delete(target);
    }, 1150);
    arriveTimers.set(target, tid);
  }

  /* Smooth easing scroll supporting both normal sections & pinned stages */
  var scrollAnimRaf = 0;
  function smoothScrollToY(targetY, onDone) {
    if (scrollAnimRaf) { cancelAnimationFrame(scrollAnimRaf); scrollAnimRaf = 0; }
    var maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    var destY = ol(targetY, 0, maxY);
    if (V) {
      window.scrollTo(0, destY);
      if (onDone) onDone();
      return;
    }
    var startY = window.scrollY;
    var delta = destY - startY;
    if (Math.abs(delta) < 6) {
      if (onDone) onDone();
      return;
    }
    var dur = Math.min(920, Math.max(420, Math.abs(delta) * 0.22));
    var t0 = performance.now();
    function step(now) {
      var p = ol((now - t0) / dur, 0, 1);
      var eased = Jt(p);
      window.scrollTo(0, startY + delta * eased);
      if (p < 1) {
        scrollAnimRaf = requestAnimationFrame(step);
      } else {
        scrollAnimRaf = 0;
        if (onDone) onDone();
      }
    }
    scrollAnimRaf = requestAnimationFrame(step);
  }

  /* Cancel programmatic scroll if user grabs the wheel/touch */
  function cancelProgScroll() {
    if (scrollAnimRaf) { cancelAnimationFrame(scrollAnimRaf); scrollAnimRaf = 0; }
  }
  trackWindow('wheel', cancelProgScroll, { passive: true });
  trackWindow('touchstart', cancelProgScroll, { passive: true });

  /* Wire every internal #anchor link (top bar, mobile menu, hero, duo, footer) */
  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (!href || href === '#') return;

      /* Close mobile popover if open */
      if (mobileMenu && typeof mobileMenu.hidePopover === 'function') {
        try { if (mobileMenu.matches(':popover-open')) mobileMenu.hidePopover(); } catch (_) {}
      }

      /* Top of page */
      if (href === '#top' || href === '#eaRoot') {
        e.preventDefault();
        spyLockedUntil = performance.now() + 950;
        setActiveHref('');
        smoothScrollToY(0, function () {
          if (hero && !V) triggerSectionArrival(stage1);
        });
        return;
      }

      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      /* Determine destination Y: pinned stage scrub vs standard section */
      var stageAttr = link.getAttribute('data-stage-p');
      var destY = 0;
      var arrivalTarget = target;

      if (href === '#work' && stage1 && pin1) {
        var s1Top = stage1.getBoundingClientRect().top + window.scrollY;
        var pWork = stageAttr ? parseFloat(stageAttr) : 0.72;
        destY = s1Top + (stage1.offsetHeight - pin1.clientHeight) * pWork;
        arrivalTarget = stage1;
      } else if (stageAttr && target.classList.contains('ea-stage')) {
        var stTop = target.getBoundingClientRect().top + window.scrollY;
        var pinEl = target.querySelector('.ea-pin');
        var pinH = pinEl ? pinEl.clientHeight : window.innerHeight;
        destY = stTop + (target.offsetHeight - pinH) * parseFloat(stageAttr);
      } else {
        var headerOffset = target.id === 'gate' ? 24 : 78;
        destY = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      }

      if (spyIds.indexOf(href) !== -1) {
        spyLockedUntil = performance.now() + 1000;
        setActiveHref(href);
      }

      smoothScrollToY(destY, function () {
        if (arrivalTarget.hasAttribute('tabindex')) {
          arrivalTarget.focus({ preventScroll: true });
        }
        triggerSectionArrival(arrivalTarget);
      });
    });
  });

  /* ------------------------------------------------------------------ *
   *  bottom navigation footer (EdgeRulers, staggered rise, wordmark glow)
   * ------------------------------------------------------------------ */
  var sgfFooter = $('#sgfFooter');
  if (sgfFooter) {
    /* 1. Scroll-triggered staggered wordmark rise */
    var sgfVisible = false;
    if (V) {
      sgfFooter.setAttribute('data-in', 'true');
    } else if ('IntersectionObserver' in window) {
      var sgfIo = new IntersectionObserver(function (entries) {
        var hit = entries[0] && entries[0].isIntersecting;
        sgfVisible = !!hit;
        if (hit) sgfFooter.setAttribute('data-in', 'true');
      }, { threshold: 0.1 });
      sgfIo.observe(sgfFooter);
    } else {
      sgfFooter.setAttribute('data-in', 'true');
      sgfVisible = true;
    }

    /* 2. EdgeRulers: horizontal micro-ruled side gutters aligned to row guides */
    var sgfShell = $('#sgfNavShell');
    var sgfRulers = $('#sgfRulers');
    if (sgfShell && sgfRulers) {
      var rulerCols = $$('.sgf-ruler', sgfRulers);
      var rulerRaf = 0;
      var lastStops = '';
      var lineCol = 'var(--sgf-line)';
      function layoutRulers() {
        rulerRaf = 0;
        var rr = sgfRulers.getBoundingClientRect();
        if (rr.height <= 0) return;
        var pts = [0, rr.height - 1];
        var guides = sgfShell.querySelectorAll('[data-gutter-guide]');
        for (var i = 0; i < guides.length; i++) {
          var gr = guides[i].getBoundingClientRect();
          if (gr.width === 0 && gr.height === 0) continue;
          var pos = guides[i].getAttribute('data-gutter-guide') === 'bottom'
            ? Math.round(gr.top + gr.height) - 1
            : Math.round(gr.top);
          pts.push(pos - Math.round(rr.top));
        }
        var uniq = [];
        pts.sort(function (a, b) { return a - b; });
        for (var j = 0; j < pts.length; j++) {
          var v = pts[j];
          if (v >= 0 && v < rr.height && (uniq.length === 0 || Math.abs(v - uniq[uniq.length - 1]) > 1)) {
            uniq.push(v);
          }
        }
        var key = uniq.join(',');
        if (key === lastStops) return;
        lastStops = key;
        var html = '';
        for (var k = 0; k < uniq.length - 1; k++) {
          var y0 = uniq[k];
          var span = (uniq[k + 1] !== undefined ? uniq[k + 1] : y0 + 1) - y0;
          if (span <= 1) continue;
          var steps = Math.max(1, Math.round(span / 7));
          var pitch = span / steps;
          var offset = k === 0 ? 1 : 0;
          var bgPos = offset ? ';background-position:0 ' + (pitch - offset).toFixed(2) + 'px' : '';
          html += '<span class="sgf-ruler-band" style="top:' + (y0 + offset) + 'px;height:' + (span - offset) + 'px;background-image:linear-gradient(to bottom,' + lineCol + ' 1px,transparent 1px);background-size:100% ' + pitch.toFixed(2) + 'px' + bgPos + '"></span>';
        }
        for (var c = 0; c < rulerCols.length; c++) {
          rulerCols[c].innerHTML = html;
        }
      }
      function scheduleRulers() {
        if (!rulerRaf) rulerRaf = requestAnimationFrame(layoutRulers);
      }
      if ('ResizeObserver' in window) {
        var ro = new ResizeObserver(scheduleRulers);
        ro.observe(sgfShell);
      }
      trackWindow('resize', scheduleRulers);
      scheduleRulers();
    }

    /* 3. Wordmark pointer-tracking metallic highlight (smooth exponential easing) */
    var sgfArt = $('#sgfArt');
    var sgfSvg = $('#sgfSvg');
    if (sgfArt && sgfSvg) {
      var grads = $$('radialGradient[data-lx]', sgfSvg);
      var hiStops = $$('.sgf-stop-hi', sgfSvg);
      var baseStops = $$('radialGradient[data-lx] stop:last-child', sgfSvg);
      var ptr = { x: 442, y: 50, inside: false };
      var cur = { x: 442, y: 50, glow: 0 };
      var spotRaf = 0;
      var spotPrev = 0;

      function damp(a, b, rate, dt) {
        return b + (a - b) * Math.pow(1 - rate, 60 * Math.min(0.1, dt));
      }
      function rgbHex(r, g, b) {
        return '#' + [r, g, b].map(function (n) { return Math.round(n).toString(16).padStart(2, '0'); }).join('');
      }
      function paintSpot() {
        var isDark = root.classList.contains('ea-dark');
        var baseHex = isDark ? '#e3e3de' : '#1c1c1e';
        var hiHex = isDark
          ? rgbHex(227 - cur.glow * 38, 227 - cur.glow * 38, 222 - cur.glow * 40)
          : rgbHex(28 + cur.glow * 32, 28 + cur.glow * 32, 30 + cur.glow * 38);
        for (var i = 0; i < grads.length; i++) {
          var lx = +grads[i].getAttribute('data-lx');
          grads[i].setAttribute('cx', (cur.x - lx).toFixed(1));
          grads[i].setAttribute('cy', cur.y.toFixed(1));
        }
        for (var j = 0; j < hiStops.length; j++) {
          hiStops[j].setAttribute('stop-color', hiHex);
        }
        for (var k = 0; k < baseStops.length; k++) {
          baseStops[k].setAttribute('stop-color', baseHex);
        }
      }
      syncFooterTheme = paintSpot;
      paintSpot();
      function tickSpot(now) {
        spotRaf = 0;
        if (V || !sgfVisible) return;
        var dt = spotPrev ? (now - spotPrev) / 1000 : 1 / 60;
        spotPrev = now;
        var tx = ptr.inside ? ptr.x : 442;
        var ty = ptr.inside ? ptr.y : 50;
        var tg = ptr.inside ? 1 : 0;
        cur.x = damp(cur.x, tx, 0.14, dt);
        cur.y = damp(cur.y, ty, 0.14, dt);
        cur.glow = damp(cur.glow, tg, 0.12, dt);
        paintSpot();
        if (ptr.inside || cur.glow > 0.01) {
          spotRaf = requestAnimationFrame(tickSpot);
        } else {
          cur.glow = 0;
          paintSpot();
          spotPrev = 0;
        }
      }
      function wakeSpot() {
        if (!V && !spotRaf) {
          spotPrev = performance.now();
          spotRaf = requestAnimationFrame(tickSpot);
        }
      }
      sgfArt.addEventListener('pointermove', function (e) {
        if (V) return;
        var r = sgfSvg.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        ptr.x = ol((e.clientX - r.left) / r.width, 0, 1) * 884;
        ptr.y = ol((e.clientY - r.top) / r.height, 0, 1) * 100;
        ptr.inside = true;
        wakeSpot();
      });
      sgfArt.addEventListener('pointerleave', function () {
        ptr.inside = false;
        wakeSpot();
      });
    }
  }

  /* ------------------------------------------------------------------ *
   *  go
   * ------------------------------------------------------------------ */
  $t();

    return () => {
      cleanups.forEach((fn) => {
        try { fn(); } catch (_) {}
      });
    };
  }, []);
}
