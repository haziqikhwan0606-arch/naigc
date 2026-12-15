<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>NAIGC · AI Academy</title>
  <link rel="icon" href="../favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Space+Grotesk:wght@400;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../build/assets/naigc-subpage.css?v=bust183">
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
        var vw = window.innerWidth || 1440, vh = window.innerHeight || 900, isDesk = vw > 860;
        var destW = isDesk ? Math.min(716, (Math.min(1220, vw - 48) - 36) * 0.625) : Math.min(460, vw - 32);
        var destH = Math.min(560, Math.round(vh * 0.68));
        var destLeft = isDesk ? Math.max(24, (vw - Math.min(1220, vw - 48)) * 0.5) : (vw - destW) * 0.5;
        var w = document.createElement('div');
        w.id = 'naigc-arrival-wipe';
        w.style.cssText = 'position:fixed;inset:0;z-index:9999;pointer-events:none;background:radial-gradient(circle at 78% 24%, rgba(168,85,247,0.16), transparent 48%), radial-gradient(circle at 18% 82%, rgba(56,189,248,0.16), transparent 52%), #F0F5FC;opacity:1;transition:opacity 0.34s cubic-bezier(0.22, 1, 0.36, 1)';
        w.innerHTML = '<div style="position:fixed;left:' + destLeft.toFixed(1) + 'px;top:52%;width:' + destW.toFixed(1) + 'px;min-height:' + destH + 'px;padding:34px 36px;border-radius:24px;background:rgba(255,255,255,0.92);border:1px solid rgba(37,99,235,0.22);box-shadow:0 32px 80px -18px rgba(37,99,235,0.16),0 14px 36px -8px rgba(15,23,42,0.07);transform:translate3d(0,-50%,0);box-sizing:border-box;"><div style="height:3px;width:100%;border-radius:4px;background:linear-gradient(90deg,#2563EB,#7C3AED);margin-bottom:18px;"></div><h2 style="font-family:\'Plus Jakarta Sans\',sans-serif;font-size:clamp(1.65rem,2.9vw,2.4rem);font-weight:800;letter-spacing:-0.01em;line-height:1.15;margin:0 0 10px;background:linear-gradient(135deg,#0F172A 0%,#1D4ED8 60%,#7C3AED 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">' + (parsed.title || '') + '</h2><p style="font-family:\'Space Grotesk\',sans-serif;font-size:15px;color:#475569;margin:0 0 22px;line-height:1.55;">' + (parsed.desc || '') + '</p><div style="display:flex;gap:8px;margin-bottom:18px;opacity:0.45;"><span style="height:28px;width:110px;border-radius:999px;background:linear-gradient(135deg,#2563EB,#7C3AED);"></span><span style="height:28px;width:96px;border-radius:999px;background:rgba(37,99,235,0.12);"></span><span style="height:28px;width:82px;border-radius:999px;background:rgba(37,99,235,0.12);"></span></div><div style="height:68px;border-radius:14px;background:rgba(124,58,237,0.07);margin-bottom:14px;"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;opacity:0.55;"><div style="height:64px;border-radius:14px;background:rgba(37,99,235,0.06);"></div><div style="height:64px;border-radius:14px;background:rgba(37,99,235,0.06);"></div></div></div>';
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
          <span class="at-logo-sub">3°09'N 101°42'E &bull; SYS//NODE.01 AI ACADEMY</span>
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
    import { initPillarPage } from '../build/assets/naigc-pillar-page.js?v=bust183';
    initPillarPage({
      nodeId: '01',
      title: 'AI Academy',
      lead: 'The AI learning and talent development hub to build knowledge, skills and professional expertise for individuals, businesses and industries.',
      contactTrack: 'AI Academy & Workforce',
      tabs: [
        {
          label: '01 Purpose & Target',
          banner: 'To develop AI knowledge, skills and practical capabilities among individuals, professionals, businesses and organisations.',
          items: [
            { title: 'Students & Graduates', desc: 'Foundational & career-ready AI literacy' },
            { title: 'Working Professionals', desc: 'Applied upskilling & certification' },
            { title: 'SMEs & Corporations', desc: 'Customised enterprise AI training' },
            { title: 'Govt, Public Sector & Trainers', desc: 'Public-sector capability & Train-the-Trainer' }
          ]
        },
        {
          label: '02 Key Activities',
          items: [
            { title: 'AI Training & Learning Programmes', desc: 'Structured literacy to technical tracks' },
            { title: 'Professional Certification', desc: 'Skills development & micro-credentials' },
            { title: 'Corporate AI Training', desc: 'Tailored programmes for industry teams' },
            { title: 'Train-the-Trainer (TTT)', desc: 'Trainer development & accreditation' },
            { title: 'Industry-Based AI Courses', desc: 'Education, media, business & manufacturing' }
          ]
        },
        {
          label: '03 Services',
          items: [
            { title: 'AI Literacy & Foundation', desc: 'Accessible entry courses for all learners' },
            { title: 'Professional & Technical AI', desc: 'Hands-on applied engineering tracks' },
            { title: 'Industry Application Training', desc: 'Sector-specific AI workflows' },
            { title: 'Certification & Customised Training', desc: 'Micro-credentials & corporate delivery' }
          ]
        },
        {
          label: '04 Revenue & KPI',
          items: [
            { title: 'Training & Certification Fees', desc: 'Professional programmes & micro-credentials' },
            { title: 'Corporate & Institutional Contracts', desc: 'Large-scale training arrangements' },
            { tag: '20%', title: 'Education Revenue Mix', desc: 'Share of NAIGC multi-revenue portfolio' },
            { tag: 'KPI', title: '10,000+ Trained by Year 5', desc: '1,000+ (Y1) → 5,000+ (Y3) → 10,000+ (Y5)' }
          ]
        }
      ]
    });
  </script>
</body>
</html>
