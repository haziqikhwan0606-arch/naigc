<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>NAIGC · Contact</title>
  <link rel="icon" href="./favicon.ico">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Space+Grotesk:wght@400;600;700&family=Space+Mono:wght@400;700&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="./build/assets/naigc-subpage.css?v=bust165">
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
          <span class="at-logo-sub">3°09'N 101°42'E &bull; SYS//PAGE.04 CONTACT</span>
        </a>
      </div>
    </header>

    <div class="at-workspace">
      <aside class="at-left-console">
        <div class="at-console-header">EXPLORE // CONTACT</div>
        <ul class="at-console-menu">
          <li><button class="at-console-btn is-active" data-index="0">01. INQUIRY</button></li>
          <li><button class="at-console-btn" data-index="1">02. HUB &amp; TRACKS</button></li>
        </ul>
      </aside>
      <div class="at-stage-wrap">
        <section class="at-stage-card" id="at-stage-card"></section>
      </div>
    </div>

  </div>

  <script type="module">
    import { initNaigc3DPage } from './build/assets/naigc-3d-page.js?v=bust165';
    initNaigc3DPage({
      modules: [
        {
          html: `
            <h1 class="at-card-title">Connect with NAIGC</h1>
            <form class="at-form" id="naigc-contact-form">
              <div class="at-form-row">
                <div class="at-field"><label for="c-name">Name</label><input id="c-name" type="text" required placeholder="Your name" /></div>
                <div class="at-field"><label for="c-email">Email</label><input id="c-email" type="email" required placeholder="name@organisation.my" /></div>
              </div>
              <div class="at-field"><label for="c-track">Track</label>
                <select id="c-track">
                  <option>Industry Collaboration</option>
                  <option>Government Engagement</option>
                  <option>Ecosystem Partnership</option>
                  <option>AI Academy &amp; Workforce</option>
                  <option>AI Creative Studio</option>
                  <option>AI Business &amp; Enterprise Solutions</option>
                  <option>Entrepreneurship &amp; OPC</option>
                  <option>R&amp;D &amp; Future Tech</option>
                </select>
              </div>
              <div class="at-field"><label for="c-msg">Message</label><textarea id="c-msg" rows="3" required placeholder="Brief project or partnership inquiry..."></textarea></div>
              <div>
                <button type="submit" class="at-submit-btn">Send Inquiry</button>
                <p id="c-status" style="margin-top:10px;font-size:13px;color:#2563EB;font-weight:700;display:none;"></p>
              </div>
            </form>`
        },
        {
          html: `
            <div class="at-card-hero-head">
              <h1 class="at-card-title">Kuala Lumpur, Malaysia</h1>
            </div>
            <div class="at-hub-split">
              <div class="at-hub-info">
                <div class="at-hub-address-card">
                  <span class="num">HUB LOCATION</span>
                  <h3>KLEH / Menara Olympia</h3>
                  <p class="at-hub-address-lines">No. 8, Jalan Raja Chulan<br>50200 Kuala Lumpur, Malaysia</p>
                  <span class="at-hub-meta">13,000 sqft (Conceptual) &middot; 3&deg;09'N 101&deg;42'E</span>
                  <a class="at-map-link-btn" href="https://maps.google.com/?q=Menara+Olympia,+No.+8,+Jalan+Raja+Chulan,+50200+Kuala+Lumpur" target="_blank" rel="noopener noreferrer">Open in Google Maps &nearr;</a>
                </div>
              </div>
              <div class="at-hub-map-wrap">
                <iframe
                  class="at-hub-map-iframe"
                  title="Menara Olympia Google Map"
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=Menara+Olympia,+No.+8,+Jalan+Raja+Chulan,+50200+Kuala+Lumpur&t=&z=16&ie=UTF8&iwloc=&output=embed">
                </iframe>
              </div>
            </div>`
        }
      ],
      onRender(idx) {
        if (idx !== 0) return;
        const params = new URLSearchParams(window.location.search);
        const qTrack = params.get('track');
        const trackSel = document.getElementById('c-track');
        if (qTrack && trackSel) {
          const match = [...trackSel.options].find((o) => o.value === qTrack || o.text === qTrack);
          if (match) trackSel.value = match.value;
        }
        const form = document.getElementById('naigc-contact-form');
        if (!form) return;
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = document.getElementById('c-name').value.trim();
          const track = document.getElementById('c-track').value;
          const st = document.getElementById('c-status');
          st.textContent = 'Thank you, ' + name + '. Your "' + track + '" inquiry has been recorded.';
          st.style.display = 'block';
          form.reset();
        });
      }
    });
  </script>
</body>

</html>