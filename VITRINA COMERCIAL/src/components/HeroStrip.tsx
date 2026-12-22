import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { STRIP_CARDS, type StripCard } from '../data/products';

const R = 6.5; // cylinder radius
const CENTER: [number, number, number] = [-3.1, 0, 1.0]; // cylinder axis position
const CH = 1.42;
const CW = CH * 0.8;
const GAP = 0.07;
const PITCH = CW + GAP;
const COUNT = 16;
const LOOP = COUNT * PITCH;
const THETA0 = -0.35;
const THETA_MIN = -1.2;
const THETA_MAX = 1.62;

const VERT_SHADER = /* glsl */ `
  uniform float uOffset, uLoop, uR, uTheta0, uTMin, uTMax;
  uniform vec3 uC;
  attribute float aStart;
  varying vec2 vUv;
  varying float vHide;
  void main() {
    vUv = uv;
    float s = mod(aStart + uOffset + uLoop * 0.5, uLoop) - uLoop * 0.5;
    float tL = uTheta0 + s / uR;
    float tR = tL + ${CW.toFixed(4)} / uR;
    vHide = 1.0 - step(uTMin, tL) * step(tR, uTMax);
    float th = uTheta0 + (s + position.x) / uR;
    vec3 p = uC + vec3(uR * sin(th), position.y, -uR * cos(th));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FRAG_SHADER = /* glsl */ `
  uniform sampler2D map;
  uniform float uIntro;
  varying vec2 vUv;
  varying float vHide;
  void main() {
    if (vHide > 0.5) discard;
    gl_FragColor = vec4(mix(vec3(1.0), texture2D(map, vUv).rgb, uIntro), 1.0);
  }
`;

const POST_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const POST_FRAG = /* glsl */ `
  uniform sampler2D tScene;
  uniform float uEdge, uStretch, uBlur;
  varying vec2 vUv;
  void main() {
    float d = min(vUv.x, 1.0 - vUv.x);
    float e = 1.0 - smoothstep(0.0, uEdge, d);
    e = e * e * (3.0 - 2.0 * e);
    float side = vUv.x < 0.5 ? -1.0 : 1.0;
    float bnd = side > 0.0 ? 1.0 - uEdge : uEdge;
    float sx = mix(vUv.x, bnd + (vUv.x - bnd) * 0.45, e);
    sx += e * 0.014 * sin((vUv.y - 0.5) * 9.0 + side * 1.2);
    float sc = side > 0.0 ? (0.29 + 1.0 * sx) / (0.29 + 1.0 * vUv.x) : 1.0;
    float sy = 0.5 + (vUv.y - 0.5) * sc;
    sy += e * 0.012 * sin(vUv.x * 40.0);
    vec4 t = texture2D(tScene, vec2(sx, sy));
    vec3 col = mix(t.rgb, vec3(t.a), e * uStretch);
    float line = 1.0 - smoothstep(0.0, 0.003, d);
    col = mix(col, vec3(t.a), line * 0.8);
    gl_FragColor = vec4(col, t.a);
  }
`;

function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function drawCardCanvas(card: StripCard, i: number, onLoad?: () => void): HTMLCanvasElement {
  const W = 720;
  const H = 900;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d');
  if (!g) return c;

  const r = rng(i + 3);
  const [a, b, d] = card.c;

  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, a);
  bg.addColorStop(1, b);
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  g.save();
  g.filter = 'blur(52px)';
  for (let k = 0; k < 5; k++) {
    g.fillStyle = [b, '#fff', d, a, b][k];
    g.globalAlpha = k === 1 ? 0.5 : 0.55;
    g.beginPath();
    g.ellipse(r() * W, r() * H, 120 + r() * 240, 150 + r() * 270, r() * 3, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();

  // Temporary branded placeholder while the JPG loads
  g.save();
  g.translate(W / 2, H / 2);
  g.fillStyle = 'rgba(255,255,255,0.92)';
  g.font = '700 48px Inter, system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(card.name.split(' ')[0].toUpperCase(), 0, -12);
  g.fillStyle = 'rgba(255,255,255,0.72)';
  g.font = '500 22px Inter, system-ui, sans-serif';
  g.fillText(card.tag.toUpperCase(), 0, 34);
  g.restore();

  if (card.img) {
    const im = new Image();
    im.onload = () => {
      g.save();
      g.filter = 'none';
      g.globalAlpha = 1;
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = 'high';
      // Cover-crop keeping focal subject and titles cleanly framed
      const k = Math.max(W / im.width, H / im.height);
      const w = im.width * k;
      const h = im.height * k;
      const cy = card.cropY ?? 0.5;
      const dx = (W - w) / 2;
      const dy = (H - h) * cy;
      g.drawImage(im, dx, dy, w, h);
      g.restore();
      onLoad?.();
    };
    im.src = card.img;
  }

  return c;
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface HeroStripProps {
  onOpenCard: (slug: string) => void;
}

export function HeroStrip({ onOpenCard }: HeroStripProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onOpenRef = useRef(onOpenCard);
  onOpenRef.current = onOpenCard;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const PR = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(PR);
    renderer.setClearColor(0x000000, 0);

    const rt = new THREE.WebGLRenderTarget(4, 4, {
      samples: isSoftwareGl ? 0 : 4,
    });

    const postMat = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: rt.texture },
        uEdge: { value: 0.1 },
        uStretch: { value: 0.16 },
        uBlur: { value: 0.035 },
      },
      vertexShader: POST_VERT,
      fragmentShader: POST_FRAG,
      depthTest: false,
      depthWrite: false,
    });

    const postGeo = new THREE.PlaneGeometry(2, 2);
    const postScene = new THREE.Scene();
    const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    postScene.add(new THREE.Mesh(postGeo, postMat));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.05, 50);

    const shared = {
      uOffset: { value: 0 },
      uLoop: { value: LOOP },
      uR: { value: R },
      uC: { value: new THREE.Vector3(...CENTER) },
      uTheta0: { value: THETA0 },
      uTMin: { value: THETA_MIN },
      uTMax: { value: THETA_MAX },
      uIntro: { value: reduce ? 1 : 0 },
    };

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = STRIP_CARDS.map((card, i) => {
      let tex: THREE.CanvasTexture;
      tex = new THREE.CanvasTexture(
        drawCardCanvas(card, i, () => {
          tex.needsUpdate = true;
        }),
      );
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = maxAniso;
      return tex;
    });

    const cardGeos: THREE.BufferGeometry[] = [];
    const cardMats: THREE.ShaderMaterial[] = [];
    const cards: THREE.Mesh[] = [];

    for (let i = 0; i < COUNT; i++) {
      const geo = new THREE.PlaneGeometry(CW, CH, 24, 1);
      geo.translate(CW / 2, 0, 0);
      const start = i * PITCH;
      geo.setAttribute(
        'aStart',
        new THREE.Float32BufferAttribute(new Array(geo.attributes.position.count).fill(start), 1),
      );
      const mat = new THREE.ShaderMaterial({
        uniforms: { map: { value: textures[i % textures.length] }, ...shared },
        vertexShader: VERT_SHADER,
        fragmentShader: FRAG_SHADER,
        transparent: true,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      mesh.userData = { start, cardIndex: i % STRIP_CARDS.length };
      scene.add(mesh);
      cards.push(mesh);
      cardGeos.push(geo);
      cardMats.push(mat);
    }

    function resize() {
      if (!canvas) return;
      const w = Math.max(1, canvas.clientWidth);
      const h = Math.max(1, canvas.clientHeight);
      renderer.setSize(w, h, false);
      rt.setSize(Math.max(2, Math.floor(w * PR)), Math.max(2, Math.floor(h * PR)));
      const narrow = w < 700;
      postMat.uniforms.uEdge.value = narrow ? 0.14 : 0.1;
      camera.aspect = w / h;
      camera.fov = narrow ? 64 : 50;
      camera.position.set(0, 0, 0);
      camera.rotation.set(0, narrow ? -0.32 : 0.02, 0);
      camera.updateProjectionMatrix();
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let target = 0;
    let offset = 0;
    let drag: { x: number } | null = null;
    let moved = 0;
    let lastY = window.scrollY;

    const projVec = new THREE.Vector3();
    const ndcVec = new THREE.Vector2();

    function pick(e: PointerEvent): number | null {
      if (!canvas) return null;
      const r = canvas.getBoundingClientRect();
      ndcVec.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      let best: number | null = null;
      let bestD = -Infinity;
      for (const m of cards) {
        const s = (((m.userData.start + offset + LOOP / 2) % LOOP) + LOOP) % LOOP - LOOP / 2;
        const tL = THETA0 + s / R;
        const tR = tL + CW / R;
        if (tL < THETA_MIN || tR > THETA_MAX) continue;
        const th = (tL + tR) / 2;
        const x = CENTER[0] + R * Math.sin(th);
        const z = CENTER[2] - R * Math.cos(th);
        projVec.set(x, 0, z).project(camera);
        if (projVec.z > 1) continue;
        const dx = Math.abs(projVec.x - ndcVec.x);
        const dy = Math.abs(projVec.y - ndcVec.y);
        const dist = Math.hypot(x, z);
        const halfH = CH / 2 / dist / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const halfW = ((halfH * (CW / CH)) / camera.aspect) * 1.4;
        if (dx < halfW && dy < halfH && -dist > bestD) {
          best = m.userData.cardIndex as number;
          bestD = -dist;
        }
      }
      return best;
    }

    const onPointerDown = (e: PointerEvent) => {
      drag = { x: e.clientX };
      moved = 0;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      drag.x = e.clientX;
      moved += Math.abs(dx);
      target += dx * 0.012;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (drag && moved < 5) {
        const hit = pick(e);
        if (hit !== null) {
          onOpenRef.current(STRIP_CARDS[hit].slug);
        }
      }
      drag = null;
      canvas.style.cursor = '';
    };

    const onPointerCancel = () => {
      drag = null;
      canvas.style.cursor = '';
    };

    const onScroll = () => {
      const sy = window.scrollY;
      target -= (sy - lastY) * 0.004;
      lastY = sy;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerCancel);
    window.addEventListener('scroll', onScroll, { passive: true });

    let visible = true;
    let disposed = false;
    let frameId = 0;
    let timeoutId = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        timeoutId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.ALREADY_SIGNALED;
        if (state === gl.UNSIGNALED) {
          timeoutId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          timeoutId = window.setTimeout(cb, 80);
        }
      };
      timeoutId = window.setTimeout(poll, 5);
    }

    const t0 = performance.now();
    let prev = t0;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      if (visible) {
        const t = (now - t0) / 1000;
        if (!reduce && !drag) {
          target -= dt * 0.12;
        }
        offset += (target - offset) * 0.09;
        const e = reduce ? 1 : 1 - Math.pow(1 - Math.min(1, t / 1.2), 3);
        shared.uIntro.value = e;
        shared.uOffset.value = offset + (1 - e) * 2.5;
        renderer.setRenderTarget(rt);
        renderer.render(scene, camera);
        renderer.setRenderTarget(null);
        renderer.render(postScene, postCam);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(timeoutId);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerCancel);
      window.removeEventListener('scroll', onScroll);
      cardGeos.forEach((g) => g.dispose());
      cardMats.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      postGeo.dispose();
      postMat.dispose();
      rt.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="strip"
      className="absolute inset-0 h-full w-full cursor-grab touch-pan-y"
      aria-label="Carrusel 3D de sorpresas digitales. Arrastra para explorar, haz clic para ver detalles."
    />
  );
}
