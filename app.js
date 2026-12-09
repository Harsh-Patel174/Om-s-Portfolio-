import {
  PROFILE,
  PROJECTS,
  PROJECT_VIDEOS,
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

    const amp = Math.min(1, Math.max(0.42, window.innerWidth / 960));

    // Smooth figure-8 wave motion mimicking the reference video's echo sweep
    const waveX1 = (Math.sin(t) * 20 + smoothX * 14) * amp;
    const waveY1 = (Math.cos(t * 1.35) * 13 + smoothY * 10) * amp;
    const skew1 = Math.sin(t * 0.9) * 10 * amp;

    const waveX2 = (Math.sin(t - 0.85) * 34 + smoothX * 22) * amp;
    const waveY2 = (Math.cos((t - 0.85) * 1.35) * 19 + smoothY * 14) * amp;
    const skew2 = Math.sin((t - 0.85) * 0.9) * 14 * amp;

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
          <img src="./assets/industrial-experience.jpg" alt="Industrial Experience and Internships" class="exp-card-bg" loading="eager" />
          <div class="card-meta-top">
            <span>EXP // 2026</span>
            <span>INTERNSHIP</span>
          </div>
          <div class="card-meta-bottom">
            <span style="font-family:var(--font-mono);font-size:9px;font-weight:700;">PRIME TOOLINGS</span>
            <span class="card-open-chip">INSPECT →</span>
          </div>
        </div>
      `;

    case "dark-cfd":
      return `
        <div class="card-inner theme-dark-cfd">
          <img src="./assets/chevron-nozzle.jpg" alt="3D Chevron Nozzle CFD Flow" class="cfd-card-bg" loading="eager" />
          <div class="cfd-card-scrim"></div>
          <div class="card-meta-top">
            <span style="color:#38BDF8;">CFD // 03</span>
            <span>FLUENT</span>
          </div>
          <div class="card-meta-bottom">
            <div style="min-width:0;">
              <div style="font-family:var(--font-display);font-weight:800;font-size:14.5px;line-height:1.05;">3D CHEVRON</div>
              <div style="font-family:var(--font-mono);font-size:8.5px;color:#94A3B8;margin-top:2px;">JET MIXING</div>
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
          <div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;margin-top:6px;z-index:2;">
            <span class="blueprint-hero-num">AAM</span>
            <span style="font-family:var(--font-mono);font-size:8.5px;color:var(--ink-muted);">AIR-TO-AIR MISSILE // DRAG &amp; FIN FLOW</span>
          </div>
          <div style="position:relative;flex:1;min-height:0;width:100%;overflow:hidden;margin:4px 0;">
            <img src="./assets/aam-missile.jpg" alt="AAM Missile Aerodynamic Flow" class="aam-card-img" style="width:116%;max-width:none;margin-left:-8%;margin-top:-22%;display:block;" loading="eager" />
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
          <img src="./assets/morphing-wing.jpg" alt="Seamless Morphing Trailing Edge Wing" class="morph-card-img" loading="eager" />
          <span class="vertical-poster-word">MORPHING</span>
          <div class="card-meta-bottom" style="justify-content:flex-end;">
            <span class="card-open-chip">AIRFOIL →</span>
          </div>
        </div>
      `;

    case "dark-mono":
      return `
        <div class="card-inner theme-dark-mono">
          <img src="./assets/aerospike-engine.jpg" alt="Aerospike Nozzle Exhaust Plume" class="aerospike-card-bg" loading="eager" />
          <div class="aerospike-card-scrim"></div>
          <div class="card-meta-top">
            <span>PROPULSION</span>
            <span>NOZZLE CFD</span>
          </div>
          <div class="card-meta-bottom">
            <div style="min-width:0;">
              <div style="font-family:var(--font-display);font-weight:800;font-size:clamp(11px,3vw,14px);line-height:1.05;">AEROSPIKE</div>
              <div style="font-family:var(--font-mono);font-size:8px;color:#A1A1AA;">ALTITUDE COMPENSATING</div>
            </div>
            <span class="card-open-chip">PLUME →</span>
          </div>
        </div>
      `;

    case "accent-badge":
      return `
        <div class="card-inner theme-accent-badge">
          <img src="./assets/certifications-crest.jpg" alt="Certifications and Licence Crest" class="cert-card-bg" loading="eager" />
          <div class="card-meta-top">
            <span>LICENSED</span>
            <span style="color:var(--red);">04 CERTS</span>
          </div>
          <div class="card-meta-bottom">
            <span style="font-family:var(--font-mono);font-size:8.5px;color:var(--ink-muted);">DGCA • CFD • UAV</span>
            <span class="card-open-chip">CERTS →</span>
          </div>
        </div>
      `;

    case "grid-spec":
      return `
        <div class="card-inner theme-grid-spec">
          <img src="./assets/technical-skills.jpg" alt="Technical Skills" class="skills-card-bg" loading="eager" />
          <div class="card-meta-top">
            <span style="color:var(--red);">ARSENAL</span>
            <span>CAD / CFD</span>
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
    const cardW = vw < 430 ? 166 : vw < 680 ? 178 : vw < 860 ? 184 : 216;
    const cardH = vw < 430 ? 230 : vw < 680 ? 244 : vw < 860 ? 254 : 292;
    const radius = vw < 430 ? 340 : vw < 680 ? 420 : vw < 860 ? 520 : 640;
    const targetBottom = vw < 680 ? 132 : 160;
    const pivotY = vh - targetBottom - cardH / 2 + radius;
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
    const sensitivity = window.innerWidth < 680 ? 0.24 : 0.16;
    const degDelta = dx * sensitivity;
    wheelOffsetDeg += degDelta;
    velocity = degDelta;
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    setTimeout(() => {
      dragMoved = false;
    }, 40);
  };
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);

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
      return `<div style="position:relative;width:100%;background:#08090D;">
        <img src="./assets/chevron-nozzle.jpg" alt="3D Chevron Nozzle CFD Flow" />
      </div>`;

    case "aam-missile":
      return `<div style="position:relative;width:100%;background:#F5F6F7;">
        <img src="./assets/aam-missile.jpg" alt="AAM Missile Aerodynamic Flow" />
      </div>`;

    case "aerospike-engine":
      return `<div style="position:relative;width:100%;background:#090A0D;">
        <img src="./assets/aerospike-engine.jpg" alt="Aerospike Nozzle Exhaust Plume" />
      </div>`;

    case "morphing-wing":
      return `<div style="position:relative;width:100%;background:#F3EFE5;">
        <img src="./assets/morphing-wing.jpg" alt="Seamless Morphing Trailing Edge Wing" />
      </div>`;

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
        <div class="project-diagram${p.id === "chevron-nozzle" || p.id === "aam-missile" || p.id === "morphing-wing" || p.id === "aerospike-engine" ? " is-image" : ""}">${getProjectDiagramSvg(p.id)}</div>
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

  // Project Videos (5 slots)
  const videosGrid = document.getElementById("videosGrid");
  if (videosGrid) {
    videosGrid.innerHTML = PROJECT_VIDEOS.map((v) => {
      let mediaHtml = "";
      if (v.videoUrl) {
        const isEmbed = /youtube\.com\/embed|player\.vimeo\.com/i.test(v.videoUrl);
        if (isEmbed) {
          mediaHtml = `<iframe src="${v.videoUrl}" title="${v.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        } else {
          const posterAttr = v.poster ? ` poster="${v.poster}"` : "";
          mediaHtml = `<video src="${v.videoUrl}"${posterAttr} autoplay muted loop playsinline disablepictureinpicture preload="auto"></video>`;
        }
      } else {
        mediaHtml = `
          <div class="video-placeholder">
            <div class="video-play-reticle" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
            <span class="video-placeholder-label">${v.code} // VIDEO SLOT READY</span>
          </div>
        `;
      }

      return `
        <article class="video-card">
          <div class="video-stage">${mediaHtml}</div>
          <div>
            <h3 class="video-title">${v.title}</h3>
            <p class="video-desc" style="margin-top:6px;">${v.description}</p>
          </div>
        </article>
      `;
    }).join("");

    videosGrid.querySelectorAll("video").forEach((vid) => {
      vid.muted = true;
      vid.loop = true;
      vid.play().catch(() => {});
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
    certsCol.innerHTML = CERTIFICATIONS.map((c, i) => {
      const inner = `
        <div>
          <h3 class="cert-title">${c.title}</h3>
          <div class="cert-meta">${c.issuer} • ${c.meta}</div>
        </div>
        <span class="cert-badge">CERT 0${i + 1}${c.pdf ? " • PDF" : ""}</span>
      `;
      return c.pdf
        ? `<button type="button" class="cert-card cert-card--link" data-pdf="${c.pdf}" data-pdf-title="${c.title}" data-pdf-issuer="${c.issuer}" title="View ${c.title} PDF">${inner}</button>`
        : `<div class="cert-card">${inner}</div>`;
    }).join("");
  }
}

/* ================= 6. INTERACTIVE INSPECTOR MODAL ================= */
const MODAL_GALLERIES = {
  "aam-missile": [
    { src: "./assets/aam-cad.jpg", alt: "AAM Missile 3D SOLIDWORKS CAD Model", label: "01 / 3D CAD MODEL", unit: "SOLIDWORKS", bg: "#F4F5F7" },
    { src: "./assets/aam-velocity.png", alt: "AAM Missile Velocity Contour", label: "02 / VELOCITY CONTOUR", unit: "[m s^-1]", bg: "#DCE6F2" },
    { src: "./assets/aam-pressure.png", alt: "AAM Missile Pressure Contour", label: "03 / PRESSURE CONTOUR", unit: "[Pa]", bg: "#DCE6F2" },
    { src: "./assets/aam-density.png", alt: "AAM Missile Density Contour", label: "04 / DENSITY CONTOUR", unit: "[kg m^-3]", bg: "#DCE6F2" },
  ],
  "aerospike-engine": [
    { src: "./assets/aerospike-cad.jpg", alt: "Aerospike Engine 3D SOLIDWORKS CAD Model", label: "01 / 3D CAD MODEL", unit: "SOLIDWORKS", bg: "#F4F5F7" },
    { src: "./assets/aerospike-pressure.png", alt: "Aerospike Pressure Contour", label: "02 / PRESSURE CONTOUR", unit: "[Pa]", bg: "#9E1605" },
    { src: "./assets/aerospike-velocity.jpg", alt: "Aerospike Velocity Contour", label: "03 / VELOCITY CONTOUR", unit: "[m s^-1]", bg: "#2B0C45" },
    { src: "./assets/aerospike-tke.jpg", alt: "Aerospike Turbulence Kinetic Energy Contour", label: "04 / TURBULENCE KE", unit: "[m^2 s^-2]", bg: "#2B0C45" },
  ],
  "chevron-nozzle": [
    { src: "./assets/chevron-cad.jpg", alt: "Chevron Nozzle Dimensioned 3D SOLIDWORKS CAD Model", label: "01 / 3D CAD DIMENSIONS", unit: "SOLIDWORKS", bg: "#DCE3EC" },
    { src: "./assets/chevron-acoustic.jpg", alt: "Chevron Nozzle Acoustic Power Level Contour", label: "02 / ACOUSTIC POWER", unit: "[dB]", bg: "#2D2E30" },
    { src: "./assets/chevron-pressure.jpg", alt: "Chevron Nozzle Pressure Contour", label: "03 / PRESSURE CONTOUR", unit: "[Pa]", bg: "#64E338" },
    { src: "./assets/chevron-tke.jpg", alt: "Chevron Nozzle Turbulence Kinetic Energy Contour", label: "04 / TURBULENCE KE", unit: "[m^2 s^-2]", bg: "#2B0C45" },
    { src: "./assets/chevron-velocity.jpg", alt: "Chevron Nozzle Velocity Contour", label: "05 / VELOCITY CONTOUR", unit: "[m s^-1]", bg: "#D4480B" },
  ],
  "morphing-wing": [
    { src: "./assets/morphing-cad.jpg", alt: "Seamless Morphing Wing 3D SOLIDWORKS CAD Model", label: "01 / 3D CAD MODEL", unit: "SOLIDWORKS", bg: "#FFFFFF" },
    { src: "./assets/morphing-ld-chart.png", alt: "L/D Ratio vs Deflection Angle Comparison Chart", label: "02 / L/D VS DEFLECTION", unit: "0°–50°", bg: "#FFFFFF" },
    { src: "./assets/morphing-wss.jpg", alt: "Morphing Wing 3D Wall Shear Stress Contour", label: "03 / WALL SHEAR STRESS", unit: "[Pa]", bg: "#3B3B3D" },
    { src: "./assets/morphing-tke.jpg", alt: "Morphing Wing Turbulent Kinetic Energy Contour", label: "04 / TURBULENT KE", unit: "[m^2/s^2]", bg: "#0416F2" },
    { src: "./assets/morphing-velocity.jpg", alt: "Morphing Wing Velocity Magnitude Contour", label: "05 / VELOCITY MAGNITUDE", unit: "[m/s]", bg: "#B35811" },
    { src: "./assets/morphing-pressure.jpg", alt: "Morphing Wing Static Pressure Contour", label: "06 / STATIC PRESSURE", unit: "[Pa]", bg: "#5FD723" },
  ],
};

function renderModalGallery(items) {
  return `
    <div class="modal-gallery-wrap">
      <div class="modal-gallery-header">
        <span>ANSYS FLUENT CFD CONTOURS &amp; RESULTS</span>
        <span style="color:var(--red);">SCROLL HORIZONTALLY →</span>
      </div>
      <div class="modal-gallery-scroll">
        ${items
          .map(
            (item) => `
          <div class="modal-gallery-item">
            <img src="${item.src}" alt="${item.alt}" style="background:${item.bg};" />
            <div class="modal-gallery-caption"><span>${item.label}</span><span>${item.unit}</span></div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;
}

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
        <div class="modal-profile-grid">
          <img src="./assets/profile.jpg" alt="${PROFILE.name}" class="modal-profile-photo" />
          <div>
            <h2 class="modal-hero-title" id="modalTitle">${PROFILE.name}</h2>
            <p style="font-family:var(--font-mono);font-size:12px;color:var(--red);margin:6px 0 12px;">${PROFILE.education.degree} • ${PROFILE.education.university}</p>
            <p style="margin:0;line-height:1.6;color:var(--ink-muted);">${PROFILE.summary}</p>
          </div>
        </div>
        <div class="modal-metrics-row">
          <div class="stat-box"><span class="stat-label">CGPA</span><span class="stat-value">${PROFILE.education.cgpa}</span></div>
          <div class="stat-box"><span class="stat-label">GRADUATION</span><span class="stat-value">${PROFILE.education.expectedGraduation}</span></div>
          <a href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="stat-box" style="text-decoration:none;">
            <span class="stat-label">LINKEDIN</span>
            <span class="stat-value" style="font-size:12.5px;">om-jani7 ↗</span>
          </a>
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
        ${renderModalGallery(MODAL_GALLERIES["morphing-wing"])}
      `
          : MODAL_GALLERIES[p.id]
            ? renderModalGallery(MODAL_GALLERIES[p.id])
            : `<div class="project-diagram is-image">${getProjectDiagramSvg(p.id)}</div>`;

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
          ${CERTIFICATIONS.map((c) => {
            const inner = `
              <div>
                <h3 class="cert-title">${c.title}</h3>
                <div class="cert-meta">${c.issuer} • ${c.meta}</div>
              </div>
              <span class="cert-badge">${c.pdf ? "VIEW PDF" : "VERIFIED"}</span>
            `;
            return c.pdf
              ? `<button type="button" class="cert-card cert-card--link" data-pdf="${c.pdf}" data-pdf-title="${c.title}" data-pdf-issuer="${c.issuer}" title="View ${c.title} PDF">${inner}</button>`
              : `<div class="cert-card">${inner}</div>`;
          }).join("")}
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
    const pdfModal = document.getElementById("pdfModal");
    if (pdfModal && !pdfModal.hidden) return;
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") prevBtn?.click();
    if (e.key === "ArrowRight") nextBtn?.click();
  });

  return { openModal, closeModal };
}

function initPdfModal() {
  const pdfModal = document.getElementById("pdfModal");
  const backdrop = document.getElementById("pdfModalBackdrop");
  const closeBtn = document.getElementById("pdfModalCloseBtn");
  const tagEl = document.getElementById("pdfModalTag");
  const titleEl = document.getElementById("pdfModalTitle");
  const downloadBtn = document.getElementById("pdfDownloadBtn");
  const frame = document.getElementById("pdfViewerFrame");
  if (!pdfModal || !frame) return;

  function openPdfModal(src, title, issuer) {
    if (titleEl) titleEl.textContent = title || "Certificate PDF";
    if (tagEl) tagEl.textContent = issuer ? `${issuer.toUpperCase()} // PDF` : "CERTIFICATE // PDF";
    if (downloadBtn) {
      downloadBtn.href = src;
      const safeName = (title || "certificate").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      downloadBtn.setAttribute("download", `${safeName}.pdf`);
    }
    frame.src = `${src}#view=FitH`;
    pdfModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closePdfModal() {
    pdfModal.hidden = true;
    frame.src = "about:blank";
    const dossierModal = document.getElementById("dossierModal");
    if (!dossierModal || dossierModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target instanceof Element ? e.target.closest("[data-pdf]") : null;
    if (!trigger) return;
    const src = trigger.getAttribute("data-pdf");
    if (!src) return;
    e.preventDefault();
    openPdfModal(
      src,
      trigger.getAttribute("data-pdf-title"),
      trigger.getAttribute("data-pdf-issuer")
    );
  });

  backdrop?.addEventListener("click", closePdfModal);
  closeBtn?.addEventListener("click", closePdfModal);

  window.addEventListener("keydown", (e) => {
    if (!pdfModal.hidden && e.key === "Escape") {
      closePdfModal();
    }
  });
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
      nav?.classList.toggle("visible", entry.intersectionRatio < 0.22);
    },
    { threshold: [0, 0.22, 1] }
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

/* ================= 9. RADIAL RIGHT-CLICK CONTEXT MENU ================= */
function initRadialContextMenu() {
  const menu = document.getElementById("radialContextMenu");
  const svg = document.getElementById("rcmSvg");
  const countEl = document.getElementById("rcmCount");
  const labelEl = document.getElementById("rcmLabel");
  const reloadBtn = document.getElementById("rcmReloadBtn");
  if (!menu || !svg || !countEl || !labelEl) return;

  const ITEMS = [
    { code: "01", label: "PROFILE", target: "#about" },
    { code: "02", label: "PROJECTS", target: "#projects" },
    { code: "03", label: "CAD", target: "#videos" },
    { code: "04", label: "EXPERIENCE", target: "#experience" },
    { code: "05", label: "SKILLS", target: "#skills" },
    { code: "06", label: "CONTACT", target: "#contact" },
  ];

  const cx = 150;
  const cy = 150;
  const rOuterHalo = 146;
  const rBandOuter = 132;
  const rBandInner = 76;
  const rText = 104;
  const stepDeg = 360 / ITEMS.length;

  function polar(r, deg) {
    const rad = (deg * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  }

  function wedgePath(a0, a1) {
    const p0Out = polar(rBandOuter, a0);
    const p1Out = polar(rBandOuter, a1);
    const p1In = polar(rBandInner, a1);
    const p0In = polar(rBandInner, a0);
    return [
      `M ${p0Out.x.toFixed(2)} ${p0Out.y.toFixed(2)}`,
      `A ${rBandOuter} ${rBandOuter} 0 0 1 ${p1Out.x.toFixed(2)} ${p1Out.y.toFixed(2)}`,
      `L ${p1In.x.toFixed(2)} ${p1In.y.toFixed(2)}`,
      `A ${rBandInner} ${rBandInner} 0 0 0 ${p0In.x.toFixed(2)} ${p0In.y.toFixed(2)}`,
      "Z",
    ].join(" ");
  }

  function textArcPath(a0, a1) {
    const p0 = polar(rText, a0);
    const p1 = polar(rText, a1);
    return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${rText} ${rText} 0 0 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
  }

  let defsMarkup = "";
  let wedgesMarkup = "";
  let ticksMarkup = "";
  let textsMarkup = "";

  ITEMS.forEach((item, i) => {
    const centerDeg = -90 + i * stepDeg;
    const startDeg = centerDeg - stepDeg / 2;
    const endDeg = centerDeg + stepDeg / 2;
    const pathId = `rcmArc-${i}`;

    defsMarkup += `<path id="${pathId}" d="${textArcPath(startDeg + 4, endDeg - 4)}" />`;
    wedgesMarkup += `<path class="rcm-wedge" data-idx="${i}" d="${wedgePath(startDeg, endDeg)}" />`;

    const tickIn = polar(95, startDeg);
    const tickOut = polar(113, startDeg);
    ticksMarkup += `<line x1="${tickIn.x.toFixed(2)}" y1="${tickIn.y.toFixed(2)}" x2="${tickOut.x.toFixed(2)}" y2="${tickOut.y.toFixed(2)}" stroke="rgba(15,15,18,0.45)" stroke-width="1.4" stroke-linecap="round" pointer-events="none" />`;

    textsMarkup += `
      <text class="rcm-wedge-text" data-text-idx="${i}">
        <textPath href="#${pathId}" startOffset="50%" text-anchor="middle" dominant-baseline="central">${item.label}</textPath>
      </text>
    `;
  });

  svg.innerHTML = `
    <defs>${defsMarkup}</defs>
    <circle cx="${cx}" cy="${cy}" r="${rOuterHalo}" fill="#FFFFFF" stroke="rgba(15,15,18,0.08)" stroke-width="1" />
    <circle cx="${cx}" cy="${cy}" r="${rBandOuter}" fill="#E6E7EA" stroke="rgba(15,15,18,0.08)" stroke-width="1" />
    ${wedgesMarkup}
    <circle cx="${cx}" cy="${cy}" r="${rBandInner}" fill="#F3F4F6" stroke="rgba(15,15,18,0.1)" stroke-width="1" pointer-events="none" />
    ${ticksMarkup}
    ${textsMarkup}
  `;

  const wedges = svg.querySelectorAll(".rcm-wedge");
  const wedgeTexts = svg.querySelectorAll(".rcm-wedge-text");

  function setActiveItem(idx) {
    const item = ITEMS[idx] || ITEMS[0];
    countEl.textContent = `${item.code} / 0${ITEMS.length}`;
    labelEl.textContent = item.label;
    wedges.forEach((w, i) => w.classList.toggle("is-active", i === idx));
    wedgeTexts.forEach((t, i) => t.classList.toggle("is-active", i === idx));
  }

  function detectVisibleSectionIndex() {
    const midY = window.innerHeight * 0.45;
    let bestIdx = 0;
    let bestDist = Infinity;
    ITEMS.forEach((item, i) => {
      const sec = document.querySelector(item.target);
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      if (rect.top <= midY && rect.bottom >= midY) {
        bestIdx = i;
        bestDist = -1;
      } else if (bestDist >= 0) {
        const dist = Math.abs(rect.top - midY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
    });
    return bestIdx;
  }

  function closeMenu() {
    menu.hidden = true;
  }

  function openMenu(x, y) {
    const half = 152;
    const clampedX = Math.max(half, Math.min(window.innerWidth - half, x));
    const clampedY = Math.max(half, Math.min(window.innerHeight - half, y));
    menu.style.left = `${clampedX}px`;
    menu.style.top = `${clampedY}px`;
    setActiveItem(detectVisibleSectionIndex());
    menu.hidden = false;
  }

  wedges.forEach((wedge, idx) => {
    wedge.addEventListener("mouseenter", () => setActiveItem(idx));
    wedge.addEventListener("click", (e) => {
      e.stopPropagation();
      const target = ITEMS[idx]?.target;
      closeMenu();
      if (target) {
        const el = document.querySelector(target);
        if (el && window.__smoothScrollTo) {
          window.__smoothScrollTo(el);
        } else {
          el?.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  reloadBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    window.location.reload();
  });

  document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    openMenu(e.clientX, e.clientY);
  });

  document.addEventListener("click", (e) => {
    if (menu.hidden) return;
    if (!menu.contains(e.target)) closeMenu();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) closeMenu();
  });
}

/* ================= 10. BUTTERY SMOOTH WHEEL & ANCHOR SCROLLING ================= */
function initSmoothScrolling() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (reducedMotion) return;

  let currentY = window.scrollY;
  let targetY = window.scrollY;
  let rafId = null;
  let isApplying = false;

  function maxScroll() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function step() {
    const diff = targetY - currentY;
    if (Math.abs(diff) < 0.45) {
      currentY = targetY;
      isApplying = true;
      window.scrollTo(0, Math.round(currentY));
      isApplying = false;
      document.documentElement.style.scrollBehavior = "";
      rafId = null;
      return;
    }

    currentY += diff * 0.1;
    isApplying = true;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, currentY);
    isApplying = false;
    rafId = requestAnimationFrame(step);
  }

  function startLoop() {
    if (!rafId) {
      currentY = window.scrollY;
      rafId = requestAnimationFrame(step);
    }
  }

  function scrollToElement(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    targetY = Math.max(0, Math.min(maxScroll(), window.scrollY + rect.top));
    startLoop();
  }

  window.__smoothScrollTo = scrollToElement;

  // Intercept in-page anchor links for consistent smooth easing
  document.addEventListener("click", (e) => {
    const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const targetEl = document.querySelector(href);
    if (!targetEl) return;
    e.preventDefault();
    scrollToElement(targetEl);
  });

  // Sync if user drags scrollbar or jumps via keyboard
  window.addEventListener(
    "scroll",
    () => {
      if (isApplying) return;
      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    },
    { passive: true }
  );

  if (!finePointer) return;

  window.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      const modal = document.getElementById("dossierModal");
      const pdfModal = document.getElementById("pdfModal");
      if ((modal && !modal.hidden) || (pdfModal && !pdfModal.hidden)) return;
      if (e.target instanceof Element && e.target.closest(".modal-body, .modal-gallery-scroll")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 16;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      targetY = Math.max(0, Math.min(maxScroll(), targetY + delta));
      startLoop();
    },
    { passive: false }
  );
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
  initRadialContextMenu();
  initPdfModal();
  initSmoothScrolling();
});
