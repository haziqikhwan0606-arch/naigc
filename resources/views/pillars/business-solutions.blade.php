<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>NAIGC · AI Business Solutions</title>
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
          <span class="at-logo-sub">3°09'N 101°42'E &bull; SYS//NODE.04 AI BUSINESS SOLUTIONS</span>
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
      nodeId: '04',
      title: 'AI Business Solutions',
      lead: 'Practical and industry-focused AI solutions to help businesses improve productivity, automate operations and create new value.',
      contactTrack: 'AI Business & Enterprise Solutions',
      tabs: [
        {
          label: '01 Purpose & Target',
          banner: 'To enable businesses, especially SMEs, to adopt and apply AI solutions that increase efficiency, reduce cost and drive growth.',
          items: [
            { title: 'SMEs & Growing Businesses', desc: 'Modular AI to automate & cut costs' },
            { title: 'Corporations & Industry Players', desc: 'Operational optimisation at scale' },
            { title: 'Associations & Cooperatives', desc: 'Sector-wide AI adoption programmes' },
            { title: 'GLCs & Digital Transformers', desc: 'End-to-end advisory & integration' }
          ]
        },
        {
          label: '02 Key Activities',
          items: [
            { title: 'Business Process Automation', desc: 'Streamlining repetitive workflows' },
            { title: 'AI Solution Dev & Integration', desc: 'Customised & ready-to-use deployments' },
            { title: 'Productivity & Ops Optimisation', desc: 'Data analytics & business intelligence' },
            { title: 'Advisory, Training & Support', desc: 'Adoption training & ongoing upgrades' }
          ]
        },
        {
          label: '03 Services',
          items: [
            { title: 'Customised & Ready-to-Use AI', desc: 'Turnkey & bespoke business AI systems' },
            { title: 'Marketing, Sales & Engagement', desc: 'AI-assisted customer growth & support' },
            { title: 'Data Analytics & BI', desc: 'Actionable forecasting & operational dashboards' },
            { title: 'Managed Services & Change Mgmt', desc: 'Implementation, advisory & ongoing support' }
          ]
        },
        {
          label: '04 Revenue & KPI',
          items: [
            { title: 'Solution Licensing & Consulting', desc: 'Development, implementation & advisory fees' },
            { title: 'Managed Services (Subscription)', desc: 'Recurring SaaS, upgrades & support' },
            { tag: '15%', title: 'Business Revenue Mix', desc: 'Share of NAIGC multi-revenue portfolio' },
            { tag: 'KPI', title: '500+ Businesses by Year 5', desc: '50+ (Y1) → 250+ (Y3) → 500+ (Y5), ≥30% productivity gain' }
          ]
        }
      ]
    });
  </script>
</body>
</html>
