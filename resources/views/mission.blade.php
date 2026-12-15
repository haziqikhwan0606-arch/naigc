<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>NAIGC · Mission</title>
  <link rel="icon" href="./favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Space+Grotesk:wght@400;600;700&family=Space+Mono:wght@400;700&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="./build/assets/naigc-subpage.css?v=bust166">
</head>

<body>
  <canvas id="at-canvas"></canvas>
  <div class="at-vignette"></div>

  <div class="at-hud-layer">
    <header class="at-top-bar">
      <div class="at-top-left-cluster">
        <button class="at-nav-home-btn" id="at-btn-back-home" title="Back to Home (Esc)">
          <svg class="at-home-back-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
            stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>BACK TO HOME</span>
        </button>
        <a href="./index.html" class="at-logo-group">
          <div class="at-logo-brand">
            <img src="./build/assets/logo-XvVq9OjC.png" alt="NAIGC" class="at-logo-img">
            <span class="at-logo-title">NAIGC</span>
          </div>
          <span class="at-logo-sub">3°09'N 101°42'E &bull; SYS//PAGE.03 MISSION</span>
        </a>
      </div>
    </header>

    <div class="at-workspace" style="grid-template-columns:minmax(0, 900px);justify-content:center;">
      <div class="at-stage-wrap">
        <section class="at-stage-card" id="at-stage-card"></section>
      </div>
    </div>

  </div>

  <script type="module">
    import { initNaigc3DPage } from './build/assets/naigc-3d-page.js?v=bust166';
    initNaigc3DPage({
      modules: [
        {
          html: `
            <div class="at-vision-split">
              <div class="at-vision-bg-art" style="background-image:url('./build/assets/mission_ecosystem_bg.jpg');"></div>
              <div class="at-vision-copy">
                <div class="at-card-hero-head">
                  <h1 class="at-card-title">Inclusive &amp; Commercial AI</h1>
                </div>
                <div class="at-quote-banner">TO DEVELOP AN INCLUSIVE AND COMMERCIAL AI ECOSYSTEM THAT EMPOWERS PEOPLE, TRANSFORMS BUSINESSES AND CREATES NEW OPPORTUNITIES FOR MALAYSIA.</div>
              </div>
            </div>`
        }
      ]
    });
  </script>
</body>

</html>