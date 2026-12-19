import * as THREE from 'three';
import Lenis from 'lenis';

// Scroll-driven particle film for the case study. Each [data-s] marker in `root`
// is a stage; particles morph between one shape per stage as its marker crosses mid-screen.
export function initStory({ canvas, root, area, solid, index }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Narrow or upright screens put the shapes above the copy instead of beside it.
  const small = innerWidth < 900 || innerWidth < innerHeight;
  const N = small ? 8000 : 11000;
  const R = Math.random;
  let disposed = false;
  let raf = 0;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x090b0a, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.position.z = small ? 18 : 12;
    camera.updateProjectionMatrix();
  };
  resize();
  const view = () => {
    const h = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    return { w: h * camera.aspect, h };
  };
  const hex = (h) => {
    const c = new THREE.Color(h);
    return [c.r, c.g, c.b];
  };
  const C = {
    ink: hex('#eeede8'),
    mid: hex('#9a9c95'),
    dim: hex('#3a3e3b'),
    acc: hex('#a8e6a1'),
    peach: hex('#f3b88c'),
    butter: hex('#ead58f'),
    sky: hex('#a9c7ec'),
    rose: hex('#eea3b1'),
  };
  const PAL = [C.sky, C.acc, C.butter, C.peach, C.rose];
  const shape = (fill) => {
    const p = new Float32Array(N * 3);
    const c = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = fill(i);
      p.set([r[0], r[1], r[2]], i * 3);
      c.set(r[3], i * 3);
    }
    return { p, c };
  };
  const sampleText = (lines, widthFrac, yOff = 0) => {
    const W = 1600;
    const lh = 300;
    const H = lh * lines.length + 80;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    x.fillStyle = '#fff';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.font = '800 280px "Bricolage Grotesque", sans-serif';
    lines.forEach((l, li) =>
      x.fillText(l, W / 2, H / 2 + (li - (lines.length - 1) / 2) * lh * 0.92)
    );
    const d = x.getImageData(0, 0, W, H).data;
    const out = [];
    for (let y = 0; y < H; y += 3)
      for (let X = 0; X < W; X += 3) if (d[(y * W + X) * 4 + 3] > 128) out.push([X, y]);
    let a = 1e9;
    let b = -1e9;
    out.forEach((o) => {
      a = Math.min(a, o[0]);
      b = Math.max(b, o[0]);
    });
    const s = (view().w * widthFrac) / (b - a);
    return out.map((o) => [(o[0] - W / 2) * s, -(o[1] - H / 2) * s + yOff]);
  };

  // Samples the name on an even grid, stretched to fill `area`, in world units.
  let nameSize = 0;
  const sampleName = () => {
    const W = area.clientWidth;
    const H = area.clientHeight;
    const lines = W / H > 2 ? ['SHAFIQ IMTIAZ'] : ['SHAFIQ', 'IMTIAZ'];
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d', { willReadFrequently: true });
    const font = (size) => `800 ${size}px "Bricolage Grotesque", sans-serif`;
    x.font = font(100);
    const box = lines.map((l) => x.measureText(l));
    const cap = x.measureText('H').actualBoundingBoxAscent;
    const line = cap + 24; // leaves room for the tail of the Q
    const unit = line * lines.length;
    const size = Math.min(W / Math.max(...box.map((b) => b.width)), H / unit);
    const stretch = Math.min(H / (unit * size), 2.2);
    x.font = font(100 * size);
    x.setTransform(1, 0, 0, stretch, 0, (H - unit * size * stretch) / 2);
    lines.forEach((l, i) => x.fillText(l, 0, (line * i + cap) * size));
    const d = x.getImageData(0, 0, W, H).data;
    const lit = (X, Y) => d[((Y | 0) * W + (X | 0)) * 4 + 3] > 128;
    let ink = 0;
    for (let Y = 0; Y < H; Y += 2) for (let X = 0; X < W; X += 2) if (lit(X, Y)) ink += 4;
    const step = Math.sqrt(ink / N);
    const k = view().h / innerHeight;
    const left = area.offsetLeft - innerWidth / 2;
    const top = innerHeight / 2 - area.offsetTop;
    const points = [];
    for (let Y = step / 2; Y < H; Y += step)
      for (let X = step / 2; X < W; X += step)
        if (lit(X, Y)) {
          const jx = X + (R() - 0.5) * step * 0.7;
          const jy = Y + (R() - 0.5) * step * 0.7;
          points.push([(left + jx) * k, (top - jy) * k, X / W]);
        }
    return { points, step: step * k };
  };

  let OFF = [];
  const build = () => {
    const { w, h } = view();
    const sh = [];
    // 0 name, sized to the free space above the pitch
    const name = sampleName();
    // three.js draws a point at tan(fov / 2) of its world size, so undo that here.
    nameSize = (name.step * 1.6) / Math.tan((camera.fov * Math.PI) / 360);
    sh.push(
      shape((i) => {
        const q = name.points[(i * 7919) % name.points.length];
        const hue = q[2] * (PAL.length - 1);
        const a = PAL[Math.floor(hue)];
        const b = PAL[Math.min(Math.floor(hue) + 1, PAL.length - 1)];
        const c = a.map((v, k) => v + (b[k] - v) * (hue % 1));
        return [q[0], q[1], (R() - 0.5) * 0.25, i % 3 === 0 ? C.ink : c];
      })
    );
    // 1 the pile of documents
    const D = 42;
    const cards = [...Array(D)].map((_, k) => ({
      t: PAL[k % 5],
      x: small ? (R() - 0.5) * w * 0.95 : (R() - 0.5) * w * 0.66 - w * 0.16,
      y: (R() - 0.5) * h * 0.9,
      z: (R() - 0.5) * 6,
      r: (R() - 0.5) * 0.9,
      cw: 0.5 + R() * 0.4,
    }));
    sh.push(
      shape((i) => {
        const c = cards[i % D];
        const ch = c.cw * 1.3;
        let px;
        let py;
        const u = R();
        if (u < 0.45) {
          const e = R() * 4;
          if (e < 1) {
            px = -c.cw / 2 + e * c.cw;
            py = ch / 2;
          } else if (e < 2) {
            px = c.cw / 2;
            py = ch / 2 - (e - 1) * ch;
          } else if (e < 3) {
            px = c.cw / 2 - (e - 2) * c.cw;
            py = -ch / 2;
          } else {
            px = -c.cw / 2;
            py = -ch / 2 + (e - 3) * ch;
          }
        } else {
          px = -c.cw / 2 + 0.07 + R() * (c.cw * (0.5 + R() * 0.35));
          py = ch / 2 - 0.16 - Math.floor(R() * 7) * ch * 0.12;
        }
        const cs = Math.cos(c.r);
        const sn = Math.sin(c.r);
        return [
          c.x + px * cs - py * sn,
          c.y + px * sn + py * cs,
          c.z,
          u < 0.45 ? c.t : R() < 0.55 ? C.ink : c.t,
        ];
      })
    );
    // 2 agentic: an orchestrator, sub-agents, a review loop
    const AR = Math.min(h * 0.26, 2.4);
    const M = 6;
    const agentColors = [C.sky, C.butter, C.peach, C.rose, C.sky, C.butter];
    sh.push(
      shape((i) => {
        const m = i % 10;
        if (m === 0) {
          const y = 1 - 2 * R();
          const r = Math.sqrt(1 - y * y);
          const a = R() * Math.PI * 2;
          const s = AR * 0.2;
          return [Math.cos(a) * r * s, y * s, Math.sin(a) * r * s, C.acc];
        }
        if (m <= 4) {
          const k = i % M;
          const a = (k / M) * Math.PI * 2;
          const y = 1 - 2 * R();
          const r = Math.sqrt(1 - y * y);
          const b = R() * Math.PI * 2;
          const s = AR * 0.09;
          return [
            Math.cos(a) * AR + Math.cos(b) * r * s,
            Math.sin(a) * AR * 0.62 + y * s,
            Math.sin(a) * AR * 0.5 + Math.sin(b) * r * s,
            agentColors[k],
          ];
        }
        if (m <= 7) {
          const k = i % M;
          const a = (k / M) * Math.PI * 2;
          const t = 0.22 + R() * 0.68;
          return [
            Math.cos(a) * AR * t,
            Math.sin(a) * AR * 0.62 * t,
            Math.sin(a) * AR * 0.5 * t,
            C.mid,
          ];
        }
        const a = R() * Math.PI * 2;
        const rr = AR * 1.42;
        const on = ((a / (Math.PI * 2)) * 28) % 1 < 0.6;
        return [
          Math.cos(a) * rr,
          Math.sin(a) * rr * 0.62,
          Math.sin(a) * rr * 0.5,
          on ? C.butter : C.dim,
        ];
      })
    );
    // 3 result
    const oc = sampleText(['99%'], small ? 0.6 : 0.3, -h * 0.02);
    sh.push(
      shape((i) => {
        const q = oc[(i * 7919) % oc.length];
        return [
          q[0] + (small ? 0 : w * 0.22),
          q[1] + (small ? h * 0.08 : 0),
          (R() - 0.5) * 0.25,
          i % 3 === 0 ? C.butter : C.acc,
        ];
      })
    );
    OFF = [0, 0, small ? 0 : w * 0.14, 0];
    return sh;
  };

  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const seed = new Float32Array(N).map(() => R() * Math.PI * 2);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const spriteCanvas = document.createElement('canvas');
  spriteCanvas.width = spriteCanvas.height = 64;
  const sx = spriteCanvas.getContext('2d');
  const grad = sx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,.85)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  sx.fillStyle = grad;
  sx.fillRect(0, 0, 64, 64);
  const sprite = new THREE.CanvasTexture(spriteCanvas);
  sprite.colorSpace = THREE.SRGBColorSpace;
  const baseSize = small ? 0.095 : 0.068;
  const mat = new THREE.PointsMaterial({
    size: baseSize,
    map: sprite,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.92,
  });
  const pts = new THREE.Points(geo, mat);
  scene.add(pts);

  let shapes = null;
  const marks = [...root.querySelectorAll('[data-s]')];
  const idxLinks = index ? [...index.querySelectorAll('a')] : [];

  let tmx = 0;
  let tmy = 0;
  let mx = 0;
  let my = 0;
  let touching = 0;
  let push = 0;
  const onMove = (e) => {
    tmx = e.clientX / innerWidth - 0.5;
    tmy = e.clientY / innerHeight - 0.5;
    touching = 1;
  };
  addEventListener('pointermove', onMove);
  addEventListener('pointerdown', onMove);
  const onRelease = () => {
    touching = 0;
  };
  for (const type of ['pointerup', 'pointercancel', 'blur']) addEventListener(type, onRelease);

  const lenis = reduce ? null : new Lenis({ lerp: 0.085 });
  const onAnchor = (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const el = document.querySelector(a.getAttribute('href'));
    if (!el) return;
    e.preventDefault();
    if (lenis) {
      lenis.start();
      // Demo chapters settle mid-screen, where their shape is fully formed.
      // Lenis subtracts the scroll padding meant for section headings, so add it back.
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const centre = el.matches('.stage, .result') ? (el.offsetHeight - innerHeight) / 2 + pad : 0;
      lenis.scrollTo(el, { offset: centre });
    } else el.scrollIntoView();
  };
  document.addEventListener('click', onAnchor);

  const progress = () => {
    const mid = innerHeight * 0.5;
    const cs = marks.map((m) => {
      const r = m.getBoundingClientRect();
      return r.top + r.height / 2;
    });
    if (mid <= cs[0]) return 0;
    for (let i = 0; i < cs.length - 1; i++)
      if (mid <= cs[i + 1]) return i + (mid - cs[i]) / (cs[i + 1] - cs[i]);
    return cs.length - 1;
  };
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let smooth = 0;
  let t0 = 0;
  const frame = (now) => {
    if (disposed) return;
    if (lenis) lenis.raf(now);
    smooth += (progress() - smooth) * (reduce ? 1 : 0.075);
    const i = Math.min(Math.floor(smooth), shapes.length - 2);
    const raw = Math.min(Math.max(smooth - i, 0), 1);
    const f = ease(Math.min(Math.max((raw - 0.18) / 0.64, 0), 1));
    const A = shapes[i];
    const B = shapes[i + 1];
    const t = (now - t0) / 1000;
    const fade = Math.min(Math.max(solid.getBoundingClientRect().top / innerHeight, 0), 1);
    canvas.style.opacity = fade;
    if (index) {
      // The chapter markers belong to the demo, not to the name.
      index.style.opacity = fade * Math.min(Math.max(smooth * 3 - 1, 0), 1);
      index.style.visibility = index.style.opacity > 0 ? 'visible' : 'hidden';
    }
    raf = requestAnimationFrame(frame);
    if (fade === 0) return; // the film is scrolled away: skip the work
    const v = view();
    push += ((reduce ? 0 : touching * Math.max(0, 1 - smooth * 2)) - push) * 0.1;
    const reach = Math.min(v.w, v.h) * 0.17;
    const hx = tmx * v.w;
    const hy = -tmy * v.h;
    const wob = reduce ? 0 : 0.02 + 0.2 * Math.sin(f * Math.PI);
    for (let k = 0; k < N; k++) {
      const s = seed[k];
      const j = k * 3;
      const g = Math.min(Math.max(f * 1.25 - (s / 6.283) * 0.25, 0), 1);
      pos[j] = A.p[j] + (B.p[j] - A.p[j]) * g + Math.sin(t * 0.9 + s) * wob;
      pos[j + 1] = A.p[j + 1] + (B.p[j + 1] - A.p[j + 1]) * g + Math.cos(t * 0.8 + s * 1.3) * wob;
      pos[j + 2] = A.p[j + 2] + (B.p[j + 2] - A.p[j + 2]) * g + Math.sin(t * 0.7 + s * 0.7) * wob;
      if (push > 0.01) {
        const dx = pos[j] - hx;
        const dy = pos[j + 1] - hy;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < reach) {
          const shove = ((push * (reach - dist)) / dist) * 0.6;
          pos[j] += dx * shove;
          pos[j + 1] += dy * shove;
          pos[j + 2] += push * (1 - dist / reach);
        }
      }
      // Arrival: every particle flies in from its own direction.
      const late = Math.min(Math.max((t - (s / 6.283) * 0.7) / 1.5, 0), 1);
      if (late < 1 && !reduce) {
        const away = Math.pow(1 - late, 3);
        pos[j] += Math.cos(s * 37) * v.w * away;
        pos[j + 1] += Math.sin(s * 53) * v.h * away;
        pos[j + 2] += Math.sin(s * 91) * 6 * away;
      }
      col[j] = A.c[j] + (B.c[j] - A.c[j]) * g;
      col[j + 1] = A.c[j + 1] + (B.c[j + 1] - A.c[j + 1]) * g;
      col[j + 2] = A.c[j + 2] + (B.c[j + 2] - A.c[j + 2]) * g;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
    mat.size = nameSize + (baseSize - nameSize) * Math.min(smooth, 1);
    mx += (tmx - mx) * 0.05;
    my += (tmy - my) * 0.05;
    const near = (n) => Math.max(0, 1 - Math.abs(smooth - n));
    pts.position.x = OFF[i] + (OFF[i + 1] - OFF[i]) * f;
    if (small) {
      const up = (k) => (k >= 1 && k <= 5 ? 1 : 0);
      const lift = up(i) + (up(i + 1) - up(i)) * f;
      pts.position.y = view().h * 0.2 * lift;
      pts.scale.setScalar(1 - 0.18 * lift);
    }
    pts.rotation.y =
      mx * 0.16 +
      (reduce ? 0 : near(2) * Math.sin(t * 0.35) * 0.55 + near(3) * Math.sin(t * 0.5) * 0.22);
    pts.rotation.x = my * 0.1 + near(3) * 0.12;
    renderer.render(scene, camera);
    const cur = Math.round(smooth);
    idxLinks.forEach((a) => a.classList.toggle('on', +a.dataset.i === cur));
  };

  let rt;
  const onResize = () => {
    resize();
    clearTimeout(rt);
    rt = setTimeout(() => {
      shapes = build();
    }, 200);
  };
  addEventListener('resize', onResize);

  // Shapes sample the display face, so wait for it before the first build.
  document.fonts
    .load('800 200px "Bricolage Grotesque"')
    .catch(() => {})
    .then(() => {
      if (disposed) return;
      shapes = build();
      pos.set(shapes[0].p);
      col.set(shapes[0].c);
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    });

  return {
    lenis,
    destroy() {
      disposed = true;
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerdown', onMove);
      for (const type of ['pointerup', 'pointercancel', 'blur'])
        removeEventListener(type, onRelease);
      removeEventListener('resize', onResize);
      document.removeEventListener('click', onAnchor);
      if (lenis) lenis.destroy();
      geo.dispose();
      mat.dispose();
      sprite.dispose();
      renderer.dispose();
    },
  };
}

// Numbers with data-to count up the first time they scroll into view.
export function initCountUp(root) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (n) => n.toLocaleString('en-US');
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target;
        const to = +el.dataset.to;
        const suf = el.dataset.suf || '';
        if (reduce) return;
        const t1 = performance.now();
        const tick = (n) => {
          const k = Math.min((n - t1) / 1400, 1);
          el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3)))) + suf;
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    { threshold: 0.6 }
  );
  root.querySelectorAll('[data-to]').forEach((el) => io.observe(el));
  return () => io.disconnect();
}
