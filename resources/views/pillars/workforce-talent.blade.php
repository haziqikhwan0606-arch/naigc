<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>NAIGC · AI Workforce &amp; Talent</title>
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
          <span class="at-logo-sub">3°09'N 101°42'E &bull; SYS//NODE.03 AI WORKFORCE &amp; TALENT</span>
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
      nodeId: '03',
      title: 'AI Workforce &amp; Talent',
      lead: 'A talent development and placement ecosystem to build, upskill and connect AI talent for industry, business and future jobs.',
      contactTrack: 'AI Academy & Workforce',
      tabs: [
        {
          label: '01 Purpose & Target',
          banner: 'To develop an AI-ready workforce, enhance professional capabilities and connect talent to real industry opportunities.',
          items: [
            { title: 'Students & Fresh Graduates', desc: 'Industry attachment & internship pathways' },
            { title: 'Working Professionals', desc: 'Role-based reskilling for future jobs' },
            { title: 'SMEs, Corporates & Govt', desc: 'Enterprise workforce transformation' },
            { title: 'Talent Seekers & Employers', desc: 'Direct job matching & vetted AI hiring' }
          ]
        },
        {
          label: '02 Key Activities',
          items: [
            { title: 'AI Skills Training & Upskilling', desc: 'Structured role-based capability building' },
            { title: 'Industry-Relevant Talent Dev', desc: 'Practical workflows aligned to market demand' },
            { title: 'Talent Matching & Placement', desc: 'Connecting certified talent to employers' },
            { title: 'Certification & Competency', desc: 'Skills assessment & verified readiness' },
            { title: 'Workforce Transformation & Internships', desc: 'Industry attachment & corporate reskilling' }
          ]
        },
        {
          label: '03 Services',
          items: [
            { title: 'Structured AI Upskilling', desc: 'Role-based & industry-specific AI courses' },
            { title: 'Certification & Skills Assessment', desc: 'Competency verification for employers' },
            { title: 'Talent Placement & Career Matching', desc: 'End-to-end hiring & placement services' },
            { title: 'Corporate Reskilling & Internships', desc: 'Industry attachment & transformation' }
          ]
        },
        {
          label: '04 Revenue & KPI',
          items: [
            { title: 'Training, Certification & Placement', desc: 'Assessment fees, placement & corporate contracts' },
            { title: 'Workforce Transformation Programmes', desc: 'Multi-cohort enterprise reskilling' },
            { tag: '15%', title: 'Workforce Revenue Mix', desc: 'Share of NAIGC multi-revenue portfolio' },
            { tag: 'KPI', title: '3,000+ Placed by Year 5', desc: '300+ (Y1) → 1,500+ (Y3) → 3,000+ (Y5) in projects/jobs' }
          ]
        }
      ]
    });
  </script>
</body>
</html>
