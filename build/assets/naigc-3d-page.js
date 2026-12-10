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

  // --- 1. Interactive 3D WebGL Neural Field + Orbital Rings ---
  let targetRotX = 0, targetRotY = 0, curRotX = 0, curRotY = 0, targetPulse = 0;
  if (canvas) {
    const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0xf4f7fb, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    const scene = new Scene();
    const camera = new PerspectiveCamera(52, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 100);
    camera.position.set(0, 0, 12);

    const world = new Group();
    scene.add(world);

    // Build instanced-like particle quads in a single BufferGeometry
    const count = 420;
    const positions = new Float32Array(count * 4 * 3);
    const uvs = new Float32Array(count * 4 * 2);
    const seeds = new Float32Array(count * 4);
    const indices = [];
    for (let i = 0; i < count; i++) {
      const r = 3.5 + Math.random() * 11.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const cx = r * Math.sin(phi) * Math.cos(theta);
      const cy = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      const cz = r * Math.cos(phi) - 2.0;
      const sz = 0.045 + Math.random() * 0.07;
      const seed = Math.random() * 6.283;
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
      }
      const b = i * 4;
      indices.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const pGeo = new BufferGeometry();
    pGeo.setAttribute('position', new BufferAttribute(positions, 3));
    pGeo.setAttribute('uv', new BufferAttribute(uvs, 2));
    pGeo.setAttribute('aSeed', new BufferAttribute(seeds, 1));
    pGeo.setIndex(indices);

    const pMat = new RawShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPulse: { value: 0 } },
      vertexShader: 'precision mediump float;attribute vec3 position;attribute vec2 uv;attribute float aSeed;uniform mat4 modelViewMatrix;uniform mat4 projectionMatrix;uniform float uTime;varying vec2 vUv;varying float vAlpha;void main(){vUv=uv;vec3 p=position;p.y+=sin(uTime*0.8+aSeed)*0.22;vAlpha=0.45+0.45*sin(uTime*1.6+aSeed*2.0);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}',
      fragmentShader: 'precision mediump float;varying vec2 vUv;varying float vAlpha;uniform float uPulse;void main(){float d=length(vUv-0.5)*2.0;float core=smoothstep(1.0,0.0,d);vec3 col=mix(vec3(0.145,0.388,0.922),vec3(0.486,0.227,0.929),0.4+uPulse*0.5);gl_FragColor=vec4(col,core*core*vAlpha*0.55);}',
      transparent: true,
      depthWrite: false
    });
    const particles = new Mesh(pGeo, pMat);
    world.add(particles);

    // Holographic orbital rings behind the stage card
    const makeRing = (radius, thickness, segs, colorHex) => {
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
        uniforms: { uTime: { value: 0 }, uCol: { value: new Vector3(...colorHex) } },
        vertexShader: 'precision mediump float;attribute vec3 position;attribute vec2 uv;uniform mat4 modelViewMatrix;uniform mat4 projectionMatrix;varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
        fragmentShader: 'precision mediump float;varying vec2 vUv;uniform float uTime;uniform vec3 uCol;void main(){float dash=0.55+0.45*sin(vUv.x*48.0-uTime*2.0);float edge=sin(vUv.y*3.14159);gl_FragColor=vec4(uCol,dash*edge*0.42);}',
        transparent: true,
        depthWrite: false,
        side: 2
      });
      return { mesh: new Mesh(g, m), mat: m };
    };

    const r1 = makeRing(5.4, 0.045, 96, [0.145, 0.388, 0.922]);
    const r2 = makeRing(6.8, 0.035, 96, [0.486, 0.227, 0.929]);
    r1.mesh.position.z = -3.2;
    r2.mesh.position.z = -4.5;
    r1.mesh.rotation.x = 0.42;
    r2.mesh.rotation.x = -0.35;
    world.add(r1.mesh, r2.mesh);

    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
      const ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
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
      targetPulse *= 0.94;
      world.rotation.y = curRotY + Math.sin(t * 0.2) * 0.08;
      world.rotation.x = curRotX;
      r1.mesh.rotation.z = t * 0.14;
      r2.mesh.rotation.z = -t * 0.1;
      pMat.uniforms.uTime.value = t;
      pMat.uniforms.uPulse.value = targetPulse;
      r1.mat.uniforms.uTime.value = t;
      r2.mat.uniforms.uTime.value = t;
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
