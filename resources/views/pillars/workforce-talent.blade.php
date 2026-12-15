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
  <link rel="stylesheet" href="../build/assets/naigc-subpage.css?v=bust182">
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
    import { initPillarPage } from '../build/assets/naigc-pillar-page.js?v=bust182';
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
