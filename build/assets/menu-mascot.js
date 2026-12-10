import {
  A as RoomEnvironment,
  D as Mesh,
  G as Vector3,
  L as SRGBColorSpace,
  M as PlaneGeometry,
  O as MeshStandardMaterial,
  R as Scene,
  S as HemisphereLight,
  d as GLTFLoader,
  f as PMREMGenerator,
  g as CanvasTexture,
  j as PerspectiveCamera,
  p as WebGLRenderer,
  u as MeshoptDecoder,
  x as Group,
  y as DirectionalLight
} from './cabinet-D1bqaiP_.js';

let cachedGlbBuffer = null;
async function getMascotBuffer() {
  if (cachedGlbBuffer) return cachedGlbBuffer;
  const res = await fetch('./NAIGC_MASCOT_FINAL.glb');
  if (!res.ok) throw new Error('Failed to load NAIGC_MASCOT_FINAL.glb');
  cachedGlbBuffer = await res.arrayBuffer();
  return cachedGlbBuffer;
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
  return (tMs) => {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0a1632'; ctx.fillRect(0, 0, 512, 512);
    const blinkCycle = tMs % 2400;
    let blinkScale = 1;
    if (blinkCycle < 360) blinkScale = Math.max(0.05, 1 - Math.sin((blinkCycle / 360) * Math.PI) * 0.95);
    else if (blinkCycle >= 480 && blinkCycle < 820) blinkScale = Math.max(0.05, 1 - Math.sin(((blinkCycle - 480) / 340) * Math.PI) * 0.95);
    ctx.save();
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

let activeMenuCleanup = null;

async function mountMenuMascot(menuEl) {
  if (activeMenuCleanup) { activeMenuCleanup(); activeMenuCleanup = null; }
  const canvas = document.createElement('canvas');
  canvas.id = 'naigc-menu-mascot-canvas';
  canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:3;';
  const stage = menuEl.querySelector('.mq4-menu__stage');
  if (stage) { stage.style.position = 'relative'; stage.style.zIndex = '4'; }
  menuEl.insertBefore(canvas, stage || null);

  let disposed = false;
  let rafId = 0;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = 4;
  renderer.toneMappingExposure = 1.25;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  const scene = new Scene();
  const camera = new PerspectiveCamera(36, window.innerWidth / Math.max(1, window.innerHeight), 0.05, 50);
  camera.position.set(0, 0.15, 6.2);

  scene.add(new HemisphereLight(0xd0efff, 0x1e293b, 1.1));
  const dir = new DirectionalLight(0xffffff, 1.5);
  dir.position.set(3, 5, 4);
  scene.add(dir);
  const rim = new DirectionalLight(0x38bdf8, 0.9);
  rim.position.set(-4, 2, -2);
  scene.add(rim);

  let pmrem = null, envRT = null;
  try {
    pmrem = new PMREMGenerator(renderer);
    envRT = pmrem.fromScene(new RoomEnvironment(), 0.08);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.8;
  } catch {}

  const onResize = () => {
    camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  };
  window.addEventListener('resize', onResize, { passive: true });

  const cleanup = () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    canvas.remove();
    envRT?.dispose();
    pmrem?.dispose();
    renderer.dispose();
  };
  activeMenuCleanup = cleanup;

  try {
    const buf = await getMascotBuffer();
    if (disposed) return;
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.parseAsync(buf, '');
    if (disposed) return;

    const root = new Group();
    const body = gltf.scene;
    let leftBoot = null, rightBoot = null, leftShoulder = null, rightShoulder = null, leftElbow = null, rightElbow = null;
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
      if (sn && /Joint/i.test(sn)) {
        const hasChildElbow = e.children?.some((c) => /Elbow_Joint/i.test(c.name));
        if (/^Left_Elbow_Joint/i.test(sn)) { if (hasChildElbow) leftShoulder = { node: e, q: e.quaternion.clone() }; else leftElbow = { node: e, q: e.quaternion.clone() }; }
        else if (/^Right_Elbow_Joint/i.test(sn)) { if (hasChildElbow) rightShoulder = { node: e, q: e.quaternion.clone() }; else rightElbow = { node: e, q: e.quaternion.clone() }; }
      }
    });
    toRemove.forEach((n) => n.parent && n.parent.remove(n));

    // Normalize mascot size to ~1.65 units tall and center at origin
    body.updateMatrixWorld(true);
    let fmBox = null;
    body.traverse((c) => { if (c.isMesh && !fmBox) fmBox = c; });
    if (fmBox && fmBox.geometry) {
      fmBox.geometry.computeBoundingBox();
      const b = new (fmBox.geometry.boundingBox.constructor)().setFromObject(body);
      const sz = new Vector3(), ctr = new Vector3();
      b.getSize(sz); b.getCenter(ctr);
      const normScale = 1.65 / Math.max(0.001, sz.y);
      body.scale.setScalar(normScale);
      body.position.set(-ctr.x * normScale, -ctr.y * normScale, -ctr.z * normScale);
    }
    root.add(body);

    const { draw: drawFire, makePlume } = createBootFire();
    let fireL = null, fireR = null;
    try {
      if (leftBoot) { fireL = makePlume(leftBoot); body.add(fireL); }
      if (rightBoot) { fireR = makePlume(rightBoot); body.add(fireR); }
    } catch {}

    scene.add(root);
    const zAxis = new Vector3(0, 0, 1);
    const startMs = performance.now();

    const tick = (nowMs) => {
      if (disposed) return;
      const t = (nowMs - startMs) * 0.001;
      // Smooth figure-8 patrol across left, right, top & depth of the menu page
      const px = Math.sin(t * 0.72) * 2.15;
      const py = Math.sin(t * 1.44) * 0.58 + 0.08;
      const pz = Math.cos(t * 0.72) * 0.95 - 0.35;
      const vx = Math.cos(t * 0.72) * 1.55;
      root.position.set(px, py, pz);
      // Bank gently into turns and angle slightly toward flight direction
      root.rotation.y = Math.atan2(vx, 2.8) * 0.55;
      root.rotation.z = -vx * 0.12;
      root.rotation.x = Math.sin(t * 1.44) * 0.08;

      if (leftShoulder) rotateWorld(leftShoulder, zAxis, -0.78 + Math.sin(t * 2.4) * 0.1);
      if (rightShoulder) rotateWorld(rightShoulder, zAxis, 0.78 - Math.sin(t * 2.4) * 0.1);
      if (leftElbow) rotateWorld(leftElbow, zAxis, 0.68);
      if (rightElbow) rotateWorld(rightElbow, zAxis, -0.68);

      drawFire(t);
      if (fireL) fireL.scale.set(1, 0.95 + Math.sin(t * 19) * 0.14, 1);
      if (fireR) fireR.scale.set(1, 0.95 + Math.cos(t * 19) * 0.14, 1);
      if (drawVisor) drawVisor(nowMs);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  } catch (err) {
    console.warn('Menu mascot error:', err);
  }
}

// Watch DOM for #mq4-menu mounting/unmounting
const obs = new MutationObserver(() => {
  const menu = document.getElementById('mq4-menu');
  if (menu && !document.getElementById('naigc-menu-mascot-canvas')) {
    mountMenuMascot(menu);
  } else if (!menu && activeMenuCleanup) {
    activeMenuCleanup();
    activeMenuCleanup = null;
  }
});
obs.observe(document.body, { childList: true, subtree: true });
