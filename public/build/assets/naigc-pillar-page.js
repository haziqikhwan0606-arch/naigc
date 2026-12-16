import {
  A as RoomEnvironment,
  D as Mesh,
  F as RawShaderMaterial,
  G as Vector3,
  L as SRGBColorSpace,
  M as PlaneGeometry,
  O as MeshStandardMaterial,
  R as Scene,
  S as HemisphereLight,
  d as GLTFLoader,
  f as PMREMGenerator,
  g as CanvasTexture,
  h as BufferGeometry,
  j as PerspectiveCamera,
  m as BufferAttribute,
  p as WebGLRenderer,
  u as MeshoptDecoder,
  x as Group,
  y as DirectionalLight
} from './cabinet-D1bqaiP_.js';

const PILLARS = [
  { id: '01', slug: 'academy.html', label: 'AI Academy', img: 'pillar_01.jpg', accent: [0.145, 0.45, 0.96], accent2: [0.22, 0.74, 0.97], icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>' },
  { id: '02', slug: 'creative-studio.html', label: 'Creative Studio', img: 'pillar_02.jpg', accent: [0.55, 0.25, 0.94], accent2: [0.92, 0.34, 0.65], icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m10 9 5 3-5 3z"/><path d="M2 8h20"/></svg>' },
  { id: '03', slug: 'workforce-talent.html', label: 'Workforce', img: 'pillar_03.jpg', accent: [0.06, 0.65, 0.58], accent2: [0.145, 0.45, 0.96], icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
  { id: '04', slug: 'business-solutions.html', label: 'Business', img: 'pillar_04.jpg', accent: [0.145, 0.42, 0.94], accent2: [0.96, 0.62, 0.14], icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/><path d="M15 9h4v4"/></svg>' },
  { id: '05', slug: 'enterprise-government.html', label: 'Enterprise', img: 'pillar_05.jpg', accent: [0.24, 0.32, 0.88], accent2: [0.12, 0.58, 0.88], icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M12 3 2 10h20z"/></svg>' },
  { id: '06', slug: 'entrepreneurship-opc.html', label: 'OPC & Startups', img: 'pillar_06.jpg', accent: [0.08, 0.68, 0.48], accent2: [0.22, 0.72, 0.92], icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4.5c1.62-1.63 5-2.5 5-2.5"/><path d="M12 15v5s3.03-.55 4.5-2c1.63-1.62 2.5-5 2.5-5"/></svg>' },
  { id: '07', slug: 'research-innovation.html', label: 'R&D', img: 'pillar_07.jpg', accent: [0.486, 0.227, 0.929], accent2: [0.22, 0.54, 0.96], icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8M3 22h18M14 22a7 7 0 1 0-7-7h14"/><circle cx="9" cy="9" r="2"/></svg>' },
  { id: '08', slug: 'future-technology.html', label: 'Future Tech', img: 'pillar_08.jpg', accent: [0.05, 0.62, 0.92], accent2: [0.486, 0.227, 0.929], icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="3"/></svg>' }
];

function initPillarBackground(nodeId, rootEl = document) {
  const canvas = rootEl.querySelector('#at-canvas');
  const stageCard = rootEl.querySelector('#at-stage-card');
  if (!canvas) return { triggerPulse() {}, destroy() {} };

  const pCfg = PILLARS.find((p) => p.id === nodeId) || PILLARS[0];
  const col1 = pCfg.accent;
  const col2 = pCfg.accent2;

  // Customize vignette softly for pillar pages (clean architectural horizon glow, no dot grid)
  const vig = rootEl.querySelector('.at-vignette');
  if (vig) {
    const c1 = `rgba(${Math.round(col1[0]*255)}, ${Math.round(col1[1]*255)}, ${Math.round(col1[2]*255)}, 0.14)`;
    const c2 = `rgba(${Math.round(col2[0]*255)}, ${Math.round(col2[1]*255)}, ${Math.round(col2[2]*255)}, 0.14)`;
    vig.style.background = `
      radial-gradient(circle at 78% 24%, ${c2}, transparent 48%),
      radial-gradient(circle at 18% 82%, ${c1}, transparent 52%),
      linear-gradient(180deg, rgba(240,245,252,0.2) 0%, rgba(226,236,248,0.45) 100%)
    `;
  }

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0xf0f5fc, 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  const scene = new Scene();
  const camera = new PerspectiveCamera(48, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 100);
  camera.position.set(0, 0.4, 11.5);

  const world = new Group();
  scene.add(world);

  // 1. Two Sweeping 3D Holographic Aurora Ribbons
  const makeRibbon = (zPos, yOffset, amp, freq, phase, cA, cB, opacity) => {
    const geo = new PlaneGeometry(36, 7.5, 96, 20);
    const mat = new RawShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAmp: { value: amp },
        uFreq: { value: freq },
        uPhase: { value: phase },
        uColA: { value: new Vector3(...cA) },
        uColB: { value: new Vector3(...cB) },
        uOpacity: { value: opacity },
        uPulse: { value: 0 }
      },
      vertexShader: `
        precision mediump float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        uniform float uAmp;
        uniform float uFreq;
        uniform float uPhase;
        varying vec2 vUv;
        varying float vWave;
        void main() {
          vUv = uv;
          vec3 p = position;
          float w = sin(p.x * uFreq + uTime * 0.75 + uPhase) * uAmp
                  + cos(p.x * uFreq * 1.7 - uTime * 0.5 + uv.y * 2.5) * (uAmp * 0.45);
          p.y += w;
          p.z += sin(p.x * 0.22 + uTime * 0.6 + uPhase) * 1.1;
          vWave = w;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        varying vec2 vUv;
        varying float vWave;
        uniform vec3 uColA;
        uniform vec3 uColB;
        uniform float uOpacity;
        uniform float uTime;
        uniform float uPulse;
        void main() {
          float yFade = sin(vUv.y * 3.14159265);
          float xFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
          float bands = 0.6 + 0.4 * sin(vUv.y * 22.0 + vWave * 1.8 - uTime * 1.4);
          vec3 col = mix(uColA, uColB, clamp(vUv.x + vWave * 0.15, 0.0, 1.0));
          float alpha = pow(yFade, 1.35) * xFade * bands * (uOpacity + uPulse * 0.08);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      side: 2
    });
    const mesh = new Mesh(geo, mat);
    mesh.position.set(0, yOffset, zPos);
    mesh.rotation.z = -0.14;
    return { mesh, mat };
  };

  const rib1 = makeRibbon(-4.5, 0.8, 1.15, 0.24, 0.0, col1, col2, 0.26);
  const rib2 = makeRibbon(-6.2, -0.7, 1.35, 0.19, 2.1, col2, col1, 0.22);
  rib2.mesh.rotation.z = 0.12;
  world.add(rib1.mesh, rib2.mesh);

  // 2. Floating 3D Hexagonal Wireframe Pillars (representing the 8 NAIGC Pillars)
  const makeHexPrism = (radius, height, colorHex) => {
    const pos = [], uvsP = [], idxP = [];
    let vo = 0;
    const addEdge = (a, b) => {
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const px = (-dy / len) * 0.022, py = (dx / len) * 0.022;
      pos.push(
        a[0] - px, a[1] - py, a[2],
        a[0] + px, a[1] + py, a[2],
        b[0] + px, b[1] + py, b[2],
        b[0] - px, b[1] - py, b[2]
      );
      uvsP.push(0, 0, 0, 1, 1, 1, 1, 0);
      idxP.push(vo, vo + 1, vo + 2, vo, vo + 2, vo + 3);
      vo += 4;
    };
    const top = [], bot = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      top.push([Math.cos(a) * radius, height * 0.5, Math.sin(a) * radius]);
      bot.push([Math.cos(a) * radius, -height * 0.5, Math.sin(a) * radius]);
    }
    for (let i = 0; i < 6; i++) {
      const next = (i + 1) % 6;
      addEdge(top[i], top[next]);
      addEdge(bot[i], bot[next]);
      addEdge(bot[i], top[i]);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(uvsP), 2));
    g.setIndex(idxP);
    const m = new RawShaderMaterial({
      uniforms: { uCol: { value: new Vector3(...colorHex) } },
      vertexShader: 'precision mediump float;attribute vec3 position;attribute vec2 uv;uniform mat4 modelViewMatrix;uniform mat4 projectionMatrix;varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: 'precision mediump float;varying vec2 vUv;uniform vec3 uCol;void main(){float edge=sin(vUv.y*3.14159);gl_FragColor=vec4(uCol,edge*0.36);}',
      transparent: true,
      depthWrite: false,
      side: 2
    });
    return new Mesh(g, m);
  };

  const prismSpecs = [
    { pos: [-7.8, -1.6, -2.5], r: 0.65, h: 3.4, col: col1, spd: 0.24 },
    { pos: [-6.1, 2.5, -4.4], r: 0.48, h: 2.6, col: col2, spd: -0.32 },
    { pos: [-8.9, 1.4, -5.8], r: 0.72, h: 4.0, col: col1, spd: 0.18 },
    { pos: [7.6, 2.3, -3.0], r: 0.58, h: 3.1, col: col2, spd: -0.26 },
    { pos: [8.6, -1.9, -4.6], r: 0.7, h: 3.8, col: col1, spd: 0.22 },
    { pos: [5.9, -3.1, -5.2], r: 0.46, h: 2.4, col: col2, spd: -0.3 },
    { pos: [-1.8, 3.6, -6.5], r: 0.52, h: 2.2, col: col1, spd: 0.2 },
    { pos: [2.2, -3.5, -6.0], r: 0.55, h: 2.5, col: col2, spd: -0.21 }
  ];
  const prisms = prismSpecs.map((s) => {
    const mesh = makeHexPrism(s.r, s.h, s.col);
    mesh.position.set(...s.pos);
    mesh.rotation.x = 0.28;
    world.add(mesh);
    return { mesh, baseY: s.pos[1], spd: s.spd };
  });

  // 3. Soft Rising Bokeh Discs
  const bokehCount = 90;
  const bPos = new Float32Array(bokehCount * 4 * 3);
  const bUv = new Float32Array(bokehCount * 4 * 2);
  const bSeed = new Float32Array(bokehCount * 4);
  const bIdx = [];
  for (let i = 0; i < bokehCount; i++) {
    const cx = (Math.random() - 0.5) * 24;
    const cy = (Math.random() - 0.5) * 14;
    const cz = -1.5 - Math.random() * 8.0;
    const sz = 0.12 + Math.random() * 0.26;
    const sd = Math.random() * 6.283;
    const off = [[-sz, -sz], [sz, -sz], [sz, sz], [-sz, sz]];
    const uvA = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (let v = 0; v < 4; v++) {
      const idx = i * 4 + v;
      bPos[idx * 3] = cx + off[v][0];
      bPos[idx * 3 + 1] = cy + off[v][1];
      bPos[idx * 3 + 2] = cz;
      bUv[idx * 2] = uvA[v][0];
      bUv[idx * 2 + 1] = uvA[v][1];
      bSeed[idx] = sd;
    }
    const base = i * 4;
    bIdx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const bkGeo = new BufferGeometry();
  bkGeo.setAttribute('position', new BufferAttribute(bPos, 3));
  bkGeo.setAttribute('uv', new BufferAttribute(bUv, 2));
  bkGeo.setAttribute('aSeed', new BufferAttribute(bSeed, 1));
  bkGeo.setIndex(bIdx);
  const bkMat = new RawShaderMaterial({
    uniforms: { uTime: { value: 0 }, uColA: { value: new Vector3(...col1) }, uColB: { value: new Vector3(...col2) } },
    vertexShader: 'precision mediump float;attribute vec3 position;attribute vec2 uv;attribute float aSeed;uniform mat4 modelViewMatrix;uniform mat4 projectionMatrix;uniform float uTime;varying vec2 vUv;varying float vSeed;void main(){vUv=uv;vSeed=aSeed;vec3 p=position;p.y+=mod(uTime*0.25+aSeed,4.0)-2.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}',
    fragmentShader: 'precision mediump float;varying vec2 vUv;varying float vSeed;uniform vec3 uColA;uniform vec3 uColB;void main(){float d=length(vUv-0.5)*2.0;float circle=smoothstep(1.0,0.45,d)*0.32;vec3 col=mix(uColA,uColB,fract(vSeed));gl_FragColor=vec4(col,circle*(0.35+0.35*sin(vSeed*3.0)));}',
    transparent: true,
    depthWrite: false
  });
  world.add(new Mesh(bkGeo, bkMat));

  let targetRotX = 0, targetRotY = 0, curRotX = 0, curRotY = 0, pulse = 0;
  const onPointerMove = (e) => {
    const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
    const ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
    targetRotY = nx * 0.18;
    targetRotX = ny * 0.11;
    if (stageCard && !stageCard.classList.contains('is-switching')) {
      stageCard.style.transform = `rotateY(${nx * 2.2}deg) rotateX(${-ny * 1.6}deg)`;
    }
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  };
  window.addEventListener('resize', onResize, { passive: true });

  let rafId = 0;
  let disposed = false;
  const start = performance.now();
  const animate = (now) => {
    if (disposed) return;
    const t = (now - start) * 0.001;
    curRotX += (targetRotX - curRotX) * 0.06;
    curRotY += (targetRotY - curRotY) * 0.06;
    pulse *= 0.94;

    world.rotation.y = curRotY + Math.sin(t * 0.22) * 0.05;
    world.rotation.x = curRotX;

    rib1.mat.uniforms.uTime.value = t;
    rib1.mat.uniforms.uPulse.value = pulse;
    rib2.mat.uniforms.uTime.value = t;
    rib2.mat.uniforms.uPulse.value = pulse;
    bkMat.uniforms.uTime.value = t;

    prisms.forEach((p, idx) => {
      p.mesh.rotation.y = t * p.spd + idx * 0.8;
      p.mesh.position.y = p.baseY + Math.sin(t * 0.85 + idx * 1.1) * 0.26;
    });

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  };
  rafId = requestAnimationFrame(animate);

  return {
    triggerPulse() { pulse = 1.0; },
    destroy() {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      try { renderer.dispose(); } catch {}
    }
  };
}

function buildChestBadge(cm) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const grd = ctx.createLinearGradient(0, 40, 0, 300);
  grd.addColorStop(0, '#0a64c8'); grd.addColorStop(0.55, '#043c8c'); grd.addColorStop(1, '#01183b');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, 512, 512);
  ctx.save(); ctx.translate(256, 164); ctx.scale(1.25, 1);
  ctx.fillStyle = '#ffffff'; ctx.font = "900 68px 'Plus Jakarta Sans',sans-serif";
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('NAIGC', 0, 0); ctx.restore();
  const tex = new CanvasTexture(c);
  tex.colorSpace = 'srgb'; tex.flipY = false; tex.needsUpdate = true;
  cm.material = new MeshStandardMaterial({
    map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.35,
    roughness: 0.2, metalness: 0.1, side: 2
  });
}

function createVisorDrawer(vm) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = 'srgb'; tex.flipY = false; tex.needsUpdate = true;
  vm.material = new MeshStandardMaterial({
    map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.65,
    roughness: 0.14, metalness: 0.08
  });
  return (tMs, lookX = 0, lookY = 0) => {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0a1632'; ctx.fillRect(0, 0, 512, 512);
    const blinkCycle = tMs % 2400;
    let blinkScale = 1;
    if (blinkCycle < 360) blinkScale = Math.max(0.05, 1 - Math.sin((blinkCycle / 360) * Math.PI) * 0.95);
    else if (blinkCycle >= 480 && blinkCycle < 820) blinkScale = Math.max(0.05, 1 - Math.sin(((blinkCycle - 480) / 340) * Math.PI) * 0.95);
    const ox = Math.max(-22, Math.min(22, lookX * 18));
    const oy = Math.max(-14, Math.min(14, lookY * 12));
    ctx.save();
    ctx.translate(ox, oy);
    ctx.shadowColor = '#00e5ff'; ctx.shadowBlur = 10 + 10 * blinkScale; ctx.fillStyle = '#66f2ff';
    [-66, 66].forEach((dx) => {
      ctx.save(); ctx.translate(256 + dx, 130);
      if (blinkScale < 0.28) {
        ctx.beginPath(); ctx.strokeStyle = '#66f2ff'; ctx.lineWidth = 11; ctx.lineCap = 'round';
        ctx.moveTo(-24, 4); ctx.quadraticCurveTo(0, -10, 24, 4); ctx.stroke();
      } else {
        ctx.scale(1 + (1 - blinkScale) * 0.18, blinkScale);
        ctx.beginPath(); ctx.ellipse(0, 0, 22, 26, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });
    ctx.beginPath(); ctx.strokeStyle = '#66f2ff'; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.arc(256, 176, 66, Math.PI * 0.18, Math.PI * 0.82); ctx.stroke();
    ctx.restore();
    tex.needsUpdate = true;
  };
}

function createBootFire() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const tex = new CanvasTexture(c); tex.colorSpace = 'srgb';
  const mat = new MeshStandardMaterial({
    map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 2.0,
    toneMapped: false, transparent: true, depthWrite: false, side: 2
  });
  const draw = (t) => {
    const ctx = c.getContext('2d'), w = 128, h = 256;
    ctx.clearRect(0, 0, w, h);
    const fl = 0.9 + Math.sin(t * 20) * 0.06, sw = Math.sin(t * 14) * 5;
    const g = ctx.createLinearGradient(w / 2, 8, w / 2 + sw, h * fl);
    g.addColorStop(0, 'rgba(200,252,255,0.98)');
    g.addColorStop(0.25, 'rgba(0,210,255,0.95)');
    g.addColorStop(0.65, 'rgba(0,100,255,0.65)');
    g.addColorStop(1, 'rgba(0,20,140,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(w * 0.2, 8);
    ctx.bezierCurveTo(w * 0.08, 70, w * 0.25 + sw, 170, w * 0.5 + sw, 245 * fl);
    ctx.bezierCurveTo(w * 0.75 + sw, 170, w * 0.92, 70, w * 0.8, 8);
    ctx.closePath(); ctx.fill();
    tex.needsUpdate = true;
  };
  const makePlume = (boot) => {
    const g = new Group();
    let fm = boot;
    if (!fm.isMesh) boot.traverse((ch) => { if (ch.isMesh && !fm.isMesh) fm = ch; });
    fm.geometry.computeBoundingBox();
    const b = new (fm.geometry.boundingBox.constructor)().setFromObject(boot);
    const bw = Math.max(0.004, b.max.x - b.min.x), fh = bw * 2.4, fw = bw * 1.4;
    const geo = new PlaneGeometry(fw, fh);
    for (let k = 0; k < 3; k++) {
      const p = new Mesh(geo, mat);
      p.rotation.y = (k * Math.PI) / 3;
      p.position.y = -fh * 0.42;
      g.add(p);
    }
    g.position.set((b.min.x + b.max.x) * 0.5, b.min.y + fh * 0.03, (b.min.z + b.max.z) * 0.5);
    return g;
  };
  return { draw, makePlume };
}

function rotateWorld(item, axis, angle) {
  const n = item.node, Q = n.quaternion.constructor;
  n.quaternion.copy(item.q);
  if (n.parent) {
    n.parent.updateMatrixWorld(true);
    const pq = new Q(); n.parent.getWorldQuaternion(pq);
    const la = axis.clone().applyQuaternion(pq.invert()).normalize();
    n.quaternion.premultiply(new Q().setFromAxisAngle(la, angle));
  }
}

function rotateWorld2(item, ax1, ang1, ax2, ang2) {
  const n = item.node, Q = n.quaternion.constructor;
  n.quaternion.copy(item.q);
  if (n.parent) {
    n.parent.updateMatrixWorld(true);
    const pq = new Q(); n.parent.getWorldQuaternion(pq);
    pq.invert();
    if (ang1) {
      const l1 = ax1.clone().applyQuaternion(pq).normalize();
      n.quaternion.premultiply(new Q().setFromAxisAngle(l1, ang1));
    }
    if (ang2) {
      const l2 = ax2.clone().applyQuaternion(pq).normalize();
      n.quaternion.premultiply(new Q().setFromAxisAngle(l2, ang2));
    }
  }
}

function makeBoxGeo(w, h, d) {
  const hw = w * 0.5, hh = h * 0.5, hd = d * 0.5;
  const p = [
    -hw,-hh,hd, hw,-hh,hd, hw,hh,hd, -hw,hh,hd,
    hw,-hh,-hd, -hw,-hh,-hd, -hw,hh,-hd, hw,hh,-hd,
    -hw,hh,hd, hw,hh,hd, hw,hh,-hd, -hw,hh,-hd,
    -hw,-hh,-hd, hw,-hh,-hd, hw,-hh,hd, -hw,-hh,hd,
    hw,-hh,hd, hw,-hh,-hd, hw,hh,-hd, hw,hh,hd,
    -hw,-hh,-hd, -hw,-hh,hd, -hw,hh,hd, -hw,hh,-hd
  ];
  const idx = [];
  for (let i = 0; i < 6; i++) {
    const o = i * 4;
    idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeCylGeo(rt, rb, h, seg = 16) {
  const pos = [], idx = [];
  const hh = h * 0.5;
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    pos.push(ca * rt, hh, sa * rt, ca * rb, -hh, sa * rb);
  }
  for (let i = 0; i < seg; i++) {
    const o = i * 2;
    idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
  }
  const tc = pos.length / 3;
  pos.push(0, hh, 0, 0, -hh, 0);
  for (let i = 0; i < seg; i++) {
    const o = i * 2;
    idx.push(tc, o + 2, o, tc + 1, o + 1, o + 3);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makeRingGeo(rIn, rOut, seg = 28) {
  const pos = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    pos.push(ca * rIn, 0, sa * rIn, ca * rOut, 0, sa * rOut);
  }
  for (let i = 0; i < seg; i++) {
    const o = i * 2;
    idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function buildPillarSceneProps(nodeId, { root, rightPalm, leftPalm, headGroupItem, helmetGroup, normScale }) {
  const propGroup = new Group();
  root.add(propGroup);

  const mSlate = new MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.35 });
  const mPorcelain = new MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.1 });
  const mCobalt = new MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3, metalness: 0.25 });
  const mViolet = new MeshStandardMaterial({ color: 0x7c3aed, roughness: 0.3, metalness: 0.25 });
  const mGold = new MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.28, metalness: 0.45 });
  const mCyanGlow = new MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.85, roughness: 0.2 });
  const mHoloGlass = new MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x2563eb, emissiveIntensity: 0.35, transparent: true, opacity: 0.72, side: 2 });

  const addBox = (parent, w, h, d, x, y, z, mat, rx = 0, ry = 0, rz = 0) => {
    const m = new Mesh(makeBoxGeo(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    parent.add(m);
    return m;
  };

  if (nodeId === '01') {
    const chair = new Group();
    addBox(chair, 0.56, 0.06, 0.52, 0, -0.34, -0.05, mCobalt);
    addBox(chair, 0.52, 0.44, 0.06, 0, -0.1, -0.28, mCobalt, -0.1);
    [[-0.22, -0.26], [0.22, -0.26], [-0.22, 0.16], [0.22, 0.16]].forEach(([lx, lz]) => {
      addBox(chair, 0.045, 0.46, 0.045, lx, -0.58, lz, mSlate);
    });
    propGroup.add(chair);

    const desk = new Group();
    addBox(desk, 0.96, 0.055, 0.58, 0, -0.12, 0.46, mPorcelain, 0.06, 0, 0);
    addBox(desk, 0.92, 0.03, 0.52, 0, -0.155, 0.46, mCobalt, 0.06, 0, 0);
    [[-0.4, 0.24], [0.4, 0.24], [-0.4, 0.68], [0.4, 0.68]].forEach(([lx, lz]) => {
      addBox(desk, 0.045, 0.66, 0.045, lx, -0.46, lz, mSlate);
    });

    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 192;
    const bctx = bc.getContext('2d');
    bctx.fillStyle = '#ffffff'; bctx.fillRect(0, 0, 256, 192);
    bctx.strokeStyle = '#cbd5e1'; bctx.lineWidth = 2;
    for (let y = 26; y < 176; y += 18) {
      bctx.beginPath(); bctx.moveTo(18, y); bctx.lineTo(116, y); bctx.stroke();
      bctx.beginPath(); bctx.moveTo(140, y); bctx.lineTo(238, y); bctx.stroke();
    }
    bctx.fillStyle = '#2563eb'; bctx.fillRect(126, 0, 4, 192);
    const bookTex = new CanvasTexture(bc); bookTex.colorSpace = 'srgb';
    const mBook = new MeshStandardMaterial({ map: bookTex, roughness: 0.6 });
    const book = new Group();
    book.position.set(0.02, -0.075, 0.44);
    book.rotation.set(0.06, -0.08, 0);
    addBox(book, 0.42, 0.025, 0.3, 0, 0, 0, mCobalt);
    const pages = new Mesh(new PlaneGeometry(0.39, 0.27), mBook);
    pages.rotation.x = -Math.PI * 0.5;
    pages.position.y = 0.014;
    book.add(pages);
    desk.add(book);

    // Small stack of books on the desk corner
    addBox(desk, 0.22, 0.035, 0.16, -0.32, -0.075, 0.48, mViolet, 0.06, 0.14, 0);
    addBox(desk, 0.2, 0.03, 0.15, -0.32, -0.042, 0.48, mGold, 0.06, -0.08, 0);
    propGroup.add(desk);

    if (rightPalm) {
      root.updateMatrixWorld(true);
      const ws = new Vector3(); rightPalm.getWorldScale(ws);
      const pen = new Mesh(makeCylGeo(0.015, 0.006, 0.24, 10), mGold);
      const pInv = 1 / Math.max(0.0001, ws.y);
      pen.scale.setScalar(pInv);
      pen.position.set(0, -0.04 * pInv, 0.08 * pInv);
      pen.rotation.set(Math.PI * 0.38, 0, 0);
      rightPalm.add(pen);
    }
    return () => {};
  }

  if (nodeId === '02') {
    const camGroup = new Group();
    camGroup.position.set(0.58, -0.05, 0.22);
    camGroup.rotation.y = -0.35;
    addBox(camGroup, 0.28, 0.2, 0.36, 0, 0.24, 0, mSlate);
    const lens = new Mesh(makeCylGeo(0.09, 0.075, 0.18, 16), mCobalt);
    lens.rotation.x = Math.PI * 0.5; lens.position.set(0, 0.24, 0.24);
    camGroup.add(lens);
    const glass = new Mesh(makeCylGeo(0.07, 0.07, 0.02, 16), mCyanGlow);
    glass.rotation.x = Math.PI * 0.5; glass.position.set(0, 0.24, 0.33);
    camGroup.add(glass);
    const reel1 = new Mesh(makeCylGeo(0.11, 0.11, 0.05, 16), mViolet);
    reel1.rotation.z = Math.PI * 0.5; reel1.position.set(0, 0.42, -0.08);
    const reel2 = new Mesh(makeCylGeo(0.11, 0.11, 0.05, 16), mViolet);
    reel2.rotation.z = Math.PI * 0.5; reel2.position.set(0, 0.42, 0.1);
    camGroup.add(reel1, reel2);
    addBox(camGroup, 0.04, 0.85, 0.04, 0, -0.24, 0, mSlate);
    propGroup.add(camGroup);

    const clap = new Group();
    clap.position.set(-0.46, 0.08, 0.38);
    clap.rotation.set(-0.1, 0.3, 0.08);
    addBox(clap, 0.32, 0.22, 0.025, 0, 0, 0, mSlate);
    const arm = addBox(clap, 0.32, 0.05, 0.028, 0, 0.13, 0, mPorcelain);
    propGroup.add(clap);
    return (t) => {
      const snap = Math.max(0, Math.sin(t * 2.2));
      arm.rotation.z = snap * 0.35;
      reel1.rotation.x = t * 1.4;
      reel2.rotation.x = t * 1.4;
    };
  }

  if (nodeId === '03') {
    const board = new Group();
    board.position.set(-0.56, 0.18, 0.28);
    board.rotation.y = 0.36;
    addBox(board, 0.58, 0.42, 0.02, 0, 0, 0, mHoloGlass);
    const b1 = addBox(board, 0.38, 0.045, 0.028, -0.04, 0.1, 0.01, mCyanGlow);
    const b2 = addBox(board, 0.3, 0.045, 0.028, -0.08, 0, 0.01, mPorcelain);
    const b3 = addBox(board, 0.42, 0.045, 0.028, -0.02, -0.1, 0.01, mGold);
    propGroup.add(board);
    return (t) => {
      board.position.y = 0.18 + Math.sin(t * 1.8) * 0.04;
      b1.scale.x = 0.85 + Math.sin(t * 2.1) * 0.15;
      b2.scale.x = 0.8 + Math.cos(t * 1.7) * 0.18;
      b3.scale.x = 0.9 + Math.sin(t * 1.5 + 1) * 0.1;
    };
  }

  if (nodeId === '04') {
    // Business Solutions: Fruit Stall (counter, striped canopy, fruit crates & apple in right hand)
    const stall = new Group();
    stall.position.set(0, -0.34, 0.46);
    const mWood = new MeshStandardMaterial({ color: 0xb45309, roughness: 0.65, metalness: 0.08 });
    const mWoodLight = new MeshStandardMaterial({ color: 0xd97706, roughness: 0.55, metalness: 0.08 });
    const mRed = new MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.1 });
    const mOrange = new MeshStandardMaterial({ color: 0xf97316, roughness: 0.4, metalness: 0.08 });
    const mGreen = new MeshStandardMaterial({ color: 0x22c55e, roughness: 0.4, metalness: 0.08 });

    // Counter base & top
    addBox(stall, 1.06, 0.48, 0.44, 0, -0.22, 0, mWood);
    addBox(stall, 1.12, 0.055, 0.5, 0, 0.04, 0, mPorcelain);

    // Front signboard
    const sc = document.createElement('canvas'); sc.width = 256; sc.height = 96;
    const sctx = sc.getContext('2d');
    sctx.fillStyle = '#1e3a8a'; sctx.fillRect(0, 0, 256, 96);
    sctx.strokeStyle = '#fbbf24'; sctx.lineWidth = 6; sctx.strokeRect(6, 6, 244, 84);
    sctx.fillStyle = '#ffffff'; sctx.font = 'bold 28px sans-serif'; sctx.textAlign = 'center';
    sctx.fillText('FRESH FRUITS', 128, 56);
    const signTex = new CanvasTexture(sc); signTex.colorSpace = 'srgb';
    const signMesh = new Mesh(new PlaneGeometry(0.76, 0.26), new MeshStandardMaterial({ map: signTex, roughness: 0.4 }));
    signMesh.position.set(0, -0.18, 0.225);
    stall.add(signMesh);

    // Canopy posts & striped awning
    addBox(stall, 0.045, 1.18, 0.045, -0.5, 0.62, -0.16, mWood);
    addBox(stall, 0.045, 1.18, 0.045, 0.5, 0.62, -0.16, mWood);
    for (let i = 0; i < 6; i++) {
      const sx = -0.45 + i * 0.18;
      addBox(stall, 0.18, 0.04, 0.56, sx, 1.18, 0.05, i % 2 === 0 ? mRed : mPorcelain, 0.24, 0, 0);
    }

    // Left crate (Red Apples) + Right crate (Oranges & Mangoes)
    addBox(stall, 0.36, 0.08, 0.28, -0.3, 0.1, 0.02, mWoodLight, 0.12, 0, 0);
    addBox(stall, 0.36, 0.08, 0.28, 0.16, 0.1, 0.02, mWoodLight, 0.12, 0, 0);
    const makeFruit = (x, y, z, r, mat) => {
      const f = new Mesh(makeCylGeo(r * 0.85, r * 0.85, r * 1.7, 12), mat);
      f.position.set(x, y, z);
      stall.add(f);
      const leaf = addBox(stall, 0.025, 0.015, 0.04, x, y + r * 0.95, z, mGreen, 0.3, 0.4, 0);
      return leaf;
    };
    [[-0.38, 0.16, 0.04], [-0.3, 0.16, 0.06], [-0.22, 0.16, 0.02], [-0.34, 0.18, -0.04], [-0.26, 0.22, 0.03]].forEach(([fx, fy, fz]) => {
      makeFruit(fx, fy, fz, 0.045, mRed);
    });
    [[0.08, 0.16, 0.04], [0.16, 0.16, 0.06], [0.24, 0.16, 0.02], [0.12, 0.18, -0.04], [0.2, 0.22, 0.03]].forEach(([fx, fy, fz]) => {
      makeFruit(fx, fy, fz, 0.045, mOrange);
    });

    // Small yellow bananas / melon on the right side
    makeFruit(0.42, 0.14, 0.04, 0.06, mGreen);
    propGroup.add(stall);

    // Mascot holds a fresh apple in its right hand offering it to customers
    if (rightPalm) {
      root.updateMatrixWorld(true);
      const ws = new Vector3(); rightPalm.getWorldScale(ws);
      const pInv = 1 / Math.max(0.0001, ws.y);
      const appleWrap = new Group();
      appleWrap.scale.setScalar(pInv);
      appleWrap.position.set(0, 0.02 * pInv, 0.08 * pInv);
      const heldApple = new Mesh(makeCylGeo(0.055, 0.055, 0.1, 12), mRed);
      const stem = addBox(appleWrap, 0.02, 0.03, 0.02, 0, 0.06, 0, mGreen, 0, 0, 0.2);
      appleWrap.add(heldApple, stem);
      rightPalm.add(appleWrap);
    }
    return () => {};
  }

  if (nodeId === '05') {
    // Enterprise & Government: Judge in Court (Mahogany Bench, Scales of Justice, Sound Block & Gavel)
    const bench = new Group();
    bench.position.set(0, -0.34, 0.44);
    const mMahogany = new MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.55, metalness: 0.12 });
    const mMahoganyDark = new MeshStandardMaterial({ color: 0x451a03, roughness: 0.65, metalness: 0.1 });

    // Judge bench body, top ledge & gold trim
    addBox(bench, 1.08, 0.5, 0.42, 0, -0.22, 0, mMahogany);
    addBox(bench, 1.14, 0.055, 0.48, 0, 0.04, 0, mMahoganyDark);
    addBox(bench, 1.1, 0.025, 0.44, 0, 0.015, 0, mGold);

    // Courtroom plaque
    const jc = document.createElement('canvas'); jc.width = 256; jc.height = 96;
    const jctx = jc.getContext('2d');
    jctx.fillStyle = '#1e293b'; jctx.fillRect(0, 0, 256, 96);
    jctx.strokeStyle = '#f59e0b'; jctx.lineWidth = 6; jctx.strokeRect(6, 6, 244, 84);
    jctx.fillStyle = '#fef3c7'; jctx.font = 'bold 26px sans-serif'; jctx.textAlign = 'center';
    jctx.fillText('COURT', 128, 56);
    const jTex = new CanvasTexture(jc); jTex.colorSpace = 'srgb';
    const jSign = new Mesh(new PlaneGeometry(0.68, 0.24), new MeshStandardMaterial({ map: jTex, roughness: 0.4 }));
    jSign.position.set(0, -0.18, 0.215);
    bench.add(jSign);

    // Sound block on viewer's left (aligned directly under gavel head at strike bottom)
    const block = new Mesh(makeCylGeo(0.095, 0.105, 0.045, 16), mMahoganyDark);
    block.position.set(-0.34, 0.08, 0.12);
    bench.add(block);

    // Law book in center-right
    addBox(bench, 0.22, 0.04, 0.16, 0.06, 0.085, 0.06, mCobalt, 0, -0.12, 0);

    // Golden Scales of Justice on viewer's right
    const scales = new Group();
    scales.position.set(0.36, 0.07, 0.02);
    const sBase = new Mesh(makeCylGeo(0.06, 0.08, 0.03, 14), mGold);
    const sPost = new Mesh(makeCylGeo(0.014, 0.018, 0.26, 10), mGold);
    sPost.position.y = 0.13;
    const sBeam = new Group();
    sBeam.position.y = 0.25;
    addBox(sBeam, 0.24, 0.015, 0.015, 0, 0, 0, mGold);
    const panL = new Mesh(makeCylGeo(0.045, 0.025, 0.02, 12), mGold);
    panL.position.set(-0.1, -0.07, 0);
    const panR = new Mesh(makeCylGeo(0.045, 0.025, 0.02, 12), mGold);
    panR.position.set(0.1, -0.07, 0);
    sBeam.add(panL, panR);
    scales.add(sBase, sPost, sBeam);
    bench.add(scales);
    propGroup.add(bench);

    // Judge Gavel in Right Hand (aligned to bind-pose palm axes so fist grips handle cleanly)
    if (rightPalm) {
      root.updateMatrixWorld(true);
      const ws = new Vector3(); rightPalm.getWorldScale(ws);
      const pInv = 1 / Math.max(0.0001, ws.y);
      const Q = rightPalm.quaternion.constructor;
      const pq = new Q(); rightPalm.getWorldQuaternion(pq);
      const rq = new Q(); root.getWorldQuaternion(rq);

      const gavel = new Group();
      gavel.quaternion.copy(pq).invert().multiply(rq);
      gavel.scale.setScalar(pInv);
      const palmOff = new Vector3(-0.015 * pInv, 0.01 * pInv, 0.045 * pInv).applyQuaternion(gavel.quaternion);
      gavel.position.copy(palmOff);

      const gavelTilt = new Group();
      gavelTilt.rotation.set(1.85, Math.PI * 0.25, -0.15);
      const handle = new Mesh(makeCylGeo(0.016, 0.018, 0.32, 10), mMahogany);
      handle.position.y = 0.04;
      const head = new Mesh(makeCylGeo(0.05, 0.05, 0.17, 14), mMahoganyDark);
      head.rotation.z = Math.PI * 0.5;
      head.position.y = 0.19;
      const band = new Mesh(makeCylGeo(0.052, 0.052, 0.034, 14), mGold);
      band.rotation.z = Math.PI * 0.5;
      band.position.y = 0.19;
      gavelTilt.add(handle, head, band);
      gavel.add(gavelTilt);
      rightPalm.add(gavel);
    }

    // Judge Wig (classic white powdered curls on top & sides of helmet, aligned to root axes)
    if (headGroupItem) {
      root.updateMatrixWorld(true);
      const ws = new Vector3(); headGroupItem.node.getWorldScale(ws);
      const hInv = 1 / Math.max(0.0001, ws.y);
      const Q = headGroupItem.node.quaternion.constructor;
      const hq = new Q(); headGroupItem.node.getWorldQuaternion(hq);
      const rq = new Q(); root.getWorldQuaternion(rq);

      const wigPivot = new Group();
      wigPivot.quaternion.copy(hq).invert().multiply(rq);
      wigPivot.scale.setScalar(hInv * 1.05);
      const helmLocal = new Vector3(0, 0.48, -0.04);
      headGroupItem.node.worldToLocal(helmLocal);
      wigPivot.position.copy(helmLocal);

      const mWig = new MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.72, metalness: 0.04, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
      const mWigShade = new MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.78, metalness: 0.04, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
      const crownL = new Mesh(makeCylGeo(0.16, 0.18, 0.1, 16), mWig);
      crownL.position.set(-0.18, 0.34, -0.04);
      crownL.rotation.z = 0.25;
      const crownR = new Mesh(makeCylGeo(0.16, 0.18, 0.1, 16), mWig);
      crownR.position.set(0.18, 0.34, -0.04);
      crownR.rotation.z = -0.25;
      const crownC = new Mesh(makeCylGeo(0.14, 0.16, 0.08, 16), mWig);
      crownC.position.set(0, 0.37, -0.04);
      const backRoll = new Mesh(makeCylGeo(0.24, 0.26, 0.28, 16), mWigShade);
      backRoll.position.set(0, 0.08, -0.34);
      wigPivot.add(crownL, crownR, crownC, backRoll);
      [-1, 1].forEach((side) => {
        for (let tier = 0; tier < 3; tier++) {
          const curl = new Mesh(makeCylGeo(0.068, 0.068, 0.2, 14), tier % 2 === 0 ? mWig : mWigShade);
          curl.rotation.x = Math.PI * 0.5;
          curl.position.set(side * (0.44 - tier * 0.015), 0.14 - tier * 0.125, -0.06);
          wigPivot.add(curl);
        }
      });
      headGroupItem.node.add(wigPivot);
    }

    return (t) => {
      sBeam.rotation.z = Math.sin(t * 1.4) * 0.08;
    };
  }

  if (nodeId === '06') {
    const pad = new Group();
    pad.position.set(0.56, -0.34, 0.22);
    const rocket = new Group();
    rocket.position.y = 0.34;
    const bodyM = new Mesh(makeCylGeo(0.11, 0.12, 0.42, 16), mPorcelain);
    const nose = new Mesh(makeCylGeo(0.01, 0.11, 0.22, 16), mCobalt);
    nose.position.y = 0.32;
    const exhaust = new Mesh(makeCylGeo(0.07, 0.02, 0.18, 12), mCyanGlow);
    exhaust.position.y = -0.28;
    addBox(rocket, 0.32, 0.12, 0.03, 0, -0.14, 0, mViolet);
    addBox(rocket, 0.03, 0.12, 0.32, 0, -0.14, 0, mViolet);
    rocket.add(bodyM, nose, exhaust);
    pad.add(rocket);
    propGroup.add(pad);
    return (t) => {
      rocket.position.y = 0.34 + Math.sin(t * 3.2) * 0.05;
      rocket.rotation.y = t * 0.6;
      exhaust.scale.y = 0.85 + Math.sin(t * 18) * 0.25;
    };
  }

  if (nodeId === '07') {
    if (rightPalm) {
      root.updateMatrixWorld(true);
      const ws = new Vector3(); rightPalm.getWorldScale(ws);
      const pInv = 1 / Math.max(0.0001, ws.y);
      const Q = rightPalm.quaternion.constructor;
      const pq = new Q(); rightPalm.getWorldQuaternion(pq);
      const rq = new Q(); root.getWorldQuaternion(rq);

      const magnifier = new Group();
      magnifier.quaternion.copy(pq).invert().multiply(rq);
      magnifier.scale.setScalar(pInv);
      const palmOff = new Vector3(-0.015 * pInv, 0.01 * pInv, 0.045 * pInv).applyQuaternion(magnifier.quaternion);
      magnifier.position.copy(palmOff);

      const magTilt = new Group();
      magTilt.rotation.set(1.85, 0.18, -0.18);
      const mMagFrame = new MeshStandardMaterial({ color: 0x334155, roughness: 0.28, metalness: 0.6, side: 2 });
      const handle = new Mesh(makeCylGeo(0.018, 0.02, 0.24, 10), mSlate);
      handle.position.y = 0.02;
      const collar = new Mesh(makeCylGeo(0.024, 0.022, 0.04, 12), mGold);
      collar.position.y = 0.14;
      const rimF = new Mesh(makeRingGeo(0.105, 0.14, 28), mMagFrame);
      rimF.rotation.x = Math.PI * 0.5;
      rimF.position.set(0, 0.29, 0.01);
      const rimB = new Mesh(makeRingGeo(0.105, 0.14, 28), mMagFrame);
      rimB.rotation.x = Math.PI * 0.5;
      rimB.position.set(0, 0.29, -0.01);
      const lens = new Mesh(makeCylGeo(0.106, 0.106, 0.016, 28), mHoloGlass);
      lens.rotation.x = Math.PI * 0.5;
      lens.position.y = 0.29;
      magTilt.add(handle, collar, rimF, rimB, lens);
      magnifier.add(magTilt);
      rightPalm.add(magnifier);
    }

    if (headGroupItem) {
      root.updateMatrixWorld(true);
      const ws = new Vector3(); headGroupItem.node.getWorldScale(ws);
      const hInv = 1 / Math.max(0.0001, ws.y);
      const Q = headGroupItem.node.quaternion.constructor;
      const hq = new Q(); headGroupItem.node.getWorldQuaternion(hq);
      const rq = new Q(); root.getWorldQuaternion(rq);

      const glassesPivot = new Group();
      glassesPivot.quaternion.copy(hq).invert().multiply(rq);
      glassesPivot.scale.setScalar(hInv);
      const visorLocal = new Vector3(0, 0.49, 0.37);
      headGroupItem.node.worldToLocal(visorLocal);
      glassesPivot.position.copy(visorLocal);

      const mSpecFrame = new MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.15, side: 2 });
      const mSpecLens = new MeshStandardMaterial({ color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 0.16, transparent: true, opacity: 0.26, roughness: 0.12 });
      [-1, 1].forEach((side) => {
        const ringF = new Mesh(makeRingGeo(0.115, 0.148, 28), mSpecFrame);
        ringF.rotation.x = Math.PI * 0.5;
        ringF.position.set(side * 0.155, 0, 0.008);
        const ringB = new Mesh(makeRingGeo(0.115, 0.148, 28), mSpecFrame);
        ringB.rotation.x = Math.PI * 0.5;
        ringB.position.set(side * 0.155, 0, -0.008);
        const specLens = new Mesh(makeCylGeo(0.116, 0.116, 0.012, 28), mSpecLens);
        specLens.rotation.x = Math.PI * 0.5;
        specLens.position.set(side * 0.155, 0, 0);
        addBox(glassesPivot, 0.02, 0.022, 0.3, side * 0.305, 0.01, -0.15, mSpecFrame, 0, side * 0.16, 0);
        glassesPivot.add(ringF, ringB, specLens);
      });
      addBox(glassesPivot, 0.07, 0.024, 0.022, 0, 0.01, 0, mSpecFrame);
      headGroupItem.node.add(glassesPivot);
    }
    return () => {};
  }

  if (nodeId === '08') {
    const qCore = new Group();
    qCore.position.set(0, 0.05, 0.52);
    const sphere = addBox(qCore, 0.14, 0.14, 0.14, 0, 0, 0, mCyanGlow, 0.7, 0.7, 0);
    const ring1 = new Mesh(makeRingGeo(0.24, 0.27, 28), mHoloGlass);
    const ring2 = new Mesh(makeRingGeo(0.3, 0.33, 28), mViolet);
    const ring3 = new Mesh(makeRingGeo(0.36, 0.39, 28), mCobalt);
    qCore.add(ring1, ring2, ring3);
    propGroup.add(qCore);
    return (t) => {
      sphere.rotation.x = t * 1.4; sphere.rotation.y = t * 1.8;
      ring1.rotation.set(t * 1.3, t * 0.8, 0);
      ring2.rotation.set(-t * 0.9, t * 1.5, 0.6);
      ring3.rotation.set(0.5, -t * 1.1, t * 0.7);
      qCore.position.y = 0.05 + Math.sin(t * 2.4) * 0.045;
    };
  }

  return () => {};
}

async function mountPillarMascot(container, opts = {}) {
  if (!container) return;
  const isWarpArrival = Boolean(opts.isWarpArrival);
  const nodeId = opts.nodeId || '01';
  const preloadedBufPromise = opts.preloadedBufPromise || null;
  const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const canvas = document.createElement('canvas');
  canvas.className = 'at-pillar-mascot-canvas';
  container.appendChild(canvas);

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = 4;
  renderer.toneMappingExposure = 1.25;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const syncSize = () => {
    const rect = container.getBoundingClientRect();
    const w = Math.max(260, rect.width || 380);
    const h = Math.max(320, rect.height || 440);
    renderer.setSize(w, h, false);
    return { w, h };
  };
  const { w, h } = syncSize();

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, w / h, 0.05, 50);
  camera.position.set(0, 0.06, 4.45);

  scene.add(new HemisphereLight(0xe0f2fe, 0x334155, 1.25));
  const dir = new DirectionalLight(0xffffff, 1.55);
  dir.position.set(3, 5, 4);
  scene.add(dir);
  const rim = new DirectionalLight(0x7c3aed, 0.85);
  rim.position.set(-4, 2, -2);
  scene.add(rim);

  setTimeout(() => {
    try {
      const pmrem = new PMREMGenerator(renderer);
      const envRT = pmrem.fromScene(new RoomEnvironment(), 0.08);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.82;
    } catch {}
  }, 350);

  window.addEventListener('resize', () => {
    const s = syncSize();
    camera.aspect = s.w / s.h;
    camera.updateProjectionMatrix();
  }, { passive: true });

  let curHeadYaw = 0, curHeadPitch = 0, curHeadRoll = 0;

  const glbUrl = new URL('../../NAIGC_MASCOT_FINAL.glb', import.meta.url).href;
  let buf = preloadedBufPromise ? await preloadedBufPromise : null;
  if (!buf) {
    const res = await fetch(glbUrl);
    if (!res.ok) return;
    buf = await res.arrayBuffer();
  }
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.parseAsync(buf, '');

  const root = new Group();
  const body = gltf.scene;
  const rigJoints = {};
  let leftBoot = null, rightBoot = null, leftShoulder = null, rightShoulder = null, leftElbow = null, rightElbow = null;
  let leftHip = null, rightHip = null, leftKnee = null, rightKnee = null;
  let leftPalm = null, rightPalm = null;
  let upperNeck = null, helmetGroup = null, headGroupItem = null;
  let drawVisor = null;
  const toRemove = [];

  body.traverse((e) => {
    const sn = (e.name || '').replace(/^.*ONLY_RIG[:_]?/i, '');
    if (e.isMesh) {
      if (/^pCube1[78]/i.test(sn)) { toRemove.push(e); return; }
      if (sn === 'Suit_Chest_Logo') buildChestBadge(e);
      else if (e.material && ((e.material.name || '') === 'Material.004' || /HELMET_UVMAP/i.test(e.material.map?.name || '')) && !drawVisor) {
        drawVisor = createVisorDrawer(e);
      }
    }
    if (sn === 'Left_Boot' && !leftBoot) leftBoot = e;
    else if (sn === 'Right_Boot' && !rightBoot) rightBoot = e;
    if (!e.isMesh && sn === 'Helmet' && !helmetGroup) helmetGroup = e;
    if (sn && /Joint/i.test(sn)) {
      const hasChildElbow = e.children?.some((c) => /Elbow_Joint/i.test(c.name));
      if (sn === 'Upper_Neck_Joint') upperNeck = { node: e, q: e.quaternion.clone() };
      else if (/^Left_Elbow_Joint/i.test(sn)) { if (hasChildElbow) leftShoulder = { node: e, q: e.quaternion.clone() }; else leftElbow = { node: e, q: e.quaternion.clone() }; }
      else if (/^Right_Elbow_Joint/i.test(sn)) { if (hasChildElbow) rightShoulder = { node: e, q: e.quaternion.clone() }; else rightElbow = { node: e, q: e.quaternion.clone() }; }
      else if (sn === 'Left_Hip_Joint' && !leftHip) leftHip = { node: e, q: e.quaternion.clone() };
      else if (sn === 'Right_Hip_Joint' && !rightHip) rightHip = { node: e, q: e.quaternion.clone() };
      else if (sn === 'Left_Knee_Joint' && !leftKnee) leftKnee = { node: e, q: e.quaternion.clone() };
      else if (sn === 'Right_Knee_Joint' && !rightKnee) rightKnee = { node: e, q: e.quaternion.clone() };
      else if (sn === 'Left_Palm_Joint' && !leftPalm) leftPalm = e;
      else if (sn === 'Right_Palm_Joint' && !rightPalm) rightPalm = e;
      else if (!rigJoints[sn]) {
        rigJoints[sn] = { node: e, q: e.quaternion.clone(), rx: e.rotation.x, ry: e.rotation.y, rz: e.rotation.z };
      }
    }
  });
  toRemove.forEach((n) => n.parent && n.parent.remove(n));

  if (upperNeck) {
    body.updateMatrixWorld(true);
    const hg = new Group();
    hg.name = 'NAIGC_Head_Helmet_Group';
    const p = upperNeck.node.parent || body;
    p.add(hg);
    hg.position.copy(upperNeck.node.position);
    hg.quaternion.copy(upperNeck.node.quaternion);
    hg.scale.copy(upperNeck.node.scale);
    hg.attach(upperNeck.node);
    if (helmetGroup) hg.attach(helmetGroup);
    headGroupItem = { node: hg, q: hg.quaternion.clone() };
  }

  body.updateMatrixWorld(true);
  let fmBox = null;
  body.traverse((c) => { if (c.isMesh && !fmBox) fmBox = c; });
  let normScale = 1;
  if (fmBox && fmBox.geometry) {
    fmBox.geometry.computeBoundingBox();
    const b = new (fmBox.geometry.boundingBox.constructor)().setFromObject(body);
    const sz = new Vector3(), ctr = new Vector3();
    b.getSize(sz); b.getCenter(ctr);
    normScale = 1.72 / Math.max(0.001, sz.y);
    body.scale.setScalar(normScale);
    body.position.set(-ctr.x * normScale, -ctr.y * normScale, -ctr.z * normScale);
  }

  const bf = createBootFire();
  const isSeated = nodeId === '01' || nodeId === '04' || nodeId === '05';
  const fireL = !isSeated && leftBoot ? bf.makePlume(leftBoot) : null;
  const fireR = !isSeated && rightBoot ? bf.makePlume(rightBoot) : null;
  if (leftBoot && fireL) leftBoot.add(fireL);
  if (rightBoot && fireR) rightBoot.add(fireR);

  root.add(body);
  scene.add(root);

  const updateProps = buildPillarSceneProps(nodeId, { root, rightPalm, leftPalm, headGroupItem, helmetGroup, normScale });

  const axZ = new Vector3(0, 0, 1);
  const axX = new Vector3(1, 0, 0);
  const axY = new Vector3(0, 1, 0);

  // Precompute exact inward curl axis per finger joint: fingerDir x palmNormal (+Z)
  root.updateMatrixWorld(true);
  const Qtmp = root.quaternion.constructor;
  const palmNormal = new Vector3(0, 0, 1);
  ['Index', 'Middle', 'Ring', 'Pinky', 'Thumb'].forEach((f) => {
    [1, 2, 3].forEach((n) => {
      const j = rigJoints[`Right_${f}_Joint_${n}`];
      const child = rigJoints[`Right_${f}_Joint_${n + 1}`];
      if (j && j.node.parent) {
        const p1 = new Vector3(); j.node.getWorldPosition(p1);
        const p2 = new Vector3();
        if (child) child.node.getWorldPosition(p2);
        else p2.copy(p1).add(new Vector3(-1, 0, 0));
        const fDir = p2.sub(p1).normalize();
        const worldCurl = new Vector3().crossVectors(fDir, palmNormal).normalize();
        if (worldCurl.lengthSq() < 0.01) worldCurl.set(0, 1, 0);
        const pq = new Qtmp();
        j.node.parent.getWorldQuaternion(pq);
        j.curlAxis = worldCurl.applyQuaternion(pq.invert()).normalize();
      }
    });
  });
  const start = performance.now();
  let lastMs = start;

  const animate = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastMs) * 0.001));
    lastMs = now;
    const t = (now - start) * 0.001;
    const s = 1 - Math.exp(-dt * 12.0);

    const cyclePos = (t - 1.2 + 12.0) % 12.0;
    const waveDur = 3.2;
    let waveEnv = 0, waveOsc = 0;
    if (t >= 1.2 && cyclePos <= waveDur) {
      const ease = (u) => u * u * (3 - 2 * u);
      if (cyclePos < 0.55) waveEnv = ease(cyclePos / 0.55);
      else if (cyclePos > waveDur - 0.65) waveEnv = ease((waveDur - cyclePos) / 0.65);
      else waveEnv = 1;
      waveOsc = Math.sin(Math.max(0, cyclePos - 0.35) * 11.5) * 0.3 * waveEnv;
    }

    const useDropEntry = !reducedMotion;
    let dropY = 0;
    let dropPitch = 0;
    let arrivalBoost = 1;
    let presentEnv = 0;
    if (useDropEntry) {
      if (t < 0.72) {
        const dEnv = Math.exp(-t * 8.5);
        dropY = 2.05 * dEnv * Math.cos(t * 10.5);
        dropPitch = 0.22 * dEnv;
        arrivalBoost = 1 + 0.75 * dEnv;
      }
      if (isWarpArrival && t >= 0.18 && t <= 0.95) {
        const pt = (t - 0.18) / 0.77;
        presentEnv = Math.sin(pt * Math.PI);
      }
    }

    root.position.x = 0;
    root.rotation.x = dropPitch;
    if (nodeId === '01') {
      root.position.y = -0.04 + dropY;
      root.rotation.y = -0.34 + Math.sin(t * 0.5) * 0.03;
    } else if (nodeId === '04' || nodeId === '05') {
      root.position.y = -0.02 + dropY;
      root.rotation.y = -0.2 + Math.sin(t * 0.5) * 0.03;
    } else {
      root.position.y = (nodeId === '08' ? 0.08 : 0) + Math.sin(t * 2.1) * 0.07 + dropY;
      root.rotation.y = -0.22 - presentEnv * 0.28 + Math.sin(t * 0.65) * 0.04 + curHeadYaw * 0.14;
    }

    if (rigJoints.Chest_Joint) {
      const leanChest = nodeId === '01' ? 0.16 : nodeId === '07' ? 0.08 : 0;
      rigJoints.Chest_Joint.node.rotation.x = rigJoints.Chest_Joint.rx + leanChest + Math.sin(t * 2.1) * 0.02;
    }
    if (rigJoints.Stomach_Joint) rigJoints.Stomach_Joint.node.rotation.x = rigJoints.Stomach_Joint.rx + Math.sin(t * 2.1 - 0.4) * 0.015;

    if (nodeId === '01') {
      if (leftHip) rotateWorld(leftHip, axX, -1.36);
      if (rightHip) rotateWorld(rightHip, axX, -1.36);
      if (leftKnee) rotateWorld(leftKnee, axX, 1.42);
      if (rightKnee) rotateWorld(rightKnee, axX, 1.42);
    }

    if (nodeId === '01') {
      const scribbleX = Math.sin(t * 7.2) * 0.09;
      const scribbleZ = Math.cos(t * 3.6) * 0.08;
      if (rightShoulder) rotateWorld2(rightShoulder, axX, -0.78 + scribbleX * 0.4, axZ, 0.35 + scribbleZ * 0.5);
      if (rightElbow) rotateWorld2(rightElbow, axX, -0.72 + scribbleX, axZ, -0.32 + scribbleZ);
      if (leftShoulder) rotateWorld2(leftShoulder, axX, -0.68, axZ, -0.34);
      if (leftElbow) rotateWorld2(leftElbow, axX, -0.64, axZ, 0.42);
    } else if (nodeId === '02') {
      const snap = Math.max(0, Math.sin(t * 2.2));
      if (leftShoulder) rotateWorld2(leftShoulder, axX, -0.55 - snap * 0.2, axZ, -0.52);
      if (leftElbow) rotateWorld2(leftElbow, axX, -0.85, axZ, 0.55);
      if (rightShoulder) rotateWorld(rightShoulder, axZ, 0.72 - Math.sin(t * 1.5) * 0.04);
      if (rightElbow) rotateWorld(rightElbow, axZ, -0.72);
    } else if (nodeId === '03') {
      if (leftShoulder) rotateWorld2(leftShoulder, axX, -0.55, axZ, -0.25 + Math.sin(t * 1.8) * 0.08);
      if (leftElbow) rotateWorld2(leftElbow, axX, -0.9, axZ, 0.48);
      if (rightShoulder) rotateWorld(rightShoulder, axZ, 0.82);
      if (rightElbow) rotateWorld(rightElbow, axZ, -0.82);
    } else if (nodeId === '04') {
      const offer = Math.sin(t * 2.2) * 0.08;
      if (rightShoulder) rotateWorld2(rightShoulder, axX, -0.82 + offer, axZ, 0.42);
      if (rightElbow) rotateWorld2(rightElbow, axX, -0.78 + offer, axZ, -0.34);
      if (leftShoulder) rotateWorld2(leftShoulder, axX, -0.58, axZ, -0.46);
      if (leftElbow) rotateWorld2(leftElbow, axX, -0.68, axZ, 0.48);
    } else if (nodeId === '05') {
      // Slow, gentle waving gavel tap onto the sound block
      const swing = 0.32 + Math.sin(t * 2.0) * 0.42;
      if (rightShoulder) rotateWorld2(rightShoulder, axX, -0.45 - swing * 0.3, axZ, 0.46);
      if (rightElbow) rotateWorld2(rightElbow, axX, -0.42 - swing * 0.53, axZ, -0.36 + Math.sin(t * 2.0) * 0.06);
      if (rigJoints.Right_Wrist_Joint) rotateWorld2(rigJoints.Right_Wrist_Joint, axX, 0.55 - swing * 0.7, axY, 0.35);
      if (leftShoulder) rotateWorld2(leftShoulder, axX, -0.58, axZ, -0.46);
      if (leftElbow) rotateWorld2(leftElbow, axX, -0.68, axZ, 0.48);
    } else if (nodeId === '06') {
      if (rightShoulder) rotateWorld2(rightShoulder, axX, -0.95, axZ, 0.35 + Math.sin(t * 2.4) * 0.06);
      if (rightElbow) rotateWorld2(rightElbow, axX, -0.55, axZ, -0.25);
      if (leftShoulder) rotateWorld(leftShoulder, axZ, -0.78 + Math.sin(t * 1.5) * 0.025);
      if (leftElbow) rotateWorld(leftElbow, axZ, 0.68);
    } else if (nodeId === '07') {
      if (rightShoulder) rotateWorld2(rightShoulder, axX, -0.85, axZ, 0.42);
      if (rightElbow) rotateWorld2(rightElbow, axX, -0.95 + Math.sin(t * 1.8) * 0.08, axZ, -0.38);
      if (leftShoulder) rotateWorld(leftShoulder, axZ, -0.76);
      if (leftElbow) rotateWorld(leftElbow, axZ, 0.7);
    } else if (nodeId === '08') {
      const hover = Math.sin(t * 2.4) * 0.06;
      if (leftShoulder) rotateWorld2(leftShoulder, axX, -0.82 + hover, axZ, -0.42);
      if (leftElbow) rotateWorld2(leftElbow, axX, -0.65, axZ, 0.38);
      if (rightShoulder) rotateWorld2(rightShoulder, axX, -0.82 - hover, axZ, 0.42);
      if (rightElbow) rotateWorld2(rightElbow, axX, -0.65, axZ, -0.38);
    }

    if (nodeId === '05' || nodeId === '07') {
      // Curl all right-hand fingers INWARD around the prop handle
      ['Index', 'Middle', 'Ring', 'Pinky'].forEach((f) => {
        [1, 2, 3].forEach((n) => {
          const j = rigJoints[`Right_${f}_Joint_${n}`];
          if (j && j.curlAxis) {
            j.node.quaternion.copy(j.q).premultiply(new Qtmp().setFromAxisAngle(j.curlAxis, n === 1 ? 1.1 : 1.25));
          }
        });
      });
      [1, 2, 3].forEach((n) => {
        const tj = rigJoints[`Right_Thumb_Joint_${n}`];
        if (tj && tj.curlAxis) {
          tj.node.quaternion.copy(tj.q).premultiply(new Qtmp().setFromAxisAngle(tj.curlAxis, 0.85));
        }
      });
    }

    // Natural per-pillar head & eye focus (independent of cursor)
    let goalYaw = 0, goalPitch = 0, goalRoll = 0;
    if (nodeId === '01') {
      const lookUp = Math.sin(t * 0.75) > 0.65;
      goalPitch = lookUp ? 0.02 : 0.25 + Math.sin(t * 3.6) * 0.015;
      goalYaw = lookUp ? 0.08 : -0.05 + Math.cos(t * 3.6) * 0.035;
      goalRoll = lookUp ? 0.04 : -0.03;
    } else if (nodeId === '02') {
      const glance = Math.max(0, Math.sin(t * 1.1));
      goalYaw = 0.2 * glance;
      goalPitch = -0.04 * glance;
      goalRoll = 0.05 * glance;
    } else if (nodeId === '03') {
      const glance = Math.sin(t * 0.9) * 0.5 + 0.5;
      goalYaw = 0.24 * glance - 0.06;
      goalPitch = -0.03 + Math.sin(t * 1.8) * 0.025;
      goalRoll = 0.04 * glance;
    } else if (nodeId === '04') {
      const lookFruits = Math.sin(t * 0.85) > 0.4;
      goalYaw = lookFruits ? -0.14 : 0.04;
      goalPitch = lookFruits ? 0.16 : -0.02 + Math.sin(t * 1.6) * 0.02;
      goalRoll = lookFruits ? -0.04 : 0.04;
    } else if (nodeId === '05') {
      goalYaw = Math.sin(t * 0.55) * 0.12;
      goalPitch = Math.sin(t * 1.0) * 0.025;
    } else if (nodeId === '06') {
      goalYaw = -0.22 + Math.sin(t * 0.8) * 0.06;
      goalPitch = -0.14 + Math.sin(t * 1.6) * 0.03;
      goalRoll = -0.05;
    } else if (nodeId === '07') {
      const inspect = Math.sin(t * 0.95) * 0.5 + 0.5;
      goalYaw = -0.16 * inspect + 0.18 * (1 - inspect);
      goalPitch = -0.06 + Math.sin(t * 1.8) * 0.03;
      goalRoll = 0.1 * inspect;
    } else if (nodeId === '08') {
      goalYaw = Math.sin(t * 0.7) * 0.08;
      goalPitch = 0.12 + Math.sin(t * 1.4) * 0.04;
    }

    curHeadYaw += (goalYaw - curHeadYaw) * s;
    curHeadPitch += (goalPitch - curHeadPitch) * s;
    curHeadRoll += (goalRoll + waveEnv * 0.05 - curHeadRoll) * s;
    if (headGroupItem) {
      const n = headGroupItem.node, Q = n.quaternion.constructor;
      n.quaternion.copy(headGroupItem.q);
      if (n.parent) {
        n.parent.updateMatrixWorld(true);
        const pq = new Q(); n.parent.getWorldQuaternion(pq); pq.invert();
        const ly = axY.clone().applyQuaternion(pq).normalize();
        const lx = axX.clone().applyQuaternion(pq).normalize();
        const lz = axZ.clone().applyQuaternion(pq).normalize();
        n.quaternion.premultiply(new Q().setFromAxisAngle(ly, curHeadYaw + Math.sin(t * 0.85) * 0.012));
        n.quaternion.premultiply(new Q().setFromAxisAngle(lx, curHeadPitch + Math.sin(t * 1.4) * 0.008));
        n.quaternion.premultiply(new Q().setFromAxisAngle(lz, curHeadRoll));
      }
    }

    updateProps(t);
    if (drawVisor) drawVisor(now, curHeadYaw * 1.4, curHeadPitch * 2.2);
    bf.draw(t);
    const fl = (0.92 + Math.sin(t * 19) * 0.12) * arrivalBoost, fr = (0.92 + Math.sin(t * 19 + 1.7) * 0.12) * arrivalBoost;
    if (fireL) fireL.scale.set(1 + Math.cos(t * 17) * 0.07, fl, 1 + Math.cos(t * 17) * 0.07);
    if (fireR) fireR.scale.set(1 + Math.sin(t * 17) * 0.07, fr, 1 + Math.sin(t * 17) * 0.07);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };
  animate(performance.now());
  canvas.classList.add('is-ready');
}

function createPillarController(config, { rootEl = document, onBack = null, contactHrefPrefix = '../contact.html' } = {}) {
  const { nodeId, title, lead, tabs = [], contactTrack } = config;
  const stageCard = rootEl.querySelector('#at-stage-card');
  let bg = null;
  try { bg = initPillarBackground(nodeId, rootEl); } catch (e) { }
  let activeIdx = 0;

  const pCfg = PILLARS.find((p) => p.id === nodeId) || PILLARS[0];
  const pillarIcon = pCfg.icon || '';
  if (stageCard && pCfg.accent && pCfg.accent2) {
    stageCard.style.setProperty('--p-accent', pCfg.accent.map((c) => Math.round(c * 255)).join(','));
    stageCard.style.setProperty('--p-accent2', pCfg.accent2.map((c) => Math.round(c * 255)).join(','));
  }

  const pickItemIcon = (itemTitle = '', itemDesc = '') => {
    const txt = `${itemTitle} ${itemDesc}`.toLowerCase();
    if (/student|graduate|literacy|school|learn|academy/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>';
    }
    if (/certif|accred|credential|award|badge/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>';
    }
    if (/govt|government|public|policy|justice|court|compliance|regul/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M3 10h18M5 10v11M9 10v11M15 10v11M19 10v11M12 3 2 10h20z"/></svg>';
    }
    if (/sme|corporate|enterprise|business|industr|contract|commercial/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>';
    }
    if (/revenue|fee|fund|budget|mix|roi|cost|monet/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/><path d="M15 9h4v4"/></svg>';
    }
    if (/kpi|target|year|milestone|trained|scale|growth/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>';
    }
    if (/startup|opc|launch|rocket|venture|incubat/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>';
    }
    if (/research|r&d|lab|experiment|prototype|innovat|patent/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8M3 22h18M14 22a7 7 0 1 0-7-7h14"/><circle cx="9" cy="9" r="2"/></svg>';
    }
    if (/studio|media|creative|video|design|content|brand/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m10 9 5 3-5 3z"/></svg>';
    }
    if (/professional|talent|trainer|workforce|team|career|mentor/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
    }
    if (/ai|tech|future|quantum|robot|model|system|data|auto/.test(txt)) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  };

  const totalItems = tabs.reduce((sum, t) => sum + (t.items ? t.items.length : 0), 0);
  const highlightItem = tabs.flatMap((t) => t.items || []).find((it) => it.tag);
  const snapshotHtml = `
    <div class="at-snapshot-strip">
      <span class="at-snapshot-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
        <strong>${tabs.length}</strong> Core Tracks
      </span>
      <span class="at-snapshot-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
        <strong>${totalItems}</strong> Key Focus Areas
      </span>
      ${highlightItem ? `<span class="at-snapshot-pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
        <strong>${highlightItem.tag}</strong> ${highlightItem.title}
      </span>` : ''}
    </div>`;

  const renderItemVisual = (item) => {
    const tagStr = String(item.tag || '').trim();
    const pctMatch = tagStr.match(/^(\d+(?:\.\d+)?)%$/);
    const pctBar = pctMatch
      ? `<div class="at-mini-bar"><span class="at-mini-bar-fill" style="--fill:${Math.min(100, Math.max(8, Number(pctMatch[1])))}%"></span></div>`
      : '';
    const descStr = String(item.desc || '');
    if (descStr.includes('→')) {
      const steps = descStr.split('→').map((s) => s.trim()).filter(Boolean);
      if (steps.length >= 2) {
        return `<div class="at-mini-steps">${steps.map((s, si) => `<span class="at-mini-step">${s}</span>${si < steps.length - 1 ? '<span class="at-mini-arrow">&rarr;</span>' : ''}`).join('')}</div>${pctBar}`;
      }
    }
    return `${descStr ? `<span class="at-bento-sub">${descStr}</span>` : ''}${pctBar}`;
  };

  const pillarImgUrl = pCfg.img ? new URL(`../../pillars/web/${pCfg.img}`, import.meta.url).href : '';
  const contactHref = `${contactHrefPrefix}${contactTrack ? '?track=' + encodeURIComponent(contactTrack) : ''}`;

  const CUSTOM_DECK_META = {
    '01': {
      segTags: ['Early Career', 'Mid-Career', 'Enterprise', 'Public & TTT'],
      stepHeading: 'Key Activities &amp; Learning Pathway',
      stepSectors: { 4: ['Education', 'Media', 'Business', 'Manufacturing'] },
      svcHeading: 'Training &amp; Certification Services',
      svcImgs: ['ac_svc_1.jpg', 'ac_svc_2.jpg', 'ac_svc_3.jpg', 'ac_svc_4.jpg'],
      tierTags: ['Level 01 · Entry', 'Level 02 · Technical', 'Level 03 · Sector', 'Level 04 · Custom'],
      kpiHeading: 'Revenue Mix &amp; 5-Year Impact KPI',
      mixPct: '20%',
      mixTitle: 'Education Revenue Mix',
      mixDesc: 'Share of NAIGC multi-revenue portfolio',
      targetVal: '10,000+',
      targetTitle: 'Trained by Year 5',
      bars: [
        { h: '18%', lbl: 'Y1 · 1k+' },
        { h: '48%', lbl: 'Y3 · 5k+' },
        { h: '92%', lbl: 'Y5 · 10k+' }
      ]
    },
    '02': {
      segTags: ['Commercial', 'Learning', 'Public Sector', 'Live & Creators'],
      stepHeading: 'Key Activities &amp; Production Pipeline',
      svcHeading: 'Media &amp; Production Services',
      svcImgs: ['cs_svc_1.jpg', 'cs_svc_2.jpg', 'cs_svc_3.jpg', 'cs_svc_4.jpg'],
      tierTags: ['Production', 'Virtual Set', 'Broadcast', 'Upskilling'],
      kpiHeading: 'Creative Revenue &amp; Output KPI',
      mixPct: '15%',
      mixTitle: 'Creative Revenue Mix',
      mixDesc: 'Share of NAIGC multi-revenue portfolio',
      targetVal: '1,000+',
      targetTitle: 'Productions by Y5 (&ge;70% util.)',
      bars: [
        { h: '16%', lbl: 'Y1 · 100+' },
        { h: '50%', lbl: 'Y3 · 500+' },
        { h: '92%', lbl: 'Y5 · 1k+' }
      ]
    },
    '03': {
      segTags: ['Graduates', 'Professionals', 'Enterprise', 'Employers'],
      stepHeading: 'Key Activities &amp; Talent Pipeline',
      svcHeading: 'Workforce &amp; Placement Services',
      svcImgs: ['ac_svc_1.jpg', 'ac_svc_4.jpg', 'pillar_03.jpg', 'pillar_01.jpg'],
      tierTags: ['Upskilling', 'Assessment', 'Placement', 'Reskilling'],
      kpiHeading: 'Workforce Revenue &amp; Placement KPI',
      mixPct: '15%',
      mixTitle: 'Workforce Revenue Mix',
      mixDesc: 'Share of NAIGC multi-revenue portfolio',
      targetVal: '3,000+',
      targetTitle: 'Placed in Projects / Jobs by Y5',
      bars: [
        { h: '16%', lbl: 'Y1 · 300+' },
        { h: '52%', lbl: 'Y3 · 1.5k+' },
        { h: '92%', lbl: 'Y5 · 3k+' }
      ]
    },
    '04': {
      segTags: ['SMEs', 'Corporates', 'Associations', 'GLCs'],
      stepHeading: 'Key Activities &amp; Automation Flow',
      svcHeading: 'Business AI &amp; Analytics Services',
      svcImgs: ['ac_svc_2.jpg', 'cs_svc_1.jpg', 'pillar_04.jpg', 'pillar_03.jpg'],
      tierTags: ['Turnkey AI', 'Growth', 'BI & Data', 'Managed'],
      kpiHeading: 'Business Revenue &amp; Adoption KPI',
      mixPct: '15%',
      mixTitle: 'Business Revenue Mix',
      mixDesc: 'Share of NAIGC multi-revenue portfolio',
      targetVal: '500+',
      targetTitle: 'Businesses (&ge;30% productivity gain)',
      bars: [
        { h: '16%', lbl: 'Y1 · 50+' },
        { h: '52%', lbl: 'Y3 · 250+' },
        { h: '92%', lbl: 'Y5 · 500+' }
      ]
    },
    '05': {
      segTags: ['Agencies', 'GLCs', 'Enterprise', 'Smart City'],
      stepHeading: 'Key Activities &amp; Public Rollout',
      svcHeading: 'Govt &amp; Enterprise AI Services',
      svcImgs: ['pillar_05.jpg', 'ac_svc_3.jpg', 'pillar_04.jpg', 'ac_svc_4.jpg'],
      tierTags: ['Platforms', 'Smart Govt', 'Dashboards', 'Compliance'],
      kpiHeading: 'Enterprise Revenue &amp; Delivery KPI',
      mixPct: '10%',
      mixTitle: 'Enterprise Revenue Mix',
      mixDesc: 'Share of NAIGC multi-revenue portfolio',
      targetVal: '100+',
      targetTitle: 'AI Projects (&ge;95% completion)',
      bars: [
        { h: '16%', lbl: 'Y1 · 10+' },
        { h: '52%', lbl: 'Y3 · 50+' },
        { h: '92%', lbl: 'Y5 · 100+' }
      ]
    },
    '06': {
      segTags: ['Founders', 'OPC Setup', 'Startups', 'Innovators'],
      stepHeading: 'Key Activities &amp; Venture Launchpad',
      svcHeading: 'OPC &amp; Startup Ecosystem Services',
      svcImgs: ['pillar_06.jpg', 'pillar_03.jpg', 'pillar_04.jpg', 'ac_svc_2.jpg'],
      tierTags: ['OPC Setup', 'Incubation', 'Financing', 'Shared AI'],
      kpiHeading: 'Entrepreneurship Revenue &amp; Venture KPI',
      mixPct: '10%',
      mixTitle: 'Entrepreneurship Mix',
      mixDesc: 'Share of NAIGC multi-revenue portfolio',
      targetVal: '200+',
      targetTitle: 'Startups / OPCs (80+ commercialised)',
      bars: [
        { h: '16%', lbl: 'Y1 · 20+' },
        { h: '52%', lbl: 'Y3 · 100+' },
        { h: '92%', lbl: 'Y5 · 200+' }
      ]
    },
    '07': {
      segTags: ['Academia', 'Agencies', 'Corporate R&D', 'Labs'],
      stepHeading: 'Key Activities &amp; R&amp;D Pipeline',
      svcHeading: 'Research, POC &amp; IP Services',
      svcImgs: ['pillar_07.jpg', 'ac_svc_2.jpg', 'ac_svc_4.jpg', 'pillar_08.jpg'],
      tierTags: ['Co-R&D', 'Prototyping', 'IP & Patent', 'AI Lab'],
      kpiHeading: 'Research Revenue &amp; Innovation KPI',
      mixPct: '10%',
      mixTitle: 'Research Revenue Mix',
      mixDesc: 'Share of NAIGC multi-revenue portfolio',
      targetVal: '80+',
      targetTitle: 'R&amp;D Projects (25+ IPs commercialised)',
      bars: [
        { h: '18%', lbl: 'Y1 · 10+' },
        { h: '52%', lbl: 'Y3 · 40+' },
        { h: '92%', lbl: 'Y5 · 80+' }
      ]
    },
    '08': {
      segTags: ['Early Adopters', 'Deep Tech', 'Investors', 'Domains'],
      stepHeading: 'Key Activities &amp; Frontier Domains',
      svcHeading: 'Frontier &amp; Emerging Tech Services',
      svcImgs: ['pillar_08.jpg', 'cs_svc_2.jpg', 'ac_svc_3.jpg', 'pillar_05.jpg'],
      tierTags: ['Consulting', 'XR & Robotics', 'Digital Twin', 'Green AI'],
      kpiHeading: 'Frontier Tech Mix &amp; Economic Impact',
      mixPct: '5%',
      mixTitle: 'Technology Revenue Mix',
      mixDesc: 'Share of NAIGC multi-revenue portfolio',
      targetVal: 'RM100M+',
      targetTitle: 'Ecosystem Target (RM300M+ value by Y5)',
      bars: [
        { h: '32%', lbl: '3k+ Jobs' },
        { h: '58%', lbl: 'RM100M+' },
        { h: '92%', lbl: 'RM300M+' }
      ]
    }
  };

  const buildCustomDeckHtml = (tab, idx, meta) => {
    const isLast = idx === tabs.length - 1;
    const ctaHtml = isLast ? `
      <div class="at-pillar-cta-row">
        <a class="at-map-link-btn" href="${contactHref}">Partner on ${title} &rarr;</a>
      </div>` : '';

    if (idx === 0) {
      return `
        <span class="at-deck-peek-badge">${tab.label}</span>
        <div class="at-card-hero-row">
          <div class="at-card-hero-copy">
            <div class="at-card-hero-head">
              <div class="at-card-hero-brand">
                <div class="at-card-symbol" id="at-card-symbol" aria-hidden="true">${pillarIcon}</div>
                <h1 class="at-card-title">${title}</h1>
              </div>
            </div>
            <p class="at-card-lead">${lead}</p>
          </div>
          ${pillarImgUrl ? `<div class="at-card-hero-media"><img src="${pillarImgUrl}" alt="${title}" loading="eager" decoding="async" /></div>` : ''}
        </div>
        ${tab.banner ? `<div class="at-quote-banner" style="margin-bottom:16px;padding:11px 16px;font-size:14px;">${tab.banner}</div>` : ''}
        <div class="at-bento-grid">
          ${tab.items.map((item, j) => `
            <div class="at-bento-chip" style="--i:${j}">
              <span class="at-bento-idx" aria-hidden="true">${pickItemIcon(item.title, item.desc)}</span>
              <div>
                <span class="at-ac-tag-pill">${meta.segTags[j] || 'Target'}</span>
                <span class="at-bento-label" style="display:block">${item.title}</span>
                ${item.desc ? `<span class="at-bento-sub">${item.desc}</span>` : ''}
              </div>
            </div>`).join('')}
        </div>${ctaHtml}`;
    }

    if (idx === 1) {
      return `
        <span class="at-deck-peek-badge">${tab.label}</span>
        <div class="at-ac-subhead">
          <div class="at-card-symbol" aria-hidden="true">${pillarIcon}</div>
          <div>
            <span class="at-ac-kicker">${title} &bull; Card 02</span>
            <h2 class="at-ac-heading">${meta.stepHeading}</h2>
          </div>
        </div>
        <div class="at-ac-pathway" style="--step-count:${tab.items.length}${pillarImgUrl ? `;--pathway-img:url('${pillarImgUrl}')` : ''}">
          ${tab.items.map((item, j) => {
            const sectors = meta.stepSectors && meta.stepSectors[j];
            return `
            <div class="at-ac-step" style="--step-idx:${j}">
              <span class="at-ac-step-num">0${j + 1}</span>
              <div class="at-ac-step-body">
                <span class="at-bento-label">${item.title}</span>
                ${sectors
                  ? `<div class="at-ac-sectors">${sectors.map((s) => `<span class="at-ac-sector">${s}</span>`).join('')}</div>`
                  : (item.desc ? `<span class="at-bento-sub">${item.desc}</span>` : '')}
              </div>
            </div>`;
          }).join('')}
        </div>${ctaHtml}`;
    }

    if (idx === 2) {
      return `
        <span class="at-deck-peek-badge">${tab.label}</span>
        <div class="at-ac-subhead">
          <div class="at-card-symbol" aria-hidden="true">${pillarIcon}</div>
          <div>
            <span class="at-ac-kicker">${title} &bull; Card 03</span>
            <h2 class="at-ac-heading">${meta.svcHeading}</h2>
          </div>
        </div>
        <div class="at-ac-service-grid">
          ${tab.items.map((item, j) => {
            const imgSrc = new URL(`../../pillars/web/${meta.svcImgs[j] || meta.svcImgs[0]}`, import.meta.url).href;
            return `
            <div class="at-ac-service-card">
              <div class="at-ac-service-media">
                <img src="${imgSrc}" alt="${item.title}" loading="eager" decoding="async" />
                <span class="at-ac-service-lvl">${meta.tierTags[j] || 'Track'}</span>
              </div>
              <div class="at-ac-service-body">
                <div class="at-ac-service-title-row">
                  <span class="at-bento-label">${item.title}</span>
                  <span class="at-ac-service-icon" aria-hidden="true">${pickItemIcon(item.title, item.desc)}</span>
                </div>
                ${item.desc ? `<span class="at-bento-sub">${item.desc}</span>` : ''}
              </div>
            </div>`;
          }).join('')}
        </div>${ctaHtml}`;
    }

    return `
      <span class="at-deck-peek-badge">${tab.label}</span>
      <div class="at-ac-subhead">
        <div class="at-card-symbol" aria-hidden="true">${pillarIcon}</div>
        <div>
          <span class="at-ac-kicker">${title} &bull; Card 04</span>
          <h2 class="at-ac-heading">${meta.kpiHeading}</h2>
        </div>
      </div>
      <div class="at-ac-kpi-hero">
        <div class="at-ac-kpi-tile">
          <span class="at-ac-tag-pill">Portfolio Share</span>
          <div class="at-ac-kpi-big">${meta.mixPct}</div>
          <span class="at-bento-label" style="display:block">${meta.mixTitle}</span>
          <span class="at-bento-sub">${meta.mixDesc}</span>
          <div class="at-mini-bar"><span class="at-mini-bar-fill" style="--fill:${meta.mixPct}"></span></div>
        </div>
        <div class="at-ac-kpi-tile">
          <span class="at-ac-tag-pill">5-Year Target</span>
          <div class="at-ac-kpi-big">${meta.targetVal}</div>
          <span class="at-bento-label" style="display:block">${meta.targetTitle}</span>
          <div class="at-ac-growth-bars">
            ${meta.bars.map((b) => `<div class="at-ac-gbar-col"><div class="at-ac-gbar" style="height:${b.h}"></div><span class="at-ac-gbar-lbl">${b.lbl}</span></div>`).join('')}
          </div>
        </div>
      </div>
      <div class="at-bento-grid">
        ${tab.items.slice(0, 2).map((item, j) => `
          <div class="at-bento-chip" style="--i:${j}">
            <span class="at-bento-idx" aria-hidden="true">${pickItemIcon(item.title, item.desc)}</span>
            <div>
              <span class="at-bento-label">${item.title}</span>
              ${item.desc ? `<span class="at-bento-sub">${item.desc}</span>` : ''}
            </div>
          </div>`).join('')}
      </div>${ctaHtml}`;
  };

  const customMeta = CUSTOM_DECK_META[nodeId];
  const modules = tabs.map((tab, idx) => ({
    html: customMeta ? buildCustomDeckHtml(tab, idx, customMeta) : `
      <span class="at-deck-peek-badge">${tab.label}</span>
      <div class="at-card-hero-row">
        <div class="at-card-hero-copy">
          <div class="at-card-hero-head">
            <div class="at-card-hero-brand">
              <div class="at-card-symbol"${idx === 0 ? ' id="at-card-symbol"' : ''} aria-hidden="true">${pillarIcon}</div>
              <h1 class="at-card-title">${title}</h1>
            </div>
          </div>
          <p class="at-card-lead">${lead}</p>
        </div>
        ${pillarImgUrl ? `<div class="at-card-hero-media">
          <img src="${pillarImgUrl}" alt="${title}" loading="eager" decoding="async" />
        </div>` : ''}
      </div>
      ${tab.banner ? `<div class="at-quote-banner" style="margin-bottom:16px;padding:11px 16px;font-size:14px;">${tab.banner}</div>` : ''}
      <div class="at-bento-grid">
        ${tab.items.map((item, j) => `
          <div class="at-bento-chip" style="--i:${j}">
            <span class="at-bento-idx${item.tag ? ' is-metric' : ''}" aria-hidden="true">${item.tag || pickItemIcon(item.title, item.desc)}</span>
            <div>
              <span class="at-bento-label">${item.title}</span>
              ${renderItemVisual(item)}
            </div>
          </div>`).join('')}
      </div>
      ${idx === tabs.length - 1 ? `<div class="at-pillar-cta-row">
        <a class="at-map-link-btn" href="${contactHref}">Partner on ${title} &rarr;</a>
      </div>` : ''}`
  }));

  let deckCards = [];
  let deckBusy = false;

  function applyDeckDepths() {
    const total = deckCards.length;
    deckCards.forEach((card, i) => {
      const depth = (i - activeIdx + total) % total;
      card.setAttribute('data-depth', String(depth));
      const sym = card.querySelector('.at-card-symbol');
      if (sym) {
        if (depth === 0) sym.id = 'at-card-symbol';
        else if (sym.id === 'at-card-symbol') sym.removeAttribute('id');
      }
    });
  }

  function buildDeck() {
    if (!modules.length || !stageCard) return;
    stageCard.classList.add('is-deck');
    stageCard.innerHTML = `
      <div class="at-deck-stage">
        ${modules.map((m, idx) => `<article class="at-deck-card" data-card-idx="${idx}" data-depth="${idx}">${m.html}</article>`).join('')}
      </div>
      <div class="at-deck-hint">Click card to go next &bull; &rarr;</div>`;
    deckCards = [...stageCard.querySelectorAll('.at-deck-card')];
    deckCards.forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('a, button')) return;
        const depth = card.getAttribute('data-depth');
        if (depth !== '0' && depth !== '1') return;
        e.stopPropagation();
        renderModule(activeIdx + 1);
      });
    });
    applyDeckDepths();
  }

  function renderModule(idx, immediate = false) {
    if (!modules.length || !stageCard) return;
    const nextIdx = (idx + modules.length) % modules.length;
    if (immediate || !deckCards.length) {
      activeIdx = nextIdx;
      buildDeck();
      return;
    }
    if (nextIdx === activeIdx || deckBusy) return;
    deckBusy = true;
    bg?.triggerPulse();
    const outgoing = deckCards[activeIdx];
    outgoing?.classList.add('is-flipping-out');
    setTimeout(() => {
      activeIdx = nextIdx;
      applyDeckDepths();
      outgoing?.classList.remove('is-flipping-out');
      setTimeout(() => { deckBusy = false; }, 260);
    }, 150);
  }

  const handleBack = () => {
    if (typeof onBack === 'function') {
      onBack();
      return;
    }
    if (window.history.length > 1) {
      window.history.back();
      setTimeout(() => { window.location.href = '../index.html'; }, 350);
    } else {
      window.location.href = '../index.html';
    }
  };

  const backBtn = rootEl.querySelector('#at-btn-back-home');
  backBtn?.addEventListener('click', handleBack);

  const onKeyDown = (e) => {
    if (e.key === 'Escape') handleBack();
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') renderModule(activeIdx + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') renderModule(activeIdx - 1);
  };
  window.addEventListener('keydown', onKeyDown);

  renderModule(0, true);

  return {
    destroy() {
      window.removeEventListener('keydown', onKeyDown);
      backBtn?.removeEventListener('click', handleBack);
      bg?.destroy();
    }
  };
}

export function initPillarPage(config) {
  const switcher = document.getElementById('at-pillar-switcher');
  if (switcher) switcher.remove();

  createPillarController(config, { rootEl: document, contactHrefPrefix: '../contact.html' });

  const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const hudLayer = document.querySelector('.at-hud-layer');
  const bgCanvas = document.getElementById('at-canvas');
  const slideTargets = [hudLayer, bgCanvas].filter(Boolean);

  // Whole-page slide-in arrival from adjacent pillar
  let incomingSlide = null;
  try {
    incomingSlide = sessionStorage.getItem('naigc_page_slide');
    if (incomingSlide) sessionStorage.removeItem('naigc_page_slide');
  } catch {}
  if ((incomingSlide === 'next' || incomingSlide === 'prev') && !reducedMotion && slideTargets.length) {
    const startX = incomingSlide === 'next' ? '100vw' : '-100vw';
    slideTargets.forEach((el) => {
      el.style.transition = 'none';
      el.style.transform = `translate3d(${startX}, 0, 0)`;
      el.style.opacity = '0';
    });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      slideTargets.forEach((el) => {
        el.style.transition = 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease';
        el.style.transform = 'translate3d(0, 0, 0)';
        el.style.opacity = '1';
      });
      setTimeout(() => {
        slideTargets.forEach((el) => {
          el.style.transition = '';
          el.style.transform = '';
          el.style.opacity = '';
        });
      }, 350);
    }));
  }

  // Whole-page slide navigation between all 8 pillar pages
  const curPillarIdx = Math.max(0, PILLARS.findIndex((p) => p.id === config.nodeId));
  const prevPillar = PILLARS[(curPillarIdx - 1 + PILLARS.length) % PILLARS.length];
  const nextPillar = PILLARS[(curPillarIdx + 1) % PILLARS.length];

  // Prefetch adjacent pillar pages for fast transitions
  [prevPillar.slug, nextPillar.slug].forEach((slug) => {
    try {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = slug;
      document.head.appendChild(link);
    } catch {}
  });

  let pageSliding = false;
  const slideToPillar = (dir) => {
    if (pageSliding) return;
    pageSliding = true;
    const target = dir === 'next' ? nextPillar : prevPillar;
    const targetIdx = PILLARS.indexOf(target);
    const destUrl = `${target.slug}?from=${targetIdx < 4 ? 'left' : 'right'}`;
    try { sessionStorage.setItem('naigc_page_slide', dir); } catch {}
    if (reducedMotion || !slideTargets.length) {
      window.location.href = destUrl;
      return;
    }
    const outX = dir === 'next' ? '-100vw' : '100vw';
    slideTargets.forEach((el) => {
      el.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 210ms ease';
      el.style.transform = `translate3d(${outX}, 0, 0)`;
      el.style.opacity = '0';
    });
    setTimeout(() => { window.location.href = destUrl; }, 230);
  };

  // Add Prev / Next whole-page slide bar to the top bar
  const topBar = document.querySelector('.at-top-bar');
  if (topBar && !topBar.querySelector('.at-page-slide-nav')) {
    const nav = document.createElement('div');
    nav.className = 'at-page-slide-nav';
    nav.innerHTML = `
      <button type="button" class="at-page-slide-btn" data-slide="prev" title="Previous: ${prevPillar.label}" aria-label="Previous pillar (${prevPillar.label})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <span class="at-page-slide-meta"><strong>${PILLARS[curPillarIdx].id}</strong> / 0${PILLARS.length}</span>
      <button type="button" class="at-page-slide-btn" data-slide="next" title="Next: ${nextPillar.label}" aria-label="Next pillar (${nextPillar.label})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </button>`;
    nav.querySelector('[data-slide="prev"]').addEventListener('click', () => slideToPillar('prev'));
    nav.querySelector('[data-slide="next"]').addEventListener('click', () => slideToPillar('next'));
    topBar.appendChild(nav);
  }

  // Whole-page horizontal swipe gesture (touch + pointer)
  let dragStartX = 0, dragStartY = 0, dragStartTime = 0, isDragging = false, dragLocked = false;
  const startDrag = (x, y, target) => {
    if (pageSliding) return;
    if (target && target.closest && target.closest('button, a, input, select, textarea')) return;
    dragStartX = x;
    dragStartY = y;
    dragStartTime = performance.now();
    isDragging = true;
    dragLocked = false;
  };
  const moveDrag = (x, y, ev) => {
    if (!isDragging || pageSliding) return;
    const dx = x - dragStartX;
    const dy = y - dragStartY;
    if (!dragLocked) {
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
      if (Math.abs(dy) >= Math.abs(dx) * 0.9) {
        isDragging = false;
        return;
      }
      dragLocked = true;
    }
    if (ev && ev.cancelable) ev.preventDefault();
    const vw = window.innerWidth || 1000;
    const op = Math.max(0.32, 1 - Math.abs(dx) / (vw * 1.15));
    slideTargets.forEach((el) => {
      el.style.transition = 'none';
      el.style.transform = `translate3d(${dx.toFixed(1)}px, 0, 0)`;
      el.style.opacity = op.toFixed(3);
    });
  };
  const endDrag = (x) => {
    if (!isDragging) return;
    isDragging = false;
    if (!dragLocked || pageSliding) return;
    dragLocked = false;
    const dx = x - dragStartX;
    const dt = Math.max(1, performance.now() - dragStartTime);
    const vel = Math.abs(dx) / dt;
    const vw = window.innerWidth || 1000;
    if (Math.abs(dx) > Math.min(85, vw * 0.22) || (vel > 0.48 && Math.abs(dx) > 32)) {
      slideToPillar(dx < 0 ? 'next' : 'prev');
    } else {
      slideTargets.forEach((el) => {
        el.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease';
        el.style.transform = 'translate3d(0, 0, 0)';
        el.style.opacity = '1';
      });
      setTimeout(() => {
        if (!pageSliding) {
          slideTargets.forEach((el) => {
            el.style.transition = '';
            el.style.transform = '';
            el.style.opacity = '';
          });
        }
      }, 260);
    }
  };

  document.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY, e.target);
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) moveDrag(e.touches[0].clientX, e.touches[0].clientY, e);
  }, { passive: false });
  document.addEventListener('touchend', (e) => {
    if (e.changedTouches.length) endDrag(e.changedTouches[0].clientX);
  }, { passive: true });
  document.addEventListener('touchcancel', () => endDrag(dragStartX), { passive: true });

  let isWarpArrival = Boolean(window.__naigcEarlyHandoff);
  let handoff = window.__naigcEarlyHandoff || null;
  if (!handoff) {
    try {
      const raw = sessionStorage.getItem('naigc_warp_handoff');
      if (raw) {
        sessionStorage.removeItem('naigc_warp_handoff');
        const parsed = JSON.parse(raw);
        if (parsed && (Date.now() - (parsed.ts || 0)) < 4500 && !reducedMotion) {
          handoff = parsed;
          isWarpArrival = true;
        }
      }
    } catch (e) { }
  }

  const glbUrlPre = new URL('../../NAIGC_MASCOT_FINAL.glb', import.meta.url).href;
  const preloadedBufPromise = fetch(glbUrlPre).then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null);
  let mascotPromise = null;
  const startMascotMount = () => {
    if (mascotPromise) return mascotPromise;
    mascotPromise = mountPillarMascot(document.getElementById('at-pillar-mascot-slot'), { isWarpArrival, nodeId: config.nodeId, preloadedBufPromise }).catch(() => {});
    return mascotPromise;
  };
  if (!isWarpArrival || !handoff || reducedMotion) {
    startMascotMount();
  }

  if (isWarpArrival && handoff && !reducedMotion) {
    document.body.classList.add('naigc-arrival-pending');
    const vw = window.innerWidth || 1440;
    const vh = window.innerHeight || 900;
    let wipe = document.getElementById('naigc-arrival-wipe');
    if (!wipe) {
      wipe = document.createElement('div');
      wipe.id = 'naigc-arrival-wipe';
      wipe.style.cssText = [
        'position:fixed', 'inset:0', 'z-index:9999', 'pointer-events:none', 'will-change:opacity',
        'background:radial-gradient(circle at 50% 50%, #1b3164 0%, #162252 55%, #0D153A 100%)',
        'opacity:1'
      ].join(';');
      const sym = document.createElement('div');
      sym.id = 'naigc-arrival-symbol';
      sym.style.cssText = [
        'position:fixed', 'left:50%', 'top:50%', 'width:500px', 'height:500px', 'margin:-250px 0 0 -250px',
        'border-radius:130px', 'will-change:transform,opacity',
        'background:linear-gradient(135deg,rgba(27,49,100,0.94),rgba(40,35,93,0.94))',
        'border:15px solid rgba(125,211,252,0.45)',
        'box-shadow:0 0 160px rgba(56,189,248,0.22)',
        'display:flex', 'align-items:center', 'justify-content:center',
        'color:#67E8F9', 'box-sizing:border-box',
        'transform:translate3d(0,0,0) scale(1)', 'opacity:1'
      ].join(';');
      sym.innerHTML = handoff.iconHtml || '';
      const svg = sym.querySelector('svg');
      if (svg) { svg.style.width = '240px'; svg.style.height = '240px'; svg.setAttribute('shape-rendering', 'geometricPrecision'); }
      wipe.appendChild(sym);
      document.body.appendChild(wipe);
    } else {
      wipe.style.willChange = 'opacity';
      const existingSym = wipe.querySelector('#naigc-arrival-symbol');
      if (existingSym) existingSym.style.willChange = 'transform,opacity';
    }

    requestAnimationFrame(() => requestAnimationFrame(() => {
      const sym = wipe.querySelector('#naigc-arrival-symbol');
      const targetSym = document.getElementById('at-card-symbol');
      const tr = targetSym ? targetSym.getBoundingClientRect() : null;
      const targetDx = tr ? (tr.left + tr.width * 0.5) - vw * 0.5 : 0;
      const targetDy = tr ? (tr.top + tr.height * 0.5) - vh * 0.5 : 0;
      const targetScale = 50 / 500;

      if (sym) {
        sym.style.zIndex = '10000';
        document.body.appendChild(sym);
      }

      document.body.classList.remove('naigc-arrival-pending');
      document.body.classList.add('naigc-arrival-reveal');

      const dur = 480;
      const tStart = performance.now();
      const lerp = (a, b, t) => a + (b - a) * t;
      const clamp01 = (v) => Math.max(0, Math.min(1, v));
      const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);
      const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const stepArrival = (now) => {
        const raw = Math.min(1, (now - tStart) / dur);
        const pScale = easeOutQuart(raw);
        const pPos = easeInOutCubic(clamp01(raw / 0.88));

        if (sym) {
          const curScale = Math.exp(lerp(0, Math.log(targetScale), pScale));
          const curX = lerp(0, targetDx, pPos);
          const curY = lerp(0, targetDy, pPos);
          sym.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(${curScale.toFixed(4)})`;
          if (raw > 0.75) {
            sym.style.opacity = Math.max(0, 1 - (raw - 0.75) / 0.23).toFixed(3);
          }
        }

        const wipeFade = clamp01((raw - 0.06) / 0.56);
        wipe.style.opacity = (1 - easeInOutCubic(wipeFade)).toFixed(3);

        if (raw < 1) {
          requestAnimationFrame(stepArrival);
        } else {
          wipe.remove();
          sym?.remove();
          document.body.classList.remove('naigc-arrival-reveal');
          startMascotMount();
        }
      };

      requestAnimationFrame(stepArrival);
    }));
  }

  window.addEventListener('pageshow', (e) => {
    pageSliding = false;
    slideTargets.forEach((el) => {
      el.style.transition = '';
      el.style.transform = '';
      el.style.opacity = '';
    });
    if (!e.persisted) return;
    document.getElementById('naigc-arrival-wipe')?.remove();
    document.getElementById('naigc-arrival-symbol')?.remove();
    document.getElementById('naigc-wipe-beam')?.remove();
    document.body.classList.remove('naigc-arrival-pending', 'naigc-arrival-reveal');
  });
}
