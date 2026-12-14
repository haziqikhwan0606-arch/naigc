import {
  D as Mesh,
  F as RawShaderMaterial,
  G as Vector3,
  M as PlaneGeometry,
  R as Scene,
  h as BufferGeometry,
  j as PerspectiveCamera,
  m as BufferAttribute,
  p as WebGLRenderer,
  x as Group
} from './cabinet-D1bqaiP_.js';

export function initNaigc3DPage(config) {
  const canvas = document.getElementById('at-canvas');
  const stageCard = document.getElementById('at-stage-card');
  const consoleBtns = [...document.querySelectorAll('.at-console-btn')];
  const dialDots = [...document.querySelectorAll('.at-dial-dot')];
  const dialCounter = document.getElementById('at-dial-counter');
  const modules = config.modules || [];
  let activeIdx = 0;

  // --- 1. Interactive 3D WebGL Neural Horizon + Constellation + Gyroscope ---
  let targetRotX = 0, targetRotY = 0, curRotX = 0, curRotY = 0, targetPulse = 0;
  let targetMouseX = 0, targetMouseY = 0, curMouseX = 0, curMouseY = 0;

  if (canvas) {
    const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0xf4f7fb, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new Scene();
    const camera = new PerspectiveCamera(52, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 120);
    camera.position.set(0, 0, 12);

    const world = new Group();
    scene.add(world);

    // A. Undulating 3D Perspective Neural Terrain Grid
    const gridGeo = new PlaneGeometry(44, 32, 60, 44);
    const gridMat = new RawShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new Vector3(0, 0, 0) },
        uPulse: { value: 0 }
      },
      vertexShader: `
        precision mediump float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        uniform vec3 uMouse;
        varying vec2 vUv;
        varying float vElev;
        varying float vMouseDist;
        void main() {
          vUv = uv;
          vec3 p = position;
          float w1 = sin(p.x * 0.28 + uTime * 0.65) * cos(p.y * 0.32 - uTime * 0.45) * 0.55;
          float w2 = sin((p.x + p.y) * 0.18 - uTime * 0.35) * 0.32;
          p.z += w1 + w2;
          vElev = (w1 + w2);
          vec2 mPos = vec2(uMouse.x * 14.0, uMouse.y * 10.0);
          vMouseDist = length(p.xy - mPos);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        varying vec2 vUv;
        varying float vElev;
        varying float vMouseDist;
        uniform float uTime;
        uniform float uPulse;
        void main() {
          vec2 gridUv = vUv * vec2(36.0, 26.0);
          vec2 cell = abs(fract(gridUv - 0.5) - 0.5);
          float lineX = smoothstep(0.055, 0.012, cell.x);
          float lineY = smoothstep(0.055, 0.012, cell.y);
          float line = max(lineX, lineY);
          float node = smoothstep(0.11, 0.02, length(cell));

          float edgeFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x)
                         * smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.68, vUv.y);
          float mouseBoost = exp(-vMouseDist * 0.22) * 0.45;
          float colorMix = clamp(0.45 + vElev * 0.45 + sin(uTime * 0.4 + vUv.x * 3.0) * 0.15, 0.0, 1.0);
          vec3 cobalt = vec3(0.145, 0.388, 0.922);
          vec3 lavender = vec3(0.486, 0.227, 0.929);
          vec3 col = mix(cobalt, lavender, colorMix);

          float alpha = (line * 0.22 + node * 0.42 + mouseBoost * line * 0.45 + uPulse * 0.12) * edgeFade;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.48));
        }
      `,
      transparent: true,
      depthWrite: false,
      side: 2
    });
    const gridMesh = new Mesh(gridGeo, gridMat);
    gridMesh.position.set(0, -4.3, -5.2);
    gridMesh.rotation.x = -Math.PI * 0.39;
    world.add(gridMesh);

    // B. 3D Neural Constellation (Nodes + Synapse Pulse Beams)
    const nodeCount = 68;
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      const side = i % 3 === 0 ? 0 : (i % 2 === 0 ? 1 : -1);
      const x = side === 0
        ? (Math.random() - 0.5) * 20.0
        : side * (3.6 + Math.random() * 8.2);
      const y = (Math.random() - 0.5) * 10.5;
      const z = -1.2 - Math.random() * 6.8;
      nodes.push({
        x, y, z,
        seed: Math.random() * 6.283,
        speed: 0.45 + Math.random() * 0.65,
        amp: 0.14 + Math.random() * 0.24
      });
    }

    // Build synapse beams between nearby nodes as thin 3D quad ribbons
    const beamPos = [], beamUv = [], beamSeed = [], beamIdx = [];
    let beamVertOffset = 0;
    const maxDist = 3.65;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist > maxDist || dist < 0.4) continue;
        // Perpendicular vector in XY for ribbon thickness
        const len2 = Math.hypot(dx, dy) || 1;
        const px = (-dy / len2) * 0.018;
        const py = (dx / len2) * 0.018;
        beamPos.push(
          a.x - px, a.y - py, a.z,
          a.x + px, a.y + py, a.z,
          b.x + px, b.y + py, b.z,
          b.x - px, b.y - py, b.z
        );
        beamUv.push(0, 0, 0, 1, 1, 1, 1, 0);
        const s = (a.seed + b.seed) * 0.5;
        beamSeed.push(s, s, s, s);
        beamIdx.push(
          beamVertOffset, beamVertOffset + 1, beamVertOffset + 2,
          beamVertOffset, beamVertOffset + 2, beamVertOffset + 3
        );
        beamVertOffset += 4;
      }
    }
    if (beamVertOffset > 0) {
      const bGeo = new BufferGeometry();
      bGeo.setAttribute('position', new BufferAttribute(new Float32Array(beamPos), 3));
      bGeo.setAttribute('uv', new BufferAttribute(new Float32Array(beamUv), 2));
      bGeo.setAttribute('aSeed', new BufferAttribute(new Float32Array(beamSeed), 1));
      bGeo.setIndex(beamIdx);
      const bMat = new RawShaderMaterial({
        uniforms: { uTime: { value: 0 }, uPulse: { value: 0 } },
        vertexShader: `
          precision mediump float;
          attribute vec3 position;
          attribute vec2 uv;
          attribute float aSeed;
          uniform mat4 modelViewMatrix;
          uniform mat4 projectionMatrix;
          varying vec2 vUv;
          varying float vSeed;
          void main() {
            vUv = uv;
            vSeed = aSeed;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          precision mediump float;
          varying vec2 vUv;
          varying float vSeed;
          uniform float uTime;
          uniform float uPulse;
          void main() {
            float edge = sin(vUv.y * 3.14159);
            float travel = fract(vUv.x - uTime * 0.45 + vSeed);
            float packet = smoothstep(0.22, 0.0, abs(travel - 0.5));
            vec3 cobalt = vec3(0.145, 0.388, 0.922);
            vec3 lavender = vec3(0.486, 0.227, 0.929);
            vec3 col = mix(cobalt, lavender, vUv.x * 0.7 + packet * 0.3);
            float alpha = edge * (0.14 + packet * 0.38 + uPulse * 0.18);
            gl_FragColor = vec4(col, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        side: 2
      });
      world.add(new Mesh(bGeo, bMat));
      world.userData.bMat = bMat;
    }

    // C. Glowing Ambient Particles + Constellation Node Cores
    const ambientCount = 360;
    const totalParticles = ambientCount + nodeCount;
    const positions = new Float32Array(totalParticles * 4 * 3);
    const uvs = new Float32Array(totalParticles * 4 * 2);
    const seeds = new Float32Array(totalParticles * 4);
    const isNodeAttr = new Float32Array(totalParticles * 4);
    const indices = [];

    for (let i = 0; i < totalParticles; i++) {
      let cx, cy, cz, sz, seed, isNode = 0;
      if (i < nodeCount) {
        const n = nodes[i];
        cx = n.x; cy = n.y; cz = n.z;
        sz = 0.11;
        seed = n.seed;
        isNode = 1;
      } else {
        const r = 3.8 + Math.random() * 12.0;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        cx = r * Math.sin(phi) * Math.cos(theta);
        cy = r * Math.sin(phi) * Math.sin(theta) * 0.72;
        cz = r * Math.cos(phi) - 2.2;
        sz = 0.045 + Math.random() * 0.075;
        seed = Math.random() * 6.283;
      }
      const offsets = [[-sz, -sz], [sz, -sz], [sz, sz], [-sz, sz]];
      const uvArr = [[0, 0], [1, 0], [1, 1], [0, 1]];
      for (let v = 0; v < 4; v++) {
        const idx = i * 4 + v;
        positions[idx * 3] = cx + offsets[v][0];
        positions[idx * 3 + 1] = cy + offsets[v][1];
        positions[idx * 3 + 2] = cz;
        uvs[idx * 2] = uvArr[v][0];
        uvs[idx * 2 + 1] = uvArr[v][1];
        seeds[idx] = seed;
        isNodeAttr[idx] = isNode;
      }
      const b = i * 4;
      indices.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }

    const pGeo = new BufferGeometry();
    pGeo.setAttribute('position', new BufferAttribute(positions, 3));
    pGeo.setAttribute('uv', new BufferAttribute(uvs, 2));
    pGeo.setAttribute('aSeed', new BufferAttribute(seeds, 1));
    pGeo.setAttribute('aIsNode', new BufferAttribute(isNodeAttr, 1));
    pGeo.setIndex(indices);

    const pMat = new RawShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPulse: { value: 0 } },
      vertexShader: `
        precision mediump float;
        attribute vec3 position;
        attribute vec2 uv;
        attribute float aSeed;
        attribute float aIsNode;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        varying vec2 vUv;
        varying float vAlpha;
        varying float vIsNode;
        void main() {
          vUv = uv;
          vIsNode = aIsNode;
          vec3 p = position;
          float amp = mix(0.22, 0.06, aIsNode);
          p.y += sin(uTime * 0.8 + aSeed) * amp;
          vAlpha = mix(0.45 + 0.45 * sin(uTime * 1.6 + aSeed * 2.0), 0.72 + 0.28 * sin(uTime * 2.1 + aSeed), aIsNode);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        varying vec2 vUv;
        varying float vAlpha;
        varying float vIsNode;
        uniform float uPulse;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float halo = smoothstep(1.0, 0.0, d);
          float core = smoothstep(0.38, 0.0, d);
          vec3 cobalt = vec3(0.145, 0.388, 0.922);
          vec3 lavender = vec3(0.486, 0.227, 0.929);
          vec3 col = mix(cobalt, lavender, 0.38 + uPulse * 0.45);
          float a = (halo * halo * 0.5 + core * vIsNode * 0.55) * vAlpha;
          gl_FragColor = vec4(col, a);
        }
      `,
      transparent: true,
      depthWrite: false
    });
    const particles = new Mesh(pGeo, pMat);
    world.add(particles);

    // D. 3-Axis Holographic Orbital Gyroscope behind the stage card
    const makeRing = (radius, thickness, segs, colorHex, dashFreq, baseAlpha) => {
      const pos = [], uvsR = [], idxR = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        const r0 = radius - thickness, r1 = radius + thickness;
        pos.push(c * r0, s * r0, 0, c * r1, s * r1, 0);
        uvsR.push(i / segs, 0, i / segs, 1);
        if (i < segs) {
          const b = i * 2;
          idxR.push(b, b + 1, b + 3, b, b + 3, b + 2);
        }
      }
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
      g.setAttribute('uv', new BufferAttribute(new Float32Array(uvsR), 2));
      g.setIndex(idxR);
      const m = new RawShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uCol: { value: new Vector3(...colorHex) },
          uDash: { value: dashFreq },
          uAlpha: { value: baseAlpha }
        },
        vertexShader: 'precision mediump float;attribute vec3 position;attribute vec2 uv;uniform mat4 modelViewMatrix;uniform mat4 projectionMatrix;varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
        fragmentShader: 'precision mediump float;varying vec2 vUv;uniform float uTime;uniform vec3 uCol;uniform float uDash;uniform float uAlpha;void main(){float dash=0.52+0.48*sin(vUv.x*uDash-uTime*1.9);float arc=0.65+0.35*sin(vUv.x*6.28318+uTime*0.8);float edge=sin(vUv.y*3.14159);gl_FragColor=vec4(uCol,dash*arc*edge*uAlpha);}',
        transparent: true,
        depthWrite: false,
        side: 2
      });
      return { mesh: new Mesh(g, m), mat: m };
    };

    const r1 = makeRing(5.2, 0.042, 112, [0.145, 0.388, 0.922], 54.0, 0.38);
    const r2 = makeRing(6.6, 0.034, 112, [0.486, 0.227, 0.929], 72.0, 0.32);
    const r3 = makeRing(8.2, 0.028, 128, [0.22, 0.56, 0.96], 96.0, 0.24);
    r1.mesh.position.z = -3.4;
    r2.mesh.position.z = -4.6;
    r3.mesh.position.z = -5.8;
    r1.mesh.rotation.set(0.46, 0.14, 0);
    r2.mesh.rotation.set(-0.38, -0.22, 0);
    r3.mesh.rotation.set(0.24, 0.36, 0);
    world.add(r1.mesh, r2.mesh, r3.mesh);

    // E. Floating 3D Edge-Lit Octahedron Crystals in Outer Margins
    const makeWireOcta = (scale, colorHex) => {
      const pts = [
        [0, scale, 0], [0, -scale, 0],
        [scale * 0.78, 0, 0], [-scale * 0.78, 0, 0],
        [0, 0, scale * 0.78], [0, 0, -scale * 0.78]
      ];
      const edges = [
        [0, 2], [0, 3], [0, 4], [0, 5],
        [1, 2], [1, 3], [1, 4], [1, 5],
        [2, 4], [4, 3], [3, 5], [5, 2]
      ];
      const pos = [], uvsO = [], idxO = [];
      let vo = 0;
      for (const [ia, ib] of edges) {
        const a = pts[ia], b = pts[ib];
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const len = Math.hypot(dx, dy) || 1;
        const px = (-dy / len) * 0.022;
        const py = (dx / len) * 0.022;
        pos.push(
          a[0] - px, a[1] - py, a[2],
          a[0] + px, a[1] + py, a[2],
          b[0] + px, b[1] + py, b[2],
          b[0] - px, b[1] - py, b[2]
        );
        uvsO.push(0, 0, 0, 1, 1, 1, 1, 0);
        idxO.push(vo, vo + 1, vo + 2, vo, vo + 2, vo + 3);
        vo += 4;
      }
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
      g.setAttribute('uv', new BufferAttribute(new Float32Array(uvsO), 2));
      g.setIndex(idxO);
      const m = new RawShaderMaterial({
        uniforms: { uCol: { value: new Vector3(...colorHex) } },
        vertexShader: 'precision mediump float;attribute vec3 position;attribute vec2 uv;uniform mat4 modelViewMatrix;uniform mat4 projectionMatrix;varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
        fragmentShader: 'precision mediump float;varying vec2 vUv;uniform vec3 uCol;void main(){float edge=sin(vUv.y*3.14159);gl_FragColor=vec4(uCol,edge*0.42);}',
        transparent: true,
        depthWrite: false,
        side: 2
      });
      return new Mesh(g, m);
    };

    const crystalConfigs = [
      { pos: [-7.2, 2.7, -2.4], s: 0.72, col: [0.145, 0.388, 0.922], speed: 0.35 },
      { pos: [7.5, -2.1, -2.8], s: 0.85, col: [0.486, 0.227, 0.929], speed: -0.28 },
      { pos: [-6.4, -2.8, -3.6], s: 0.56, col: [0.486, 0.227, 0.929], speed: 0.42 },
      { pos: [6.8, 2.9, -3.2], s: 0.62, col: [0.145, 0.388, 0.922], speed: -0.36 }
    ];
    const crystals = crystalConfigs.map((cfg) => {
      const mesh = makeWireOcta(cfg.s, cfg.col);
      mesh.position.set(...cfg.pos);
      world.add(mesh);
      return { mesh, baseY: cfg.pos[1], speed: cfg.speed };
    });

    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
      const ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
      targetMouseX = nx;
      targetMouseY = -ny;
      targetRotY = nx * 0.22;
      targetRotX = ny * 0.14;
      if (stageCard && !stageCard.classList.contains('is-switching')) {
        stageCard.style.transform = `rotateY(${nx * 2.4}deg) rotateX(${-ny * 1.8}deg)`;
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
      curMouseX += (targetMouseX - curMouseX) * 0.08;
      curMouseY += (targetMouseY - curMouseY) * 0.08;
      targetPulse *= 0.94;

      world.rotation.y = curRotY + Math.sin(t * 0.2) * 0.07;
      world.rotation.x = curRotX;

      gridMat.uniforms.uTime.value = t;
      gridMat.uniforms.uPulse.value = targetPulse;
      gridMat.uniforms.uMouse.value.set(curMouseX, curMouseY, 0);

      if (world.userData.bMat) {
        world.userData.bMat.uniforms.uTime.value = t;
        world.userData.bMat.uniforms.uPulse.value = targetPulse;
      }

      r1.mesh.rotation.z = t * 0.14;
      r2.mesh.rotation.z = -t * 0.1;
      r3.mesh.rotation.z = t * 0.07;
      r1.mat.uniforms.uTime.value = t;
      r2.mat.uniforms.uTime.value = t;
      r3.mat.uniforms.uTime.value = t;

      pMat.uniforms.uTime.value = t;
      pMat.uniforms.uPulse.value = targetPulse;

      crystals.forEach((c, idx) => {
        c.mesh.rotation.y = t * c.speed + idx;
        c.mesh.rotation.x = t * c.speed * 0.6;
        c.mesh.position.y = c.baseY + Math.sin(t * 0.9 + idx * 1.5) * 0.24;
      });

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }

  // --- 2. Module Switching + Back Navigation ---
  function renderModule(idx) {
    if (!modules.length || !stageCard) return;
    activeIdx = (idx + modules.length) % modules.length;
    const mod = modules[activeIdx];
    targetPulse = 1.0;

    consoleBtns.forEach((b, i) => b.classList.toggle('is-active', i === activeIdx));
    dialDots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));
    if (dialCounter) {
      dialCounter.textContent = `// ${String(activeIdx + 1).padStart(2, '0')} / ${String(modules.length).padStart(2, '0')} //`;
    }

    stageCard.classList.add('is-switching');
    setTimeout(() => {
      stageCard.innerHTML = mod.html;
      stageCard.scrollTop = 0;
      stageCard.classList.remove('is-switching');
      if (typeof config.onRender === 'function') config.onRender(activeIdx, mod);
    }, 180);
  }

  consoleBtns.forEach((btn, i) => btn.addEventListener('click', () => renderModule(i)));
  dialDots.forEach((dot, i) => dot.addEventListener('click', () => renderModule(i)));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') goBack();
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') renderModule(activeIdx + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') renderModule(activeIdx - 1);
  });

  function goBack() {
    if (window.history.length > 1) {
      window.history.back();
      setTimeout(() => { window.location.href = './index.html'; }, 350);
    } else {
      window.location.href = './index.html';
    }
  }

  document.getElementById('at-btn-back-home')?.addEventListener('click', goBack);
  document.getElementById('at-dock-home-btn')?.addEventListener('click', goBack);

  renderModule(0);
}
