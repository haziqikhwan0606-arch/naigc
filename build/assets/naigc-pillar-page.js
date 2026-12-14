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
  { id: '01', slug: 'academy.html', label: 'AI Academy', accent: [0.145, 0.45, 0.96], accent2: [0.22, 0.74, 0.97] },
  { id: '02', slug: 'creative-studio.html', label: 'Creative Studio', accent: [0.55, 0.25, 0.94], accent2: [0.92, 0.34, 0.65] },
  { id: '03', slug: 'workforce-talent.html', label: 'Workforce', accent: [0.06, 0.65, 0.58], accent2: [0.145, 0.45, 0.96] },
  { id: '04', slug: 'business-solutions.html', label: 'Business', accent: [0.145, 0.42, 0.94], accent2: [0.96, 0.62, 0.14] },
  { id: '05', slug: 'enterprise-government.html', label: 'Enterprise', accent: [0.24, 0.32, 0.88], accent2: [0.12, 0.58, 0.88] },
  { id: '06', slug: 'entrepreneurship-opc.html', label: 'OPC & Startups', accent: [0.08, 0.68, 0.48], accent2: [0.22, 0.72, 0.92] },
  { id: '07', slug: 'research-innovation.html', label: 'R&D', accent: [0.486, 0.227, 0.929], accent2: [0.22, 0.54, 0.96] },
  { id: '08', slug: 'future-technology.html', label: 'Future Tech', accent: [0.05, 0.62, 0.92], accent2: [0.486, 0.227, 0.929] }
];

function initPillarBackground(nodeId) {
  const canvas = document.getElementById('at-canvas');
  const stageCard = document.getElementById('at-stage-card');
  if (!canvas) return { triggerPulse() {} };

  const pCfg = PILLARS.find((p) => p.id === nodeId) || PILLARS[0];
  const col1 = pCfg.accent;
  const col2 = pCfg.accent2;

  // Customize vignette softly for pillar pages (clean architectural horizon glow, no dot grid)
  const vig = document.querySelector('.at-vignette');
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
  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
    const ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
    targetRotY = nx * 0.18;
    targetRotX = ny * 0.11;
    if (stageCard && !stageCard.classList.contains('is-switching')) {
      stageCard.style.transform = `rotateY(${nx * 2.2}deg) rotateX(${-ny * 1.6}deg)`;
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  }, { passive: true });

  const start = performance.now();
  const animate = (now) => {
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
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);

  return { triggerPulse() { pulse = 1.0; } };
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

async function mountPillarMascot(container, opts = {}) {
  if (!container) return;
  const isWarpArrival = Boolean(opts.isWarpArrival);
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
  camera.position.set(0, 0.1, 4.15);

  scene.add(new HemisphereLight(0xe0f2fe, 0x334155, 1.25));
  const dir = new DirectionalLight(0xffffff, 1.55);
  dir.position.set(3, 5, 4);
  scene.add(dir);
  const rim = new DirectionalLight(0x7c3aed, 0.85);
  rim.position.set(-4, 2, -2);
  scene.add(rim);

  try {
    const pmrem = new PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.08);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.82;
  } catch {}

  window.addEventListener('resize', () => {
    const s = syncSize();
    camera.aspect = s.w / s.h;
    camera.updateProjectionMatrix();
  }, { passive: true });

  let targetHeadYaw = 0, targetHeadPitch = 0, targetHeadRoll = 0;
  let curHeadYaw = 0, curHeadPitch = 0, curHeadRoll = 0;
  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
    const ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
    targetHeadYaw = Math.max(-0.42, Math.min(0.42, nx * 0.38));
    targetHeadPitch = Math.max(-0.12, Math.min(0.12, ny * 0.11));
    targetHeadRoll = -nx * 0.045;
  }, { passive: true });

  const glbUrl = new URL('../../NAIGC_MASCOT_FINAL.glb', import.meta.url).href;
  const res = await fetch(glbUrl);
  if (!res.ok) return;
  const buf = await res.arrayBuffer();
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.parseAsync(buf, '');

  const root = new Group();
  const body = gltf.scene;
  const rigJoints = {};
  let leftBoot = null, rightBoot = null, leftShoulder = null, rightShoulder = null, leftElbow = null, rightElbow = null;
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
      else if (!rigJoints[sn]) rigJoints[sn] = { node: e, rx: e.rotation.x, ry: e.rotation.y, rz: e.rotation.z };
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
  const fireL = leftBoot ? bf.makePlume(leftBoot) : null;
  const fireR = rightBoot ? bf.makePlume(rightBoot) : null;
  if (leftBoot && fireL) leftBoot.add(fireL);
  if (rightBoot && fireR) rightBoot.add(fireR);

  root.add(body);
  scene.add(root);

  const axZ = new Vector3(0, 0, 1);
  const axX = new Vector3(1, 0, 0);
  const axY = new Vector3(0, 1, 0);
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

    const useArrival = isWarpArrival && !reducedMotion;
    const dropDur = 0.44;
    let arrivalY = 0;
    let arrivalBoost = 1;
    let presentEnv = 0;
    if (useArrival) {
      if (t < dropDur) {
        const dp = t / dropDur;
        const easeIn = dp * dp * dp;
        arrivalY = (1 - easeIn) * 2.55;
        arrivalBoost = 2.4 - 1.2 * dp;
        body.scale.set(normScale * (1 - 0.06 * dp), normScale * (1 + 0.12 * (1 - dp)), normScale * (1 - 0.06 * dp));
      } else if (t < dropDur + 0.34) {
        const bp = (t - dropDur) / 0.34;
        const squash = Math.sin(bp * Math.PI * 2.2) * Math.exp(-bp * 4.5);
        arrivalY = -Math.max(0, squash) * 0.12;
        arrivalBoost = 1.2 - 0.2 * bp;
        body.scale.set(
          normScale * (1 + squash * 0.14),
          normScale * (1 - squash * 0.16),
          normScale * (1 + squash * 0.14)
        );
      } else {
        body.scale.setScalar(normScale);
      }
      if (t >= 0.32 && t <= 1.25) {
        const pt = (t - 0.32) / 0.93;
        presentEnv = Math.sin(pt * Math.PI);
      }
    }

    root.position.y = Math.sin(t * 2.1) * 0.075 + arrivalY;
    root.rotation.y = -0.22 - presentEnv * 0.28 + Math.sin(t * 0.65) * 0.04 + curHeadYaw * 0.14;

    if (rigJoints.Chest_Joint) rigJoints.Chest_Joint.node.rotation.x = rigJoints.Chest_Joint.rx + Math.sin(t * 2.1) * 0.022;
    if (rigJoints.Stomach_Joint) rigJoints.Stomach_Joint.node.rotation.x = rigJoints.Stomach_Joint.rx + Math.sin(t * 2.1 - 0.4) * 0.015;

    if (leftShoulder) {
      const baseArm = -0.78 + Math.sin(t * 1.5) * 0.025;
      const hiArm = 0.05 + waveOsc * 0.22;
      const presentArm = -0.34;
      const armTarget = baseArm + (hiArm - baseArm) * waveEnv + (presentArm - baseArm) * presentEnv;
      rotateWorld(leftShoulder, axZ, armTarget);
    }
    if (rightShoulder) {
      rotateWorld(rightShoulder, axZ, 0.78 - Math.sin(t * 1.5) * 0.025);
    }
    if (leftElbow) {
      const baseElb = 0.68 + Math.cos(t * 1.3) * 0.018;
      const hiElb = 1.05 + waveOsc;
      rotateWorld2(leftElbow, axX, -1.45 * waveEnv - 0.65 * presentEnv, axZ, baseElb + (hiElb - baseElb) * waveEnv + 0.32 * presentEnv);
    }
    if (rightElbow) {
      rotateWorld(rightElbow, axZ, -0.68 - Math.cos(t * 1.3) * 0.018);
    }

    curHeadYaw += (targetHeadYaw - curHeadYaw) * s;
    curHeadPitch += (targetHeadPitch - curHeadPitch) * s;
    curHeadRoll += (targetHeadRoll + waveEnv * 0.07 - curHeadRoll) * s;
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

    if (drawVisor) drawVisor(now, curHeadYaw * 1.65, curHeadPitch * 2.8);
    bf.draw(t);
    const fl = (0.92 + Math.sin(t * 19) * 0.12) * arrivalBoost, fr = (0.92 + Math.sin(t * 19 + 1.7) * 0.12) * arrivalBoost;
    if (fireL) fireL.scale.set(1 + Math.cos(t * 17) * 0.07, fl, 1 + Math.cos(t * 17) * 0.07);
    if (fireR) fireR.scale.set(1 + Math.sin(t * 17) * 0.07, fr, 1 + Math.sin(t * 17) * 0.07);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

export function initPillarPage(config) {
  const { nodeId, title, lead, tabs = [], contactTrack } = config;
  const stageCard = document.getElementById('at-stage-card');
  const bg = initPillarBackground(nodeId);
  let activeIdx = 0;

  const ICONS = [
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>',
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>'
  ];

  const renderActivePanel = (idx) => {
    const tab = tabs[idx] || tabs[0];
    const cleanLabel = (tab.label || '').replace(/^\d+\s*/, '');
    const numPrefix = String(idx + 1).padStart(2, '0');
    return `
      <div class="at-holo-active">
        <div class="at-holo-topbar">
          <div class="at-holo-node-group">
            <span class="at-holo-node-tag">${numPrefix} // ${cleanLabel}</span>
            <span class="at-holo-active-pill"><span class="at-holo-dot"></span>ACTIVE MODULE</span>
          </div>
          <a class="at-holo-partner-btn" href="../contact.html${contactTrack ? '?track=' + encodeURIComponent(contactTrack) : ''}">Partner &rarr;</a>
        </div>
        <h1 class="at-holo-title">${title}</h1>
        <p class="at-holo-lead">${lead}</p>
        ${tab.banner ? `<div class="at-holo-banner">${tab.banner}</div>` : ''}
        <div class="at-holo-grid">
          ${tab.items.map((item, j) => `
            <div class="at-holo-chip at-bento-chip">
              <div class="at-holo-chip-ico">${item.tag ? `<span>${item.tag}</span>` : ICONS[(idx + j) % ICONS.length]}</div>
              <div>
                <span class="at-holo-chip-title">${item.title}</span>
                ${item.desc ? `<span class="at-holo-chip-desc">${item.desc}</span>` : ''}
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  };

  const renderDeck = () => tabs.map((t, i) => {
    const kpiItem = t.items.find((it) => it.tag);
    const previewItems = t.items.slice(0, kpiItem ? 2 : 3);
    return `
      <button class="at-holo-deck-card${i === activeIdx ? ' is-active' : ''}" data-tab-idx="${i}">
        <div class="at-holo-deck-head">${t.label}</div>
        ${kpiItem ? `<div class="at-holo-deck-kpi">${kpiItem.tag === 'KPI' ? (kpiItem.title.match(/[\d,+]+%?/)?.[0] || kpiItem.tag) : kpiItem.tag}</div>` : ''}
        <div class="at-holo-deck-list">
          ${previewItems.map((it) => `<div class="at-holo-deck-item"><span class="at-holo-deck-dot"></span><span>${it.title}</span></div>`).join('')}
        </div>
      </button>`;
  }).join('');

  if (stageCard) {
    stageCard.innerHTML = `
      <div class="at-holo-shell">
        <div class="at-holo-active-wrap" id="at-holo-active-wrap">${renderActivePanel(0)}</div>
        <svg class="at-holo-tethers" viewBox="0 0 800 32" preserveAspectRatio="none" aria-hidden="true">
          <path d="M400 0 C400 16, 100 14, 100 32" stroke="rgba(56,189,248,0.45)" stroke-width="1.5" fill="none"/>
          <path d="M400 0 C400 16, 300 14, 300 32" stroke="rgba(56,189,248,0.55)" stroke-width="1.5" fill="none"/>
          <path d="M400 0 C400 16, 500 14, 500 32" stroke="rgba(168,85,247,0.55)" stroke-width="1.5" fill="none"/>
          <path d="M400 0 C400 16, 700 14, 700 32" stroke="rgba(168,85,247,0.45)" stroke-width="1.5" fill="none"/>
        </svg>
        <div class="at-holo-deck" id="at-holo-deck" role="tablist">${renderDeck()}</div>
      </div>`;
  }

  function renderModule(idx) {
    if (!tabs.length || !stageCard) return;
    activeIdx = (idx + tabs.length) % tabs.length;
    bg.triggerPulse();
    const wrap = document.getElementById('at-holo-active-wrap');
    const deck = document.getElementById('at-holo-deck');
    if (deck) {
      deck.querySelectorAll('.at-holo-deck-card').forEach((btn, i) => {
        btn.classList.toggle('is-active', i === activeIdx);
      });
    }
    if (wrap) {
      wrap.classList.add('is-swapping');
      setTimeout(() => {
        wrap.innerHTML = renderActivePanel(activeIdx);
        wrap.classList.remove('is-swapping');
      }, 130);
    }
  }

  document.getElementById('at-holo-deck')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.at-holo-deck-card');
    if (!btn) return;
    renderModule(Number(btn.getAttribute('data-tab-idx') || 0));
  });

  const switcher = document.getElementById('at-pillar-switcher');
  if (switcher) switcher.remove();

  function goBack() {
    if (window.history.length > 1) {
      window.history.back();
      setTimeout(() => { window.location.href = '../index.html'; }, 350);
    } else {
      window.location.href = '../index.html';
    }
  }

  document.getElementById('at-btn-back-home')?.addEventListener('click', goBack);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') goBack();
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') renderModule(activeIdx + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') renderModule(activeIdx - 1);
  });

  let isWarpArrival = false;
  let handoff = null;
  const reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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

  if (isWarpArrival && handoff) {
    document.body.classList.add('naigc-arrival-pending');
    const wipe = document.createElement('div');
    wipe.id = 'naigc-arrival-wipe';
    wipe.style.cssText = [
      'position:fixed', 'inset:0', 'z-index:9999', 'pointer-events:none',
      'display:flex', 'flex-direction:column', 'align-items:center', 'justify-content:center', 'text-align:center', 'padding:24px',
      'background:radial-gradient(circle at 50% 44%, rgba(56,189,248,0.22), rgba(168,85,247,0.18) 38%, rgba(7,12,32,0.99) 76%)',
      'clip-path:inset(0 0 0 0)',
      'transition:clip-path 0.38s cubic-bezier(0.76, 0, 0.24, 1)'
    ].join(';');
    wipe.innerHTML = `
      <div style="max-width:760px;">
        <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:rgba(56,189,248,0.12);border:1px solid rgba(103,232,249,0.42);font-family:'Space Mono',monospace;font-size:12px;font-weight:700;letter-spacing:0.18em;color:#67E8F9;margin-bottom:16px;box-shadow:0 0 24px rgba(56,189,248,0.28);">SYS//NODE.${handoff.nodeId || nodeId}</div>
        <h2 style="font-family:'Plus Jakarta Sans',sans-serif;font-size:clamp(2.1rem,4.6vw,3.8rem);font-weight:800;letter-spacing:0.03em;line-height:1.1;margin:0 0 12px;background:linear-gradient(135deg,#FFFFFF 0%,#BAE6FD 52%,#C4B5FD 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${handoff.title || title}</h2>
        <p style="font-family:'Space Grotesk',sans-serif;font-size:clamp(1rem,1.55vw,1.28rem);color:#CBD5E1;margin:0 auto 20px;letter-spacing:0.02em;">${handoff.desc || lead}</p>
        <div style="width:96px;height:3px;margin:0 auto;border-radius:999px;background:linear-gradient(90deg,#38BDF8,#A855F7);box-shadow:0 0 18px rgba(168,85,247,0.7);"></div>
      </div>
    `;
    const beam = document.createElement('div');
    beam.id = 'naigc-wipe-beam';
    beam.style.cssText = 'position:fixed;top:0;bottom:0;left:-8px;width:14px;z-index:10000;pointer-events:none;background:linear-gradient(180deg,#38BDF8,#FFFFFF,#A855F7);box-shadow:0 0 38px 12px rgba(56,189,248,0.75);opacity:0;transition:transform 0.38s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.14s ease;';
    document.body.appendChild(wipe);
    document.body.appendChild(beam);

    setTimeout(() => {
      beam.style.opacity = '1';
      wipe.style.clipPath = 'inset(0 0 0 100%)';
      beam.style.transform = `translate3d(${(window.innerWidth || 1440) + 24}px, 0, 0)`;
      document.body.classList.remove('naigc-arrival-pending');
      document.body.classList.add('naigc-arrival-reveal');
      setTimeout(() => {
        wipe.remove();
        beam.remove();
        document.body.classList.remove('naigc-arrival-reveal');
      }, 420);
    }, 150);
  }

  window.addEventListener('pageshow', () => {
    document.getElementById('naigc-arrival-wipe')?.remove();
    document.getElementById('naigc-wipe-beam')?.remove();
    document.body.classList.remove('naigc-arrival-pending', 'naigc-arrival-reveal');
  });

  renderModule(0);
  mountPillarMascot(document.getElementById('at-pillar-mascot-slot'), { isWarpArrival }).catch(() => {});
}
