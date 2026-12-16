<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>NAIGC · AI Creative Studio</title>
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
          <span class="at-logo-sub">3°09'N 101°42'E &bull; SYS//NODE.02 AI CREATIVE STUDIO</span>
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
      nodeId: '02',
      title: 'AI Creative Studio',
      lead: 'A next-generation media and content production hub combining AI technology and creative expertise for high-quality, cost-effective, scalable digital content.',
      contactTrack: 'AI Creative Studio',
      tabs: [
        {
          label: '01 Purpose & Target',
          banner: 'To create professional, impactful and AI-driven media content for education, business, branding, marketing and communication.',
          items: [
            { title: 'Businesses & SMEs', desc: 'Commercial branding & marketing content' },
            { title: 'Education & Training Providers', desc: 'Scalable learning & documentary media' },
            { title: 'Government & Public Sector', desc: 'National archive & public communication' },
            { title: 'Event Organisers & Creators', desc: 'Live streaming, virtual events & co-production' }
          ]
        },
        {
          label: '02 Key Activities',
          items: [
            { title: 'AI Video Production', desc: 'Corporate, educational & promotional videos' },
            { title: 'AI Content Creation', desc: 'Script, voice, image & subtitle generation' },
            { title: 'AI Animation & Digital Assets', desc: '3D characters, motion & visual assets' },
            { title: 'Live Streaming & Virtual Events', desc: 'Virtual studio & green screen production' },
            { title: 'Editing & Localisation', desc: 'Repackaging, branding & post-production' }
          ]
        },
        {
          label: '03 Services',
          items: [
            { title: 'AI Video & Content Production', desc: 'End-to-end corporate, edu & promo media' },
            { title: 'Virtual Studio & Green Screen', desc: 'Hybrid physical-digital production suites' },
            { title: 'Live Streaming & Post-Production', desc: 'Virtual event broadcast, editing & branding' },
            { title: 'AI Content Creation Training', desc: 'Upskilling teams on digital AI media tools' }
          ]
        },
        {
          label: '04 Revenue & KPI',
          items: [
            { title: 'Media, Events & Branding Fees', desc: 'Video production, live streaming & marketing' },
            { title: 'Studio Rental & Edu Content', desc: 'Production packages & training media' },
            { tag: '15%', title: 'Creative Revenue Mix', desc: 'Share of NAIGC multi-revenue portfolio' },
            { tag: 'KPI', title: '1,000+ Productions by Y5', desc: '100+ (Y1) → 500+ (Y3) → 1,000+ (Y5), ≥70% utilisation' }
          ]
        }
      ]
    });
  </script>
</body>
</html>
