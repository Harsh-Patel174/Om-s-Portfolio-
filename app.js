import {
  PROFILE,
  PROJECTS,
  EXPERIENCE,
  SKILLS,
  CERTIFICATIONS,
  WHEEL_CARDS,
} from "./data.js";

/* ================= 1. CROSSHAIR SWISS GRID ================= */
function renderCrosshairGrid() {
  const grid = document.getElementById("crosshairGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const w = grid.clientWidth;
  const h = grid.clientHeight;
  const cols = w < 640 ? 5 : 8;
  const rows = h < 720 ? 5 : 6;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const mark = document.createElement("span");
      mark.className = "crosshair-mark";
      mark.textContent = "+";
      const xPct = ((c + 0.5) / cols) * 100;
      const yPct = ((r + 0.5) / rows) * 100;
      mark.style.left = `${xPct}%`;
      mark.style.top = `${yPct}%`;
      grid.appendChild(mark);
    }
  }
}

/* ================= 2. KINETIC PORTFOLIO TITLE ECHO ================= */
function initKineticHeadline() {
  const echoMid = document.getElementById("echoMid");
  const echoBack = document.getElementById("echoBack");
  const solid = document.getElementById("solidTitle");
  const hero = document.getElementById("hero");
  if (!echoMid || !echoBack || !solid || !hero) return;

  let pointerX = 0;
  let pointerY = 0;
  let smoothX = 0;
  let smoothY = 0;

  hero.addEventListener("pointermove", (e) => {
    const rect = hero.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  hero.addEventListener("pointerleave", () => {
    pointerX = 0;
    pointerY = 0;
  });

  function tick(now) {
    const t = now * 0.0014;
    smoothX += (pointerX - smoothX) * 0.06;
    smoothY += (pointerY - smoothY) * 0.06;

    // Smooth figure-8 wave motion mimicking the reference video's echo sweep
    const waveX1 = Math.sin(t) * 20 + smoothX * 14;
    const waveY1 = Math.cos(t * 1.35) * 13 + smoothY * 10;
    const skew1 = Math.sin(t * 0.9) * 10;

    const waveX2 = Math.sin(t - 0.85) * 34 + smoothX * 22;
    const waveY2 = Math.cos((t - 0.85) * 1.35) * 19 + smoothY * 14;
    const skew2 = Math.sin((t - 0.85) * 0.9) * 14;

    const solidSkew = Math.sin(t * 0.65) * 2.5 - smoothX * 3;

    solid.style.transform = `skewX(${solidSkew.toFixed(2)}deg)`;
    echoMid.style.transform = `translate3d(${waveX1.toFixed(2)}px, ${waveY1.toFixed(2)}px, 0) skewX(${skew1.toFixed(2)}deg)`;
    echoBack.style.transform = `translate3d(${waveX2.toFixed(2)}px, ${waveY2.toFixed(2)}px, 0) skewX(${skew2.toFixed(2)}deg)`;

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ================= 3. BESPOKE CARD ARTWORK GENERATORS ================= */
function buildCardMarkup(card) {
  switch (card.theme) {
    case "portrait":
      return `
        <div class="card-inner theme-portrait">
          <img src="./assets/profile.jpg" alt="Jani Om Saudipbhai" class="portrait-bg" loading="eager" />
          <div class="portrait-scrim"></div>
          <div class="card-meta-top">
            <span>IND // AERO</span>
            <span>CGPA 8.5</span>
          </div>
          <div class="card-meta-bottom">
            <div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:18px;line-height:1;">JANI OM</div>
              <div style="font-family:var(--font-mono);font-size:9px;opacity:0.85;">B.TECH • 2027</div>
            </div>
            <span class="card-open-chip">PROFILE →</span>
          </div>
        </div>
      `;

    case "vermilion-emblem":
      return `
        <div class="card-inner theme-vermilion-emblem">
          <div class="card-meta-top">
            <span>EXP // 2026</span>
            <span>INTERNSHIP</span>
          </div>
          <svg viewBox="0 0 180 180" style="width:76%;margin:auto;display:block;" aria-hidden="true">
            <!-- Bold Black Rocket Nozzle + Shock Diamond Emblem -->
            <circle cx="90" cy="90" r="68" fill="none" stroke="#0E0E11" stroke-width="5"/>
            <path d="M90 26 L116 68 L104 68 L124 116 L90 96 L56 116 L76 68 L64 68 Z" fill="#0E0E11"/>
            <path d="M90 106 L104 130 L90 154 L76 130 Z" fill="#0E0E11"/>
            <circle cx="90" cy="72" r="9" fill="#EB4231"/>
          </svg>
          <div class="card-meta-bottom">
            <span style="font-family:var(--font-mono);font-size:9.5px;font-weight:700;">PRIME TOOLINGS</span>
            <span class="card-open-chip">INSPECT →</span>
          </div>
        </div>
      `;

    case "dark-cfd":
      return `
        <div class="card-inner theme-dark-cfd">
          <canvas class="cfd-vortex-canvas" width="240" height="320" aria-hidden="true"></canvas>
          <div class="card-meta-top">
            <span style="color:#38BDF8;">CFD // 01</span>
            <span>FLUENT</span>
          </div>
          <div class="card-meta-bottom">
            <div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:15px;">3D CHEVRON</div>
              <div style="font-family:var(--font-mono);font-size:9px;color:#94A3B8;">JET MIXING &amp; TURBULENCE</div>
            </div>
            <span class="card-open-chip">SOLVER →</span>
          </div>
        </div>
      `;

    case "light-blueprint":
      return `
        <div class="card-inner theme-light-blueprint">
          <div class="card-meta-top">
            <span>+ AAM</span>
            <span>CFD // CAD</span>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;margin:auto 0;">
            <span class="blueprint-hero-num">AAM</span>
            <span style="font-family:var(--font-mono);font-size:9px;color:var(--ink-muted);">AIR-TO-AIR MISSILE // DRAG &amp; FIN FLOW</span>
            <svg viewBox="0 0 180 86" style="width:100%;margin-top:6px;" aria-hidden="true">
              <!-- AAM Missile Airframe + Cruciform Fins CAD Wireframe -->
              <path d="M16 43 L44 33 L146 33 L156 43 L146 53 L44 53 Z" fill="none" stroke="#0F0F12" stroke-width="2"/>
              <path d="M72 33 L88 18 L104 33" fill="none" stroke="#EB4231" stroke-width="2"/>
              <path d="M72 53 L88 68 L104 53" fill="none" stroke="#EB4231" stroke-width="2"/>
              <path d="M132 33 L146 16 L154 33" fill="none" stroke="#0F0F12" stroke-width="1.8"/>
              <path d="M132 53 L146 70 L154 53" fill="none" stroke="#0F0F12" stroke-width="1.8"/>
              <line x1="6" y1="43" x2="174" y2="43" stroke="rgba(15,15,18,0.28)" stroke-width="1" stroke-dasharray="4 3"/>
            </svg>
          </div>
          <div class="card-meta-bottom">
            <span style="font-family:var(--font-mono);font-size:9px;">EXTERNAL FLOW</span>
            <span class="card-open-chip">INSPECT →</span>
          </div>
        </div>
      `;

    case "cream-poster":
      return `
        <div class="card-inner theme-cream-poster">
          <div class="card-meta-top">
            <span>BIO-INSPIRED</span>
            <span style="color:var(--red);">L/D OPT</span>
          </div>
          <svg viewBox="0 0 180 200" style="width:86%;margin:auto 0 auto auto;display:block;" aria-hidden="true">
            <!-- Seamless Morphing Airfoil Streamlines -->
            <path d="M18 68 Q88 32 162 84" fill="none" stroke="rgba(15,15,18,0.22)" stroke-width="1.4"/>
            <path d="M18 88 Q92 48 164 102" fill="none" stroke="rgba(15,15,18,0.45)" stroke-width="1.8"/>
            <path d="M16 112 C56 76 116 86 164 128 C122 122 68 124 16 112 Z" fill="#0F0F12"/>
            <path d="M116 98 Q144 108 164 136" fill="none" stroke="#EB4231" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M18 142 Q96 138 162 158" fill="none" stroke="rgba(15,15,18,0.28)" stroke-width="1.4" stroke-dasharray="5 4"/>
          </svg>
          <span class="vertical-poster-word">MORPHING</span>
          <div class="card-meta-bottom" style="justify-content:flex-end;">
            <span class="card-open-chip">AIRFOIL →</span>
          </div>
        </div>
      `;

    case "dark-mono":
      return `
        <div class="card-inner theme-dark-mono">
          <div class="card-meta-top">
            <span>PROPULSION</span>
            <span>NOZZLE CFD</span>
          </div>
          <svg viewBox="0 0 180 150" style="width:100%;margin:auto 0;" aria-hidden="true">
            <!-- Aerospike Engine Spike & Altitude-Compensating Exhaust Plume -->
            <path d="M20 40 L68 48 L156 75 L68 102 L20 110 Z" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.75)" stroke-width="1.6"/>
            <path d="M58 32 Q105 46 168 62" fill="none" stroke="#EB4231" stroke-width="2.4"/>
            <path d="M58 118 Q105 104 168 88" fill="none" stroke="#EB4231" stroke-width="2.4"/>
            <path d="M68 42 Q115 58 166 70" fill="none" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="4 3"/>
            <path d="M68 108 Q115 92 166 80" fill="none" stroke="#38BDF8" stroke-width="1.3" stroke-dasharray="4 3"/>
          </svg>
          <div class="card-meta-bottom">
            <div>
              <div style="font-family:var(--font-display);font-weight:800;font-size:14px;">AEROSPIKE</div>
              <div style="font-family:var(--font-mono);font-size:9px;color:#A1A1AA;">ALTITUDE COMPENSATING</div>
            </div>
            <span class="card-open-chip">PLUME →</span>
          </div>
        </div>
      `;

    case "accent-badge":
      return `
        <div class="card-inner theme-accent-badge">
          <div class="card-meta-top">
            <span>LICENSED</span>
            <span style="color:#A78BFA;">04 CERTS</span>
          </div>
          <div class="cert-stamp">
            <div style="font-family:var(--font-mono);font-size:9px;opacity:0.9;margin-bottom:4px;">DGCA CERTIFIED</div>
            <div style="font-family:var(--font-display);font-weight:800;font-size:18px;line-height:1.05;">REMOTE PILOT</div>
            <div style="font-family:var(--font-mono);font-size:9px;margin-top:8px;opacity:0.9;">CFD ID: 227748 • CORIZO</div>
          </div>
          <div class="card-meta-bottom">
            <span style="font-family:var(--font-mono);font-size:9px;color:#A1A1AA;">SMALL UAVs</span>
            <span class="card-open-chip">CERTS →</span>
          </div>
        </div>
      `;

    case "grid-spec":
      return `
        <div class="card-inner theme-grid-spec">
          <div class="card-meta-top">
            <span style="color:var(--red);">ARSENAL</span>
            <span>CAD / CFD</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;margin:auto 0;">
            <div style="font-family:var(--font-display);font-weight:800;font-size:15.5px;line-height:1.15;">SOLIDWORKS<br/>ANSYS FLUENT<br/>CFD-POST</div>
            <div style="font-family:var(--font-mono);font-size:9.5px;color:var(--ink-muted);">RDE • AEROSPIKE • CD NOZZLE</div>
          </div>
          <div class="card-meta-bottom">
            <span style="font-family:var(--font-mono);font-size:9px;">PYTHON • CFD-POST</span>
            <span class="card-open-chip">SKILLS →</span>
          </div>
        </div>
      `;

    default:
      return `<div class="card-inner">${card.label}</div>`;
  }
}

/* Animate the glowing CFD vortex canvas inside the Chevron Nozzle card */
function startCfdCanvasAnimations() {
  const canvases = document.querySelectorAll(".cfd-vortex-canvas");
  if (!canvases.length) return;

  function draw(now) {
    const t = now * 0.0018;
    canvases.forEach((canvas) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.48;

      // Radial Mach glow
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 98);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      grad.addColorStop(0.22, "rgba(56, 189, 248, 0.82)");
      grad.addColorStop(0.55, "rgba(37, 99, 235, 0.35)");
      grad.addColorStop(1, "rgba(8, 9, 13, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 98, 0, Math.PI * 2);
      ctx.fill();

      // Chevron lobe shock petals
      const lobes = 8;
      for (let i = 0; i < lobes; i++) {
        const ang = (i / lobes) * Math.PI * 2 + t * 0.35;
        const rInner = 24 + Math.sin(t * 2 + i) * 3;
        const rOuter = 74 + Math.cos(t * 1.6 + i) * 6;
        ctx.strokeStyle = i % 2 === 0 ? "rgba(125, 211, 252, 0.72)" : "rgba(59, 130, 246, 0.5)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * rInner, cy + Math.sin(ang) * rInner);
        ctx.quadraticCurveTo(
          cx + Math.cos(ang + 0.25) * (rOuter * 0.75),
          cy + Math.sin(ang + 0.25) * (rOuter * 0.75),
          cx + Math.cos(ang) * rOuter,
          cy + Math.sin(ang) * rOuter
        );
        ctx.stroke();
      }

      // Inner nozzle throat ring
      ctx.strokeStyle = "rgba(255,255,255,0.65)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.stroke();
    });

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ================= 4. RADIAL WHEEL CAROUSEL ENGINE ================= */
function initRadialWheel(onInspectCard) {
  const stage = document.getElementById("wheelStage");
  const track = document.getElementById("wheelTrack");
  const dialSvg = document.getElementById("dialSvg");
  const activeLabelEl = document.getElementById("activeCardLabel");
  const dialIndexEl = document.getElementById("dialIndex");
  const prevBtn = document.getElementById("prevCardBtn");
  const nextBtn = document.getElementById("nextCardBtn");
  const inspectBtn = document.getElementById("inspectActiveBtn");
  const toggleRotBtn = document.getElementById("navToggleBtn");
  const heroStage = document.getElementById("hero");

  const N = WHEEL_CARDS.length;
  const STEP_DEG = 21; // Angular spacing along the visible fan arc
  const TOTAL_SPAN = N * STEP_DEG;

  // Render card DOM nodes
  const cardEls = WHEEL_CARDS.map((card, idx) => {
    const el = document.createElement("article");
    el.className = "wheel-card";
    el.dataset.index = String(idx);
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", `${card.label} — click to focus or inspect`);
    el.innerHTML = buildCardMarkup(card);
    track.appendChild(el);
    return el;
  });

  startCfdCanvasAnimations();

  let wheelOffsetDeg = 0; // 0 means card 0 ("ME") is at top-center (12 o'clock)
  let targetSnapDeg = null;
  let velocity = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragLastX = 0;
  let dragMoved = false;
  let isHoveringCard = false;
  let autoRotateEnabled = true;
  let activeIndex = 0;

  function wrapAngle(deg) {
    let a = ((deg % TOTAL_SPAN) + TOTAL_SPAN) % TOTAL_SPAN;
    if (a > TOTAL_SPAN / 2) a -= TOTAL_SPAN;
    return a;
  }

  function getGeometry() {
    const vw = window.innerWidth;
    const vh = stage.clientHeight;
    const cardW = vw < 520 ? 156 : vw < 860 ? 184 : 216;
    const cardH = vw < 520 ? 216 : vw < 860 ? 254 : 292;
    const radius = vw < 520 ? 410 : vw < 860 ? 520 : 640;
    const pivotY = vh + radius - (vw < 520 ? 205 : vw < 860 ? 250 : 288);
    return { cardW, cardH, radius, pivotY };
  }

  function stepToIndex(idx) {
    const targetCardAngle = idx * STEP_DEG;
    // Find shortest delta to bring targetCardAngle to 0
    const currentWrapped = wrapAngle(wheelOffsetDeg + targetCardAngle);
    targetSnapDeg = wheelOffsetDeg - currentWrapped;
    velocity = 0;
  }

  function stepBy(deltaCards) {
    const nextIdx = (activeIndex + deltaCards + N) % N;
    stepToIndex(nextIdx);
  }

  // Click / Tap handling on cards
  cardEls.forEach((el, idx) => {
    el.addEventListener("mouseenter", () => {
      isHoveringCard = true;
    });
    el.addEventListener("mouseleave", () => {
      isHoveringCard = false;
    });
    el.addEventListener("click", () => {
      if (dragMoved) return;
      if (idx === activeIndex) {
        onInspectCard(idx);
      } else {
        stepToIndex(idx);
      }
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (idx === activeIndex) onInspectCard(idx);
        else stepToIndex(idx);
      }
    });
  });

  // Pointer drag-to-spin on wheelStage
  stage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    isDragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragLastX = e.clientX;
    targetSnapDeg = null;
    velocity = 0;
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragLastX;
    dragLastX = e.clientX;
    if (Math.abs(e.clientX - dragStartX) > 6) {
      dragMoved = true;
    }
    const degDelta = dx * 0.16;
    wheelOffsetDeg += degDelta;
    velocity = degDelta;
  });

  window.addEventListener("pointerup", () => {
    if (!isDragging) return;
    isDragging = false;
    setTimeout(() => {
      dragMoved = false;
    }, 40);
  });

  // Horizontal wheel / trackpad swipe on wheel stage
  stage.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        targetSnapDeg = null;
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        wheelOffsetDeg -= delta * 0.08;
      }
    },
    { passive: false }
  );

  prevBtn?.addEventListener("click", () => stepBy(-1));
  nextBtn?.addEventListener("click", () => stepBy(1));
  inspectBtn?.addEventListener("click", () => onInspectCard(activeIndex));

  toggleRotBtn?.addEventListener("click", () => {
    autoRotateEnabled = !autoRotateEnabled;
    heroStage.classList.toggle("wheel-paused", !autoRotateEnabled);
  });

  window.addEventListener("keydown", (e) => {
    const modalOpen = !document.getElementById("dossierModal")?.hidden;
    if (modalOpen) return;
    if (e.key === "ArrowLeft") stepBy(-1);
    if (e.key === "ArrowRight") stepBy(1);
  });

  let lastTime = performance.now();

  function renderFrame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const modalOpen = !document.getElementById("dossierModal")?.hidden;

    if (!isDragging) {
      if (targetSnapDeg !== null) {
        const diff = targetSnapDeg - wheelOffsetDeg;
        wheelOffsetDeg += diff * 0.14;
        if (Math.abs(diff) < 0.05) {
          wheelOffsetDeg = targetSnapDeg;
          targetSnapDeg = null;
        }
      } else if (Math.abs(velocity) > 0.02) {
        wheelOffsetDeg += velocity;
        velocity *= 0.92;
      } else if (autoRotateEnabled && !isHoveringCard && !modalOpen) {
        // Gentle continuous rotation matching the showcase video
        wheelOffsetDeg -= dt * 7.5;
      }
    }

    const { cardW, cardH, radius, pivotY } = getGeometry();
    const vh = stage.clientHeight;

    let closestIdx = 0;
    let minAbsAngle = Infinity;

    cardEls.forEach((el, idx) => {
      const thetaDeg = wrapAngle(wheelOffsetDeg + idx * STEP_DEG);
      const absTheta = Math.abs(thetaDeg);

      if (absTheta < minAbsAngle) {
        minAbsAngle = absTheta;
        closestIdx = idx;
      }

      const rad = (thetaDeg * Math.PI) / 180;
      const x = Math.sin(rad) * radius;
      const yFromPivot = Math.cos(rad) * radius;
      const cardCenterY = pivotY - yFromPivot;
      const bottomPx = vh - cardCenterY - cardH / 2;

      // Subtle scale & depth emphasis for centered card
      const focusBoost = Math.max(0, 1 - absTheta / 22);
      const scale = 0.94 + focusBoost * 0.08;
      const opacity = absTheta > 74 ? Math.max(0, 1 - (absTheta - 74) / 16) : 1;

      el.style.setProperty("--card-w", `${cardW}px`);
      el.style.setProperty("--card-h", `${cardH}px`);
      el.style.bottom = `${bottomPx.toFixed(1)}px`;
      el.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) rotate(${thetaDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.zIndex = String(Math.round(50 - absTheta));
      el.style.opacity = opacity.toFixed(3);
      el.style.pointerEvents = opacity < 0.15 ? "none" : "auto";
    });

    if (closestIdx !== activeIndex) {
      activeIndex = closestIdx;
    }

    cardEls.forEach((el, idx) => {
      el.classList.toggle("is-active", idx === activeIndex);
    });

    const activeCard = WHEEL_CARDS[activeIndex];
    if (activeLabelEl && activeCard) {
      activeLabelEl.textContent = activeCard.label;
    }
    if (dialIndexEl) {
      dialIndexEl.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
    }
    if (dialSvg) {
      dialSvg.style.transform = `rotate(${(wheelOffsetDeg * 0.85).toFixed(2)}deg)`;
    }

    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);

  return {
    stepToIndex,
    getActiveIndex: () => activeIndex,
  };
}

/* ================= 5. FULL DOSSIER RENDERING ================= */
function getProjectDiagramSvg(id) {
  switch (id) {
    case "chevron-nozzle":
      return `<svg viewBox="0 0 420 132" style="width:100%;height:100%;display:block;" aria-hidden="true">
        <defs>
          <linearGradient id="plumeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#EB4231" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#38BDF8" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="M24 34 L128 42 L152 28 L128 66 L152 104 L128 90 L24 98 Z" fill="rgba(255,255,255,0.08)" stroke="#E4E4E7" stroke-width="1.6"/>
        <path d="M136 44 L390 18 L390 114 L136 88 Z" fill="url(#plumeGrad)"/>
        <polygon points="150,66 184,52 218,66 184,80" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.8"/>
        <polygon points="218,66 250,55 282,66 250,77" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.55"/>
        <polygon points="282,66 312,58 342,66 312,74" fill="none" stroke="#fff" stroke-width="1.2" opacity="0.35"/>
        <text x="20" y="20" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9">CHEVRON SHEAR LAYER // MACH PLUME</text>
      </svg>`;

    case "aam-missile":
      return `<svg viewBox="0 0 420 132" style="width:100%;height:100%;display:block;" aria-hidden="true">
        <path d="M32 66 Q110 24 385 38" fill="none" stroke="#38BDF8" stroke-width="1.2" opacity="0.55"/>
        <path d="M32 66 Q110 108 385 94" fill="none" stroke="#38BDF8" stroke-width="1.2" opacity="0.55"/>
        <path d="M58 66 L104 52 L310 52 L322 66 L310 80 L104 80 Z" fill="#F4F4F5" stroke="#fff" stroke-width="1.4"/>
        <path d="M168 52 L192 28 L216 52" fill="rgba(235,66,49,0.35)" stroke="#EB4231" stroke-width="1.8"/>
        <path d="M168 80 L192 104 L216 80" fill="rgba(235,66,49,0.35)" stroke="#EB4231" stroke-width="1.8"/>
        <path d="M280 52 L306 26 L316 52" fill="none" stroke="#fff" stroke-width="1.5"/>
        <path d="M280 80 L306 106 L316 80" fill="none" stroke="#fff" stroke-width="1.5"/>
        <text x="20" y="20" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9">AAM MISSILE // EXTERNAL FLOW &amp; FIN AERODYNAMICS</text>
      </svg>`;

    case "aerospike-engine":
      return `<svg viewBox="0 0 420 132" style="width:100%;height:100%;display:block;" aria-hidden="true">
        <defs>
          <linearGradient id="spikePlume" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#EB4231" stop-opacity="0.9"/>
            <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.6"/>
            <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="M38 36 L112 44 L238 66 L112 88 L38 96 Z" fill="rgba(255,255,255,0.1)" stroke="#F4F4F5" stroke-width="1.6"/>
        <path d="M106 32 Q195 50 388 46 L388 86 Q195 82 106 100 L238 66 Z" fill="url(#spikePlume)"/>
        <path d="M106 32 Q195 50 380 48" fill="none" stroke="#EB4231" stroke-width="2"/>
        <path d="M106 100 Q195 82 380 84" fill="none" stroke="#EB4231" stroke-width="2"/>
        <text x="20" y="20" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9">AEROSPIKE ENGINE // ALTITUDE-COMPENSATING PLUME</text>
      </svg>`;

    case "morphing-wing":
      return `<svg viewBox="0 0 420 132" style="width:100%;height:100%;display:block;" aria-hidden="true">
        <!-- Dashed conventional hinged flap comparison -->
        <path d="M60 72 C130 42 220 48 270 60 L340 88" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <!-- Seamless morphing trailing edge -->
        <path d="M60 72 C130 42 230 48 346 94 C265 86 155 86 60 72 Z" fill="rgba(235,66,49,0.28)" stroke="#EB4231" stroke-width="2.2"/>
        <text x="20" y="20" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9">SEAMLESS MORPHING TE vs HINGED FLAP</text>
        <text x="240" y="114" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="9">IMPROVED L/D RATIO</text>
      </svg>`;

    default:
      return "";
  }
}

function renderFullDossier(onOpenProjectModal) {
  // Projects
  const projectsGrid = document.getElementById("projectsGrid");
  if (projectsGrid) {
    projectsGrid.innerHTML = PROJECTS.map(
      (p) => `
      <article class="project-card">
        <div>
          <div class="project-card-head">
            <span class="project-code">${p.code}</span>
            <span class="project-cat">${p.category}</span>
          </div>
          <h3 class="project-title" style="margin-top:8px;">${p.title}</h3>
        </div>
        <div class="project-diagram">${getProjectDiagramSvg(p.id)}</div>
        <ul class="project-bullets">
          ${p.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
        <div class="project-foot">
          <div class="tool-chips">
            ${p.tools.map((t) => `<span class="tool-chip">${t}</span>`).join("")}
          </div>
          <button class="inspect-link-btn" data-project-id="${p.id}">INSPECT →</button>
        </div>
      </article>
    `
    ).join("");

    projectsGrid.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-project-id");
        const cardIdx = WHEEL_CARDS.findIndex((c) => c.projectId === pid);
        if (cardIdx !== -1) onOpenProjectModal(cardIdx);
      });
    });
  }

  // Experience
  const expContainer = document.getElementById("experienceContainer");
  if (expContainer) {
    expContainer.innerHTML = `
      <div>
        <span class="exp-period">${EXPERIENCE.period}</span>
        <h3 class="exp-company">${EXPERIENCE.company}</h3>
        <div class="exp-role">${EXPERIENCE.role}</div>
        <ul class="exp-list">
          ${EXPERIENCE.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>
      <div class="exp-systems-panel">
        <span class="exp-panel-label">PROPULSION &amp; VEHICLE SYSTEMS STUDIED</span>
        <div class="systems-tag-grid">
          ${EXPERIENCE.systemsStudied.map((s) => `<span class="system-tag">${s}</span>`).join("")}
        </div>
        <span class="exp-panel-label" style="margin-top:8px;">ENGINEERING TOOLCHAIN</span>
        <div class="systems-tag-grid">
          ${EXPERIENCE.tools.map((t) => `<span class="system-tag" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.25);">${t}</span>`).join("")}
        </div>
      </div>
    `;
  }

  // Skills
  const skillsMatrix = document.getElementById("skillsMatrix");
  if (skillsMatrix) {
    skillsMatrix.innerHTML = SKILLS.map(
      (grp) => `
      <div class="skill-group-card">
        <h3 class="skill-group-title">${grp.group}</h3>
        <div class="skill-chip-wrap">
          ${grp.items.map((item) => `<span class="skill-chip">${item}</span>`).join("")}
        </div>
      </div>
    `
    ).join("");
  }

  // Certifications
  const certsCol = document.getElementById("certsColumn");
  if (certsCol) {
    certsCol.innerHTML = CERTIFICATIONS.map(
      (c, i) => `
      <div class="cert-card">
        <div>
          <h3 class="cert-title">${c.title}</h3>
          <div class="cert-meta">${c.issuer} • ${c.meta}</div>
        </div>
        <span class="cert-badge">CERT 0${i + 1}</span>
      </div>
    `
    ).join("");
  }
}

/* ================= 6. INTERACTIVE INSPECTOR MODAL ================= */
function initInspectorModal(wheelController) {
  const modal = document.getElementById("dossierModal");
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("modalCloseBtn");
  const prevBtn = document.getElementById("modalPrevBtn");
  const nextBtn = document.getElementById("modalNextBtn");
  const modalTag = document.getElementById("modalTag");
  const modalBody = document.getElementById("modalBody");

  let currentModalIdx = 0;

  function renderModalContent(idx) {
    currentModalIdx = (idx + WHEEL_CARDS.length) % WHEEL_CARDS.length;
    const card = WHEEL_CARDS[currentModalIdx];
    modalTag.textContent = `${String(currentModalIdx + 1).padStart(2, "0")} // ${card.label}`;

    if (card.targetType === "profile") {
      modalBody.innerHTML = `
        <div style="display:grid;grid-template-columns:160px 1fr;gap:20px;align-items:center;">
          <img src="./assets/profile.jpg" alt="${PROFILE.name}" style="width:160px;height:185px;object-fit:cover;object-position:top;border-radius:16px;border:1px solid var(--border);" />
          <div>
            <h2 class="modal-hero-title" id="modalTitle">${PROFILE.name}</h2>
            <p style="font-family:var(--font-mono);font-size:12px;color:var(--red);margin:6px 0 12px;">${PROFILE.education.degree} • ${PROFILE.education.university}</p>
            <p style="margin:0;line-height:1.6;color:var(--ink-muted);">${PROFILE.summary}</p>
          </div>
        </div>
        <div class="modal-metrics-row">
          <div class="stat-box"><span class="stat-label">CGPA</span><span class="stat-value">${PROFILE.education.cgpa}</span></div>
          <div class="stat-box"><span class="stat-label">GRADUATION</span><span class="stat-value">${PROFILE.education.expectedGraduation}</span></div>
          <div class="stat-box"><span class="stat-label">CONTACT</span><span class="stat-value" style="font-size:12.5px;">${PROFILE.email}</span></div>
        </div>
      `;
    } else if (card.targetType === "experience") {
      modalBody.innerHTML = `
        <h2 class="modal-hero-title" id="modalTitle">${EXPERIENCE.company} — ${EXPERIENCE.role}</h2>
        <div style="font-family:var(--font-mono);font-size:12px;color:var(--red);">${EXPERIENCE.period}</div>
        <ul class="project-bullets" style="color:var(--ink);">
          ${EXPERIENCE.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="modal-metrics-row">
          ${EXPERIENCE.systemsStudied
            .slice(0, 3)
            .map((s, i) => `<div class="stat-box"><span class="stat-label">SYSTEM 0${i + 1}</span><span class="stat-value" style="font-size:13.5px;">${s}</span></div>`)
            .join("")}
        </div>
      `;
    } else if (card.targetType === "project") {
      const p = PROJECTS.find((item) => item.id === card.projectId) || PROJECTS[0];
      const morphingControl =
        p.id === "morphing-wing"
          ? `
        <div class="modal-sim-box">
          <div class="sim-controls-row">
            <span style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.1em;color:#38BDF8;">INTERACTIVE TRAILING-EDGE CAMBER VISUALIZER</span>
            <span id="deflectionReadout" style="font-family:var(--font-mono);font-size:12px;font-weight:700;">DEFLECTION: 6° (SEAMLESS TE)</span>
          </div>
          <input type="range" min="0" max="50" value="6" class="sim-slider" id="morphSlider" aria-label="Morphing deflection angle from 0 to 50 degrees" />
          <svg viewBox="0 0 420 145" style="width:100%;height:138px;background:#090A0D;border-radius:10px;" id="morphSimSvg">
            <path id="hingedBaselinePath" d="M40 40 C120 14 210 20 245 28 L354.4 51.5" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" stroke-dasharray="4 4"/>
            <path id="morphAirfoilPath" d="M40 40 C120 14 215 20 354.4 51.5 C265 52 150 54 40 40 Z" fill="rgba(235,66,49,0.28)" stroke="#EB4231" stroke-width="2.4"/>
          </svg>
        </div>
      `
          : `<div class="project-diagram" style="height:160px;">${getProjectDiagramSvg(p.id)}</div>`;

      modalBody.innerHTML = `
        <h2 class="modal-hero-title" id="modalTitle">${p.title}</h2>
        ${morphingControl}
        <ul class="project-bullets" style="color:var(--ink);">
          ${p.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
        <div class="modal-metrics-row">
          ${p.metrics.map((m) => `<div class="stat-box"><span class="stat-label">${m.label}</span><span class="stat-value" style="font-size:13.5px;">${m.value}</span></div>`).join("")}
        </div>
      `;

      const slider = document.getElementById("morphSlider");
      const readout = document.getElementById("deflectionReadout");
      const airfoilPath = document.getElementById("morphAirfoilPath");
      const hingedPath = document.getElementById("hingedBaselinePath");
      if (slider && readout && airfoilPath) {
        const updateAirfoil = () => {
          const deg = Number(slider.value);
          const rad = (deg * Math.PI) / 180;
          const hingeX = 245;
          const baseY = 40;
          const flapLen = 110;
          const tipX = hingeX + flapLen * Math.cos(rad);
          const tipY = baseY + flapLen * Math.sin(rad);
          const lowerCtrlX = 245 + 15 * Math.cos(rad);
          const lowerCtrlY = 52 + flapLen * 0.42 * Math.sin(rad);

          readout.textContent = `DEFLECTION: ${deg}° (SEAMLESS TE)`;
          airfoilPath.setAttribute(
            "d",
            `M40 ${baseY} C120 14 215 ${20 + deg * 0.12} ${tipX.toFixed(1)} ${tipY.toFixed(1)} C${lowerCtrlX.toFixed(1)} ${lowerCtrlY.toFixed(1)} 150 54 40 ${baseY} Z`
          );
          if (hingedPath) {
            hingedPath.setAttribute(
              "d",
              `M40 ${baseY} C120 14 210 20 ${hingeX} 28 L${tipX.toFixed(1)} ${tipY.toFixed(1)}`
            );
          }
        };
        updateAirfoil();
        slider.addEventListener("input", updateAirfoil);
      }
    } else if (card.targetType === "certifications") {
      modalBody.innerHTML = `
        <h2 class="modal-hero-title" id="modalTitle">Certifications &amp; Licenses</h2>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${CERTIFICATIONS.map(
            (c) => `
            <div class="cert-card">
              <div>
                <h3 class="cert-title">${c.title}</h3>
                <div class="cert-meta">${c.issuer} • ${c.meta}</div>
              </div>
              <span class="cert-badge">VERIFIED</span>
            </div>
          `
          ).join("")}
        </div>
      `;
    } else {
      modalBody.innerHTML = `
        <h2 class="modal-hero-title" id="modalTitle">Technical Arsenal &amp; Operations</h2>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${SKILLS.map(
            (g) => `
            <div class="skill-group-card">
              <h3 class="skill-group-title">${g.group}</h3>
              <div class="skill-chip-wrap">${g.items.map((i) => `<span class="skill-chip">${i}</span>`).join("")}</div>
            </div>
          `
          ).join("")}
        </div>
      `;
    }
  }

  function openModal(idx) {
    renderModalContent(idx);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  backdrop?.addEventListener("click", closeModal);
  closeBtn?.addEventListener("click", closeModal);
  prevBtn?.addEventListener("click", () => {
    const nextIdx = (currentModalIdx - 1 + WHEEL_CARDS.length) % WHEEL_CARDS.length;
    wheelController.stepToIndex(nextIdx);
    renderModalContent(nextIdx);
  });
  nextBtn?.addEventListener("click", () => {
    const nextIdx = (currentModalIdx + 1) % WHEEL_CARDS.length;
    wheelController.stepToIndex(nextIdx);
    renderModalContent(nextIdx);
  });

  window.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") prevBtn?.click();
    if (e.key === "ArrowRight") nextBtn?.click();
  });

  return { openModal, closeModal };
}

/* ================= 7. UTILITIES & BOOTSTRAP ================= */
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function initScrollNavAndActions(openModal) {
  const nav = document.getElementById("floatingNav");
  const hero = document.getElementById("hero");

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      nav?.classList.toggle("visible", entry.intersectionRatio < 0.72);
    },
    { threshold: [0, 0.72, 1] }
  );
  if (hero) observer.observe(hero);

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  document.getElementById("printDossierBtn")?.addEventListener("click", () => {
    window.print();
  });

  document.getElementById("openResumeSummaryBtn")?.addEventListener("click", () => {
    const certIdx = WHEEL_CARDS.findIndex((c) => c.targetType === "certifications");
    openModal(certIdx !== -1 ? certIdx : 0);
  });
}

/* ================= 8. AERODYNAMIC CUSTOM CURSOR ================= */
function initCustomCursor() {
  const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!supportsFinePointer || reducedMotion) return;

  const cursor = document.getElementById("customCursor");
  const canvas = document.getElementById("cursorTrailCanvas");
  const labelEl = document.getElementById("cursorLabel");
  if (!cursor || !canvas) return;

  const dot = cursor.querySelector(".cursor-dot");
  const ring = cursor.querySelector(".cursor-ring");
  const ctx = canvas.getContext("2d");
  if (!dot || !ring || !ctx) return;

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let ringX = targetX;
  let ringY = targetY;
  let prevX = targetX;
  let prevY = targetY;
  let ringSpin = 0;
  let isVisible = false;

  const trail = [];
  const ripples = [];

  function updateCursorContext(target) {
    if (!(target instanceof Element)) return;
    cursor.classList.remove("is-hover", "is-card", "is-wheel", "has-label");

    const activeCard = target.closest(".wheel-card.is-active");
    const anyCard = target.closest(".wheel-card");
    const copyBtn = target.closest("[data-copy]");
    const interactive = target.closest("a, button, input, [role='button']");
    const wheelArea = target.closest("#wheelStage");

    let label = "";
    if (activeCard) {
      cursor.classList.add("is-card", "has-label");
      label = "INSPECT";
    } else if (anyCard) {
      cursor.classList.add("is-card", "has-label");
      label = "FOCUS";
    } else if (copyBtn) {
      cursor.classList.add("is-hover", "has-label");
      label = "COPY";
    } else if (interactive) {
      cursor.classList.add("is-hover");
    } else if (wheelArea) {
      cursor.classList.add("is-wheel", "has-label");
      label = "DRAG";
    }

    if (labelEl) labelEl.textContent = label;
  }

  window.addEventListener("pointermove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;

    if (!isVisible) {
      isVisible = true;
      ringX = targetX;
      ringY = targetY;
      prevX = targetX;
      prevY = targetY;
      document.body.classList.add("has-custom-cursor");
      cursor.classList.remove("is-hidden");
    }

    updateCursorContext(e.target);

    const dist = Math.hypot(targetX - prevX, targetY - prevY);
    if (dist > 3) {
      trail.push({
        x: targetX,
        y: targetY,
        life: 1,
      });
      if (trail.length > 22) trail.shift();
      prevX = targetX;
      prevY = targetY;
    }
  });

  window.addEventListener("pointerdown", (e) => {
    cursor.classList.add("is-down");
    ripples.push({
      x: e.clientX,
      y: e.clientY,
      radius: 8,
      alpha: 0.75,
    });
  });

  window.addEventListener("pointerup", () => {
    cursor.classList.remove("is-down");
  });

  document.addEventListener("mouseleave", () => {
    isVisible = false;
    cursor.classList.add("is-hidden");
  });

  function renderCursor(now) {
    // Smooth trailing spring
    const dx = targetX - ringX;
    const dy = targetY - ringY;
    ringX += dx * 0.18;
    ringY += dy * 0.18;

    const speed = Math.min(Math.hypot(dx, dy), 45);
    const angle = Math.atan2(dy, dx);
    const stretch = 1 + speed * 0.008;
    const squash = 1 - speed * 0.004;
    ringSpin = (now * 0.03) % 360;

    dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    ring.style.transform =
      `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) ` +
      `translate(-50%, -50%) ` +
      `rotate(${angle.toFixed(3)}rad) scale(${stretch.toFixed(3)}, ${squash.toFixed(3)}) ` +
      `rotate(${(-angle).toFixed(3)}rad) rotate(${ringSpin.toFixed(1)}deg)`;

    if (labelEl) {
      labelEl.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(20px, 20px)`;
    }

    // Draw aerodynamic slipstream trail & click shock-ripples
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    if (trail.length > 1) {
      for (let i = 1; i < trail.length; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const t = i / trail.length;
        ctx.strokeStyle = `rgba(235, 66, 49, ${(p1.life * t * 0.42).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, t * 2.4);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }
    }

    for (let i = trail.length - 1; i >= 0; i--) {
      trail[i].life -= 0.055;
      if (trail[i].life <= 0) trail.splice(i, 1);
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += 2.2;
      r.alpha -= 0.038;
      if (r.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(235, 66, 49, ${r.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    requestAnimationFrame(renderCursor);
  }

  requestAnimationFrame(renderCursor);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCrosshairGrid();
  window.addEventListener("resize", renderCrosshairGrid);
  initKineticHeadline();

  let modalApi = null;
  const wheelController = initRadialWheel((idx) => modalApi?.openModal(idx));
  modalApi = initInspectorModal(wheelController);
  renderFullDossier((idx) => {
    wheelController.stepToIndex(idx);
    modalApi.openModal(idx);
  });
  initScrollNavAndActions((idx) => modalApi.openModal(idx));
  initCustomCursor();
});
