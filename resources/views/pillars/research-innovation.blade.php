<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>NAIGC · AI Research &amp; Innovation</title>
  <link rel="icon" href="../favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Space+Grotesk:wght@400;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../build/assets/naigc-subpage.css?v=bust247">
</head>
<body>
  <script>
    (function () {
      try {
        var raw = sessionStorage.getItem('naigc_warp_handoff');
        if (!raw) return;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var parsed = JSON.parse(raw);
        if (!parsed || (Date.now() - (parsed.ts || 0)) >= 4500) return;
        sessionStorage.removeItem('naigc_warp_handoff');
        window.__naigcEarlyHandoff = parsed;
        document.body.classList.add('naigc-arrival-pending');
        var w = document.createElement('div');
        w.id = 'naigc-arrival-wipe';
        w.style.cssText = 'position:fixed;inset:0;z-index:9999;pointer-events:none;background:radial-gradient(circle at 50% 50%, #1b3164 0%, #162252 55%, #0D153A 100%);opacity:1';
        var sym = document.createElement('div');
        sym.id = 'naigc-arrival-symbol';
        sym.style.cssText = 'position:fixed;left:50%;top:50%;width:500px;height:500px;margin:-250px 0 0 -250px;border-radius:130px;background:linear-gradient(135deg,rgba(27,49,100,0.94),rgba(40,35,93,0.94));border:15px solid rgba(125,211,252,0.45);box-shadow:0 0 160px rgba(56,189,248,0.22);display:flex;align-items:center;justify-content:center;color:#67E8F9;box-sizing:border-box;transform:translate3d(0,0,0) scale(1);opacity:1';
        sym.innerHTML = parsed.iconHtml || '';
        var svg = sym.querySelector('svg');
        if (svg) { svg.style.width = '240px'; svg.style.height = '240px'; svg.setAttribute('shape-rendering', 'geometricPrecision'); }
        w.appendChild(sym);
        document.body.appendChild(w);
      } catch (e) {}
    })();
  </script>
<canvas id="at-canvas"></canvas>
  <div class="at-vignette"></div>

  <div class="at-hud-layer">
    <header class="at-top-bar">
      <div class="at-top-left-cluster">
        <button class="at-nav-home-btn" id="at-btn-back-home" title="Back to Home (Esc)">
          <svg class="at-home-back-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          <span>BACK TO HOME</span>
        </button>
        <a href="../index.html" class="at-logo-group">
          <div class="at-logo-brand">
            <img src="../build/assets/logo-XvVq9OjC.png" alt="NAIGC" class="at-logo-img">
            <span class="at-logo-title">NAIGC</span>
          </div>
          <span class="at-logo-sub">3°09'N 101°42'E &bull; SYS//NODE.07 RESEARCH &amp; INNOVATION</span>
        </a>
      </div>
    </header>

    <div class="at-pillar-workspace">
      <div class="at-stage-wrap">
        <section class="at-stage-card" id="at-stage-card"></section>
      </div>
      <div class="at-pillar-mascot-slot" id="at-pillar-mascot-slot"></div>
    </div>
    <div style="display:none">
      <button class="at-console-btn" data-index="0"></button>
      <button class="at-console-btn" data-index="1"></button>
      <button class="at-console-btn" data-index="2"></button>
      <button class="at-console-btn" data-index="3"></button>
    </div>
  </div>

  <script type="module">
    import { initPillarPage } from '../build/assets/naigc-pillar-page.js?v=bust247';
    initPillarPage({
      nodeId: '07',
      title: 'Research &amp; Innovation',
      lead: 'A research and innovation ecosystem to develop next-generation AI solutions, localise technologies and drive high-impact applications for Malaysia’s priorities.',
      contactTrack: 'R&D & Future Tech',
      tabs: [
        {
          label: '01 Purpose & Target',
          banner: 'To advance AI research, foster innovation and translate research outcomes into practical solutions, products and commercial value.',
          items: [
            { title: 'Universities & Research Inst.', desc: 'Industry-academia joint AI R&D' },
            { title: 'Govt & Public Agencies', desc: 'Priority national AI applications' },
            { title: 'Corporate R&D & Startups', desc: 'POCs, pilots & tech localisation' },
            { title: 'Researchers & Innovators', desc: 'Shared AI lab & computing resources' }
          ]
        },
        {
          label: '02 Key Activities',
          items: [
            { title: 'AI R&D & Applied Research', desc: 'Translating research into real products' },
            { title: 'POC & Pilot Projects', desc: 'Rapid solution prototyping & validation' },
            { title: 'Technology Localisation', desc: 'Adapting AI to Malaysian context & needs' },
            { title: 'IP, Patents & Collaboration', desc: 'Publications, IP mgmt & agency synergy' }
          ]
        },
        {
          label: '03 Services',
          items: [
            { title: 'Contract Research & Co-R&D', desc: 'Dedicated applied AI research sprints' },
            { title: 'Prototyping & Proof of Concept', desc: 'Validation before full-scale rollout' },
            { title: 'IP, Patent & Commercialisation', desc: 'Protecting & licensing local innovations' },
            { title: 'AI Research Lab & Advisory', desc: 'Shared compute & R&D consultancy' }
          ]
        },
        {
          label: '04 Revenue & KPI',
          items: [
            { title: 'Contract R&D & POC Dev', desc: 'Sponsored research & prototype projects' },
            { title: 'IP Licensing, Grants & Co-Funding', desc: 'Commercialisation & innovation challenges' },
            { tag: '10%', title: 'Research Revenue Mix', desc: 'Share of NAIGC multi-revenue portfolio' },
            { tag: 'KPI', title: '80+ R&D Projects by Year 5', desc: '10+ (Y1) → 40+ (Y3) → 80+ (Y5), 25+ IPs commercialised' }
          ]
        }
      ]
    });
  </script>
</body>
</html>
