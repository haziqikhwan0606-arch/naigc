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
import { initNaigc3DPage } from './naigc-3d-page.js?v=bust168';

const PILLARS = [
  { id: '01', slug: 'academy.html', label: 'AI Academy' },
  { id: '02', slug: 'creative-studio.html', label: 'Creative Studio' },
  { id: '03', slug: 'workforce-talent.html', label: 'Workforce' },
  { id: '04', slug: 'business-solutions.html', label: 'Business' },
  { id: '05', slug: 'enterprise-government.html', label: 'Enterprise' },
  { id: '06', slug: 'entrepreneurship-opc.html', label: 'OPC & Startups' },
  { id: '07', slug: 'research-innovation.html', label: 'R&D' },
  { id: '08', slug: 'future-technology.html', label: 'Future Tech' }
];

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
    const l1 = ax1.clone().applyQuaternion(pq).normalize();
    const l2 = ax2.clone().applyQuaternion(pq).normalize();
    n.quaternion.premultiply(new Q().setFromAxisAngle(l2, ang2));
    n.quaternion.premultiply(new Q().setFromAxisAngle(l1, ang1));
  }
}

async function mountPillarMascot(container) {
  if (!container) return;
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

  // Group Upper_Neck_Joint + Helmet so the head stays inside the helmet during cursor tracking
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
  if (fmBox && fmBox.geometry) {
    fmBox.geometry.computeBoundingBox();
    const b = new (fmBox.geometry.boundingBox.constructor)().setFromObject(body);
    const sz = new Vector3(), ctr = new Vector3();
    b.getSize(sz); b.getCenter(ctr);
    const normScale = 1.72 / Math.max(0.001, sz.y);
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

    // Friendly wave for 3.2s every 12s (starting at t = 1.2s)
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

    root.position.y = Math.sin(t * 2.1) * 0.075;
    root.rotation.y = -0.22 + Math.sin(t * 0.65) * 0.04 + curHeadYaw * 0.14;

    if (rigJoints.Chest_Joint) rigJoints.Chest_Joint.node.rotation.x = rigJoints.Chest_Joint.rx + Math.sin(t * 2.1) * 0.022;
    if (rigJoints.Stomach_Joint) rigJoints.Stomach_Joint.node.rotation.x = rigJoints.Stomach_Joint.rx + Math.sin(t * 2.1 - 0.4) * 0.015;

    // Exact calibrated arm angles: both arms rest naturally DOWN, left arm waves forward
    if (leftShoulder) {
      const baseArm = -0.78 + Math.sin(t * 1.5) * 0.025;
      const hiArm = 0.05 + waveOsc * 0.22;
      rotateWorld(leftShoulder, axZ, baseArm + (hiArm - baseArm) * waveEnv);
    }
    if (rightShoulder) {
      rotateWorld(rightShoulder, axZ, 0.78 - Math.sin(t * 1.5) * 0.025);
    }
    if (leftElbow) {
      const baseElb = 0.68 + Math.cos(t * 1.3) * 0.018;
      const hiElb = 1.05 + waveOsc;
      rotateWorld2(leftElbow, axX, -1.45 * waveEnv, axZ, baseElb + (hiElb - baseElb) * waveEnv);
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
    const fl = 0.92 + Math.sin(t * 19) * 0.12, fr = 0.92 + Math.sin(t * 19 + 1.7) * 0.12;
    if (fireL) fireL.scale.set(1 + Math.cos(t * 17) * 0.07, fl, 1 + Math.cos(t * 17) * 0.07);
    if (fireR) fireR.scale.set(1 + Math.sin(t * 17) * 0.07, fr, 1 + Math.sin(t * 17) * 0.07);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

export function initPillarPage(config) {
  const { nodeId, title, lead, tabs = [], contactTrack } = config;

  const modules = tabs.map((tab, idx) => ({
    html: `
      <div class="at-card-hero-head">
        <h1 class="at-card-title">${title}</h1>
      </div>
      <p class="at-card-lead">${lead}</p>
      <div class="at-pillar-tabs" role="tablist">
        ${tabs.map((t, i) => `<button class="at-pillar-tab${i === idx ? ' is-active' : ''}" data-tab-idx="${i}">${t.label}</button>`).join('')}
      </div>
      ${tab.banner ? `<div class="at-quote-banner" style="margin-bottom:14px;padding:13px 18px;font-size:15px;">${tab.banner}</div>` : ''}
      <div class="at-bento-grid">
        ${tab.items.map((item, j) => `
          <div class="at-bento-chip">
            <span class="at-bento-idx">${item.tag || String(j + 1).padStart(2, '0')}</span>
            <div>
              <span class="at-bento-label">${item.title}</span>
              ${item.desc ? `<span class="at-bento-sub">${item.desc}</span>` : ''}
            </div>
          </div>`).join('')}
      </div>
      <div class="at-pillar-cta-row">
        <a class="at-map-link-btn" href="../contact.html${contactTrack ? '?track=' + encodeURIComponent(contactTrack) : ''}">Partner on ${title} &rarr;</a>
      </div>`
  }));

  const switcher = document.getElementById('at-pillar-switcher');
  if (switcher) {
    switcher.innerHTML = PILLARS.map((p) =>
      `<a href="./${p.slug}" class="at-switcher-pill${p.id === nodeId ? ' is-active' : ''}"><span>${p.id}</span> ${p.label}</a>`
    ).join('');
  }

  initNaigc3DPage({
    modules,
    onRender() {
      document.querySelectorAll('.at-pillar-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-tab-idx') || 0);
          const consoleBtn = document.querySelector(`.at-console-btn[data-index="${i}"]`);
          if (consoleBtn) consoleBtn.click();
        });
      });
    }
  });

  const mascotSlot = document.getElementById('at-pillar-mascot-slot');
  mountPillarMascot(mascotSlot).catch(() => {});
}
