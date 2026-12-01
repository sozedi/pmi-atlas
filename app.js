const FORM_COLORS = {
  pendant: "var(--f-pendant)",
  clip: "var(--f-clip)",
  wrist: "var(--f-wrist)",
  pocket: "var(--f-pocket)",
  charm: "var(--f-charm)",
  software: "var(--f-software)"
};

let state = {
  view: "mode", // mode | scatter | list
  audio: "all",
  form: "all",
  status: "all",
  includeRefs: false,
  market: "USD",
  query: "",
  selectedId: null, // Canvas-First: Dossier collapsed by default
  mobileQuad: "q_br",
  compareIds: [],
  sortKey: "name",
  sortDir: 1,
  lang: "zh",
  sound: false,
  hasEntered: false,
  panX: 0,
  panY: 0,
  zoom: 1
};

/* Refined dual-harmonic Web Audio micro-feedback (default Off) */
let audioCtx = null;
function playTone(kind = "select") {
  if (!state.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const profiles = {
      select: { f1: 528, f2: 792, dur: 0.055, g: 0.018 },
      view: { f1: 392, f2: 523.25, dur: 0.09, g: 0.016 },
      compare: { f1: 440, f2: 659.25, dur: 0.075, g: 0.02 },
      tick: { f1: 620, f2: 680, dur: 0.032, g: 0.01 }
    };
    const pr = profiles[kind] || profiles.select;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(pr.f1, now);
    osc.frequency.exponentialRampToValueAtTime(pr.f2, now + pr.dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(pr.g, now + 0.007);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + pr.dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + pr.dur + 0.012);
  } catch (_) {}
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2000);
}

/* Abstract morphological silhouette for Vitra-style typographic specimen (never fake hardware renders) */
function getFormSilhouetteSvg(form, color, size = 44) {
  const stroke = color || "var(--ink)";
  const shapes = {
    pendant: `<line x1="22" y1="3" x2="22" y2="14" stroke="${stroke}" stroke-width="1.2"/><circle cx="22" cy="26" r="11" fill="none" stroke="${stroke}" stroke-width="1.5"/><circle cx="22" cy="26" r="3.5" fill="${stroke}" opacity="0.25"/>`,
    clip: `<rect x="13" y="7" width="18" height="30" rx="9" fill="none" stroke="${stroke}" stroke-width="1.5"/><line x1="22" y1="14" x2="22" y2="24" stroke="${stroke}" stroke-width="1.2"/>`,
    wrist: `<rect x="15" y="4" width="14" height="36" rx="2" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="2 2"/><rect x="11" y="13" width="22" height="18" rx="3" fill="none" stroke="${stroke}" stroke-width="1.5"/>`,
    pocket: `<rect x="10" y="6" width="24" height="32" rx="2" fill="none" stroke="${stroke}" stroke-width="1.5"/><circle cx="17" cy="14" r="2" fill="${stroke}"/>`,
    charm: `<circle cx="22" cy="9" r="4" fill="none" stroke="${stroke}" stroke-width="1.2"/><rect x="12" y="15" width="20" height="22" rx="3" fill="none" stroke="${stroke}" stroke-width="1.5"/>`,
    software: `<rect x="7" y="10" width="30" height="24" rx="2" fill="none" stroke="${stroke}" stroke-width="1.4"/><line x1="13" y1="18" x2="31" y2="18" stroke="${stroke}" stroke-width="1.2"/><line x1="13" y1="24" x2="24" y2="24" stroke="${stroke}" stroke-width="1.2"/>`
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 44 44" aria-hidden="true">${shapes[form] || shapes.pendant}</svg>`;
}

function readUrlState() {
  const sp = new URLSearchParams(window.location.search);
  if (["mode", "scatter", "list"].includes(sp.get("view"))) state.view = sp.get("view");
  if (sp.get("audio")) state.audio = sp.get("audio");
  if (sp.get("form")) state.form = sp.get("form");
  if (sp.get("status")) state.status = sp.get("status");
  if (sp.get("refs") === "1") state.includeRefs = true;
  if (["USD", "CNY"].includes(sp.get("market"))) state.market = sp.get("market");
  if (sp.get("q")) state.query = sp.get("q");
  if (sp.get("sel") && PRODUCTS.some(p => p.id === sp.get("sel"))) state.selectedId = sp.get("sel");
  if (sp.get("theme") === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    const tBtn = document.getElementById("btn-theme");
    if (tBtn) tBtn.textContent = "Light";
  }
  if (sp.get("cmp")) {
    state.compareIds = sp.get("cmp").split(",").filter(id => PRODUCTS.some(p => p.id === id)).slice(0, 4);
  }
}

function buildShareUrl() {
  const sp = new URLSearchParams();
  if (state.view !== "mode") sp.set("view", state.view);
  if (state.audio !== "all") sp.set("audio", state.audio);
  if (state.form !== "all") sp.set("form", state.form);
  if (state.status !== "all") sp.set("status", state.status);
  if (state.includeRefs) sp.set("refs", "1");
  if (state.market !== "USD") sp.set("market", state.market);
  if (state.query.trim()) sp.set("q", state.query.trim());
  if (state.selectedId) sp.set("sel", state.selectedId);
  if (state.compareIds.length) sp.set("cmp", state.compareIds.join(","));
  const qs = sp.toString();
  return `${window.location.origin}${window.location.pathname}${qs ? "?" + qs : ""}`;
}

function matchesFilter(p) {
  if (!state.includeRefs && !p.isHardware) return false;
  if (state.audio !== "all" && p.audioPolicy !== state.audio) return false;
  if (state.form !== "all" && p.form !== state.form) return false;
  if (state.status !== "all" && p.status !== state.status) return false;
  const q = state.query.trim().toLowerCase();
  if (q) {
    const hay = `${p.name} ${p.brand} ${p.formLabelZh} ${p.audioPolicyLabelZh} ${p.oneLinerZh} ${p.oneLinerEn} ${p.scenesZh.join(" ")}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

function getBaseScopeProducts() {
  return PRODUCTS.filter(p => state.includeRefs || p.isHardware);
}

function getFilteredProducts() {
  return PRODUCTS.filter(matchesFilter);
}

function hasActiveFilters() {
  return state.audio !== "all" || state.form !== "all" || state.status !== "all" || state.query.trim() !== "";
}

function openProduct(id) {
  const changed = state.selectedId !== id;
  state.selectedId = id;
  playTone("select");
  renderAll({ refreshDossier: changed });
}

function closeDossier() {
  if (!state.selectedId) return;
  state.selectedId = null;
  renderAll();
}

function toggleCompare(id) {
  const idx = state.compareIds.indexOf(id);
  if (idx >= 0) {
    state.compareIds.splice(idx, 1);
  } else {
    if (state.compareIds.length >= 4) {
      showToast(state.lang === "zh" ? "最多同时对比 4 款产品" : "Max 4 products for comparison");
      return;
    }
    state.compareIds.push(id);
  }
  playTone("compare");
  renderAll();
}

/* Hover Micro-Card (Desktop) */
function showHoverTip(p, evt) {
  if (!window.matchMedia || !window.matchMedia("(hover: hover)").matches) return;
  const tip = document.getElementById("hover-tip");
  const zh = state.lang === "zh";
  const col = FORM_COLORS[p.form] || "var(--ink)";
  tip.innerHTML = `
    <div class="tip-head-row">
      <div class="tip-thumb">${getFormSilhouetteSvg(p.form, col, 26)}</div>
      <div>
        <div class="mono tip-brand">${p.brand}</div>
        <div class="tip-name">${p.name}</div>
      </div>
    </div>
    <div class="tip-line">${zh ? p.oneLinerZh : p.oneLinerEn}</div>
    <div class="mono tip-audio">${zh ? p.audioPolicyLabelZh : p.audioPolicyLabelEn}</div>
  `;
  tip.hidden = false;
  positionHoverTip(evt);
}

function positionHoverTip(evt) {
  const tip = document.getElementById("hover-tip");
  if (tip.hidden) return;
  const pad = 16;
  const w = tip.offsetWidth || 260;
  const h = tip.offsetHeight || 110;
  let x = evt.clientX + 18;
  let y = evt.clientY - 12;
  if (x + w + pad > window.innerWidth) x = evt.clientX - w - 18;
  if (y + h + pad > window.innerHeight) y = window.innerHeight - h - pad;
  if (y < pad) y = pad;
  tip.style.left = `${x}px`;
  tip.style.top = `${y}px`;
}

function hideHoverTip() {
  document.getElementById("hover-tip").hidden = true;
}

/* Deterministic Swiss Sub-Grid Placement inside each Quadrant (Zero reshuffling on filter!) */
function computeModeNodeCoords(baseItems) {
  const W = 1120, H = 560;
  const cx = W / 2, cy = H / 2;
  const boxes = {
    q_tl: { x0: 76, x1: cx - 54, y0: 108, y1: cy - 36 },
    q_tr: { x0: cx + 76, x1: W - 54, y0: 108, y1: cy - 36 },
    q_bl: { x0: 76, x1: cx - 54, y0: cy + 88, y1: H - 44 },
    q_br: { x0: cx + 76, x1: W - 54, y0: cy + 88, y1: H - 44 }
  };
  const coords = {};
  Object.entries(boxes).forEach(([qid, b]) => {
    const qList = baseItems.filter(p => p.quadrant === qid);
    const cols = qList.length <= 2 ? Math.max(1, qList.length) : (qList.length <= 4 ? 2 : 3);
    const rows = Math.ceil(qList.length / cols) || 1;
    const cellW = (b.x1 - b.x0) / cols;
    const cellH = (b.y1 - b.y0) / Math.max(2, rows);
    qList.forEach((p, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      coords[p.id] = {
        x: Math.round(b.x0 + c * cellW + 18),
        y: Math.round(b.y0 + r * cellH + 22)
      };
    });
  });
  return { W, H, cx, cy, coords };
}

function applyViewportTransform() {
  const vp = document.getElementById("atlas-viewport");
  if (!vp) return;
  vp.setAttribute("transform", `translate(${state.panX}, ${state.panY}) scale(${state.zoom})`);
  const zLbl = document.getElementById("zoom-readout");
  if (zLbl) zLbl.textContent = `${Math.round(state.zoom * 100)}%`;
}

function attachMapExploration(wrap, svg) {
  let dragging = false, startX = 0, startY = 0, origX = 0, origY = 0;

  wrap.addEventListener("pointerdown", e => {
    if (e.target.closest(".atlas-node") || e.target.closest(".atlas-zoom-controls")) return;
    dragging = true;
    wrap.classList.add("is-panning");
    startX = e.clientX; startY = e.clientY;
    origX = state.panX; origY = state.panY;
    wrap.setPointerCapture(e.pointerId);
  });

  wrap.addEventListener("pointermove", e => {
    if (dragging) {
      const rect = svg.getBoundingClientRect();
      const vb = svg.viewBox.baseVal;
      const scale = vb.width / (rect.width || 1);
      state.panX = origX + (e.clientX - startX) * scale;
      state.panY = origY + (e.clientY - startY) * scale;
      applyViewportTransform();
      return;
    }
    /* Proximity micro-feedback (Inkwell-inspired field awareness without moving real coords) */
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const loc = pt.matrixTransform(ctm.inverse());
    const vx = (loc.x - state.panX) / state.zoom;
    const vy = (loc.y - state.panY) / state.zoom;
    svg.querySelectorAll(".atlas-node:not(.is-filtered-out)").forEach(node => {
      const nx = parseFloat(node.dataset.nx || 0);
      const ny = parseFloat(node.dataset.ny || 0);
      const dist = Math.hypot(vx - nx, vy - ny);
      node.classList.toggle("is-near", dist < 68);
    });
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    wrap.classList.remove("is-panning");
  };
  wrap.addEventListener("pointerup", endDrag);
  wrap.addEventListener("pointercancel", endDrag);
  wrap.addEventListener("mouseleave", () => {
    svg.querySelectorAll(".atlas-node.is-near").forEach(n => n.classList.remove("is-near"));
  });

  wrap.addEventListener("wheel", e => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    state.zoom = Math.min(2.2, Math.max(0.75, state.zoom * factor));
    applyViewportTransform();
  }, { passive: false });

  wrap.querySelector("[data-zoom='in']")?.addEventListener("click", () => {
    state.zoom = Math.min(2.2, +(state.zoom + 0.2).toFixed(2));
    playTone("tick");
    applyViewportTransform();
  });
  wrap.querySelector("[data-zoom='out']")?.addEventListener("click", () => {
    state.zoom = Math.max(0.75, +(state.zoom - 0.2).toFixed(2));
    playTone("tick");
    applyViewportTransform();
  });
  wrap.querySelector("[data-zoom='reset']")?.addEventListener("click", () => {
    state.zoom = 1; state.panX = 0; state.panY = 0;
    playTone("tick");
    applyViewportTransform();
  });
}

function renderModeView(matchedItems) {
  const zh = state.lang === "zh";
  const baseItems = getBaseScopeProducts();
  const matchedSet = new Set(matchedItems.map(p => p.id));
  const classifiedMatched = matchedItems.filter(p => p.quadrant !== "unclassified");
  const unclassifiedBase = baseItems.filter(p => p.quadrant === "unclassified");
  const unclassifiedMatched = matchedItems.filter(p => p.quadrant === "unclassified");

  document.getElementById("stage-summary").textContent = zh
    ? `工作模式图谱 · 匹配 ${matchedItems.length}/${baseItems.length} 款（已归类 ${classifiedMatched.length} · 研发中/待归类 ${unclassifiedMatched.length}）· 点击圆点展开档案`
    : `Work-Mode Atlas · ${matchedItems.length}/${baseItems.length} matched (${classifiedMatched.length} classified · ${unclassifiedMatched.length} dev/unclassified)`;

  const { W, H, cx, cy, coords } = computeModeNodeCoords(baseItems);
  const introClass = state.hasEntered ? "" : "intro-anim";

  const quadHeaders = [
    { id: "q_tl", idx: "01", x: 32, y: 44, anchor: "start", q: QUADRANTS[0] },
    { id: "q_tr", idx: "02", x: W - 32, y: 44, anchor: "end", q: QUADRANTS[1] },
    { id: "q_bl", idx: "03", x: 32, y: cy + 36, anchor: "start", q: QUADRANTS[2] },
    { id: "q_br", idx: "04", x: W - 32, y: cy + 36, anchor: "end", q: QUADRANTS[3] }
  ];

  let svgInner = `
    <g id="atlas-viewport" class="atlas-viewport">
      <!-- Subtle Quarter Hairlines -->
      <line class="cross-subtle" x1="${cx / 2}" y1="22" x2="${cx / 2}" y2="${H - 22}" />
      <line class="cross-subtle" x1="${cx + cx / 2}" y1="22" x2="${cx + cx / 2}" y2="${H - 22}" />
      <line class="cross-subtle" x1="16" y1="${cy / 2}" x2="${W - 16}" y2="${cy / 2}" />
      <line class="cross-subtle" x1="16" y1="${cy + cy / 2}" x2="${W - 16}" y2="${cy + cy / 2}" />

      <!-- Primary Swiss Crosshair Axes (Horizontal Labels Only) -->
      <line class="cross-axis cross-axis-h" x1="16" y1="${cy}" x2="${W - 16}" y2="${cy}" />
      <line class="cross-axis cross-axis-v" x1="${cx}" y1="22" x2="${cx}" y2="${H - 22}" />
      <circle class="cross-origin" cx="${cx}" cy="${cy}" r="3.5" />

      <!-- Horizontal Pole Labels -->
      <text class="axis-pole-label fade-stagger" style="animation-delay:180ms" x="${cx}" y="12" text-anchor="middle">↑ ${zh ? "提供当下回应或执行模式" : "Real-Time Response / Action"}</text>
      <text class="axis-pole-label fade-stagger" style="animation-delay:180ms" x="${cx}" y="${H - 4}" text-anchor="middle">↓ ${zh ? "事后处理与回看" : "Post-Session Review & Recall"}</text>
      <text class="axis-pole-label fade-stagger" style="animation-delay:220ms" x="18" y="${cy - 9}" text-anchor="start">← ${zh ? "任务式触发" : "Task Trigger"}</text>
      <text class="axis-pole-label fade-stagger" style="animation-delay:220ms" x="${W - 18}" y="${cy - 9}" text-anchor="end">${zh ? "提供跨场景持续采集模式" : "Continuous Capture Mode"} →</text>

      <!-- Editorial Quadrant Typography -->
      ${quadHeaders.map((h, i) => `
        <g class="fade-stagger" style="animation-delay:${220 + i * 55}ms">
          <text class="quad-index mono" x="${h.x}" y="${h.y}" text-anchor="${h.anchor}">${h.idx}</text>
          <text class="quad-name" x="${h.x}" y="${h.y + 20}" text-anchor="${h.anchor}">${zh ? h.q.titleZh : h.q.titleEn}</text>
          <text class="quad-en mono" x="${h.x}" y="${h.y + 35}" text-anchor="${h.anchor}">${zh ? h.q.titleEn : h.q.axisTagEn}</text>
        </g>
      `).join("")}

      <!-- Deterministic Equal-Size Circular Product Nodes -->
      <g id="mode-nodes">
        ${baseItems.filter(p => p.quadrant !== "unclassified").map((p, idx) => {
          const pt = coords[p.id];
          if (!pt) return "";
          const col = FORM_COLORS[p.form] || "var(--ink)";
          const isSel = p.id === state.selectedId;
          const isOut = !matchedSet.has(p.id);
          const statusSub = p.status === "discontinued" ? (zh ? "停售" : "Sunset") : p.status === "preorder" ? (zh ? "候补" : "Waitlist") : "";
          return `
            <g class="atlas-node fade-stagger ${isSel ? "is-selected" : ""} ${isOut ? "is-filtered-out" : ""}"
               style="animation-delay:${340 + idx * 24}ms"
               data-id="${p.id}" data-nx="${pt.x}" data-ny="${pt.y}"
               transform="translate(${pt.x}, ${pt.y})"
               tabindex="${isOut ? -1 : 0}" role="button" aria-label="${p.name}">
              <circle class="hit-area" r="24" />
              <circle class="dot-prox" r="14" />
              <circle class="dot-ring" r="10.5" />
              <circle class="dot-core" r="5.5" fill="${col}" />
              <text class="node-name" x="14" y="4">${p.name}</text>
              ${statusSub ? `<text class="node-sub mono" x="14" y="18">${statusSub}</text>` : ""}
            </g>
          `;
        }).join("")}
      </g>
    </g>
  `;

  /* Mobile Spatial 2x2 Quadrant Switcher (True 2D Orientation on 390px) */
  const activeMobileQ = QUADRANTS.find(q => q.id === state.mobileQuad) || QUADRANTS[3];
  const mobileQItems = matchedItems.filter(p => p.quadrant === activeMobileQ.id);

  const mobileSwitcherHtml = `
    <div class="mobile-quad-bar" role="tablist" aria-label="象限切换">
      ${QUADRANTS.map((q, i) => {
        const cnt = matchedItems.filter(p => p.quadrant === q.id).length;
        return `
          <button class="mquad-btn ${q.id === activeMobileQ.id ? "active" : ""}" data-mquad="${q.id}" type="button" role="tab" aria-selected="${q.id === activeMobileQ.id}">
            <span class="mquad-title">0${i + 1} · ${zh ? q.titleZh : q.titleEn}</span>
            <span class="mquad-meta mono">${cnt} ${zh ? "款" : "items"} · ${zh ? q.axisTagZh.split("×")[0].trim() : q.xMode}</span>
          </button>
        `;
      }).join("")}
    </div>
    <div class="mobile-list-stage">
      <div class="strip-nodes" style="padding:4px 0 12px;">
        ${mobileQItems.length ? mobileQItems.map(p => `
          <button class="inline-node ${p.id === state.selectedId ? "is-selected" : ""}" data-id="${p.id}" type="button">
            <span class="inline-dot" style="background:${FORM_COLORS[p.form]}"></span>
            <span>${p.name}</span>
            <span class="inline-tag mono">${p.audioPolicyLabelZh.split("·")[0]}</span>
          </button>
        `).join("") : `<span class="strip-label">${zh ? "该象限当前无匹配产品" : "No products in this quadrant"}</span>`}
      </div>
    </div>
  `;

  const unclassifiedHtml = `
    <div class="unclassified-strip">
      <span class="strip-label mono">${zh ? "待归类 / 研发中（不以规划目标计入已交付坐标）" : "UNCLASSIFIED / IN DEVELOPMENT"}</span>
      <div class="strip-nodes">
        ${unclassifiedBase.map(p => {
          const isSel = p.id === state.selectedId;
          const isOut = !matchedSet.has(p.id);
          return `
            <button class="inline-node ${isSel ? "is-selected" : ""}" style="${isOut ? "opacity:0.2;pointer-events:none;" : ""}" data-id="${p.id}" type="button">
              <span class="inline-dot" style="background:${FORM_COLORS[p.form]}"></span>
              <span>${p.name}</span>
              <span class="inline-tag mono">${p.version}</span>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;

  document.getElementById("stage-body").innerHTML = `
    ${mobileSwitcherHtml}
    <div id="atlas-wrap" class="atlas-canvas-wrap is-mode-view">
      <svg id="atlas-svg" class="atlas-svg ${introClass}" viewBox="0 0 ${W} ${H}" role="img" aria-label="AI 可穿戴产品工作模式十字轴图谱">${svgInner}</svg>
      <div class="atlas-zoom-controls mono" aria-label="画布缩放">
        <button class="zoom-btn" data-zoom="out" type="button" title="缩小 (−)">−</button>
        <button id="zoom-readout" class="zoom-btn" data-zoom="reset" type="button" title="复位 100% (0)">100%</button>
        <button class="zoom-btn" data-zoom="in" type="button" title="放大 (+)">+</button>
      </div>
    </div>
    ${unclassifiedHtml}
  `;

  state.hasEntered = true;
  applyViewportTransform();

  const wrap = document.getElementById("atlas-wrap");
  const svg = document.getElementById("atlas-svg");
  attachMapExploration(wrap, svg);

  svg.querySelectorAll(".atlas-node").forEach(node => {
    const prod = PRODUCTS.find(x => x.id === node.dataset.id);
    if (!prod) return;
    node.addEventListener("mouseenter", e => {
      svg.classList.add("has-hover");
      node.classList.add("is-hovered");
      showHoverTip(prod, e);
    });
    node.addEventListener("mousemove", positionHoverTip);
    node.addEventListener("mouseleave", () => {
      svg.classList.remove("has-hover");
      node.classList.remove("is-hovered");
      hideHoverTip();
    });
    node.addEventListener("click", e => {
      e.stopPropagation();
      hideHoverTip();
      openProduct(prod.id);
    });
    node.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProduct(prod.id); }
    });
  });

  document.querySelectorAll("#stage-body .inline-node").forEach(btn => {
    btn.addEventListener("click", () => openProduct(btn.dataset.id));
  });
  document.querySelectorAll("#stage-body .mquad-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.mobileQuad = btn.dataset.mquad;
      playTone("tick");
      renderAll();
    });
  });
}

function renderScatterView(matchedItems) {
  const zh = state.lang === "zh";
  const mkt = state.market;
  const priceKey = mkt === "USD" ? "priceUSD" : "priceCNY";
  const sym = mkt === "USD" ? "$" : "¥";

  const plotted = matchedItems.filter(p => typeof p[priceKey] === "number" && typeof p.weightG === "number");
  const missing = matchedItems.filter(p => !(typeof p[priceKey] === "number" && typeof p.weightG === "number"));

  document.getElementById("stage-summary").textContent = zh
    ? `真实数值坐标（${mkt} 单机标价 × 标称重量 g）· 匹配 ${matchedItems.length} · 已绘点 ${plotted.length} · 缺失公开数据 ${missing.length}（不移动真实坐标）`
    : `Verified Scatter (${mkt} Price × Weight g) · ${matchedItems.length} matched · ${plotted.length} plotted · ${missing.length} missing`;

  const W = 1120, H = 500;
  const PAD = { l: 64, r: 52, t: 28, b: 54 };
  const pw = W - PAD.l - PAD.r, ph = H - PAD.t - PAD.b;

  const maxP = plotted.length ? Math.max(250, Math.ceil(Math.max(...plotted.map(p => p[priceKey])) / 100) * 100) : 500;
  const maxW = plotted.length ? Math.max(40, Math.ceil(Math.max(...plotted.map(p => p.weightG)) / 10) * 10) : 40;
  const tx = v => PAD.l + (v / maxP) * pw;
  const ty = v => PAD.t + (1 - v / maxW) * ph;

  let svgInner = `<g id="atlas-viewport" class="atlas-viewport">`;
  for (let i = 0; i <= 4; i++) {
    const pv = Math.round((maxP / 4) * i);
    const wv = Math.round((maxW / 4) * i);
    svgInner += `<line class="sc-grid" x1="${tx(pv)}" y1="${PAD.t}" x2="${tx(pv)}" y2="${H - PAD.b}" />`;
    svgInner += `<text class="sc-tick mono" x="${tx(pv)}" y="${H - PAD.b + 20}" text-anchor="middle">${sym}${pv}</text>`;
    svgInner += `<line class="sc-grid" x1="${PAD.l}" y1="${ty(wv)}" x2="${W - PAD.r}" y2="${ty(wv)}" />`;
    svgInner += `<text class="sc-tick mono" x="${PAD.l - 12}" y="${ty(wv) + 4}" text-anchor="end">${wv}g</text>`;
  }

  svgInner += `
    <line class="sc-axis" x1="${PAD.l}" y1="${H - PAD.b}" x2="${W - PAD.r}" y2="${H - PAD.b}" />
    <line class="sc-axis" x1="${PAD.l}" y1="${PAD.t}" x2="${PAD.l}" y2="${H - PAD.b}" />
    <text class="axis-pole-label" x="${PAD.l + pw / 2}" y="${H - 8}" text-anchor="middle">${zh ? `硬件标价（${mkt}，不含后续订阅费）` : `Hardware List Price (${mkt}, excl. subscription)`}</text>
    <text class="axis-pole-label" x="${PAD.l}" y="14" text-anchor="start">${zh ? "标称佩戴重量 (g)" : "Stated Weight (g)"}</text>
  `;

  if (!plotted.length) {
    svgInner += `<text class="quad-en" x="${PAD.l + pw / 2}" y="${PAD.t + ph / 2}" text-anchor="middle">${zh ? `当前筛选在 ${mkt} 市场暂无同时披露重量与单机标价的已核实条目（绝不自动混算汇率）` : `No items with both verified weight & ${mkt} price`}</text>`;
  } else {
    plotted.forEach(p => {
      const cx = tx(p[priceKey]), cy = ty(p.weightG);
      const col = FORM_COLORS[p.form] || "var(--ink)";
      const isSel = p.id === state.selectedId;
      const anchor = cx > W - 210 ? "end" : "start";
      const dx = anchor === "end" ? -13 : 13;
      svgInner += `
        <g class="atlas-node ${isSel ? "is-selected" : ""}" data-id="${p.id}" data-nx="${cx}" data-ny="${cy}" transform="translate(${cx}, ${cy})" tabindex="0" role="button">
          <circle class="hit-area" r="22" />
          <circle class="dot-prox" r="14" />
          <circle class="dot-ring" r="10.5" />
          <circle class="dot-core" r="5.5" fill="${col}" />
          <text class="node-name" x="${dx}" y="4" text-anchor="${anchor}">${p.name} <tspan class="node-sub mono">(${sym}${p[priceKey]} · ${p.weightG}g)</tspan></text>
        </g>
      `;
    });
  }
  svgInner += `</g>`;

  const missingHtml = `
    <div class="unclassified-strip">
      <span class="strip-label mono">${zh ? `缺少当前轴公开数据（缺失 ≠ 0 · ${missing.length} 款）` : `MISSING PUBLIC DATA (${missing.length})`}</span>
      <div class="strip-nodes">
        ${missing.map(p => {
          const reasons = [];
          if (typeof p[priceKey] !== "number") reasons.push(`${mkt}标价未核实`);
          if (typeof p.weightG !== "number") reasons.push("重量未披露");
          return `
            <button class="inline-node ${p.id === state.selectedId ? "is-selected" : ""}" data-id="${p.id}" type="button">
              <span class="inline-dot" style="background:${FORM_COLORS[p.form]}"></span>
              <span>${p.name}</span>
              <span class="inline-tag mono">${reasons.join(" · ")}</span>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;

  document.getElementById("stage-body").innerHTML = `
    <div id="atlas-wrap" class="atlas-canvas-wrap">
      <svg id="atlas-svg" class="scatter-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="真实参数散点图">${svgInner}</svg>
      <div class="atlas-zoom-controls mono">
        <button class="zoom-btn" data-zoom="out" type="button">−</button>
        <button id="zoom-readout" class="zoom-btn" data-zoom="reset" type="button">100%</button>
        <button class="zoom-btn" data-zoom="in" type="button">+</button>
      </div>
    </div>
    ${missingHtml}
  `;

  applyViewportTransform();
  const wrap = document.getElementById("atlas-wrap");
  const svg = document.getElementById("atlas-svg");
  attachMapExploration(wrap, svg);

  svg.querySelectorAll(".atlas-node").forEach(node => {
    const prod = PRODUCTS.find(x => x.id === node.dataset.id);
    if (!prod) return;
    node.addEventListener("mouseenter", e => { svg.classList.add("has-hover"); node.classList.add("is-hovered"); showHoverTip(prod, e); });
    node.addEventListener("mousemove", positionHoverTip);
    node.addEventListener("mouseleave", () => { svg.classList.remove("has-hover"); node.classList.remove("is-hovered"); hideHoverTip(); });
    node.addEventListener("click", e => { e.stopPropagation(); hideHoverTip(); openProduct(prod.id); });
  });
  document.querySelectorAll("#stage-body .inline-node").forEach(btn => {
    btn.addEventListener("click", () => openProduct(btn.dataset.id));
  });
}

function renderListView(matchedItems) {
  const zh = state.lang === "zh";
  const sorted = [...matchedItems].sort((a, b) => {
    if (state.sortKey === "weight") return ((a.weightG ?? 9999) - (b.weightG ?? 9999)) * state.sortDir;
    if (state.sortKey === "price") return ((a.priceUSD ?? 99999) - (b.priceUSD ?? 99999)) * state.sortDir;
    return a.name.localeCompare(b.name) * state.sortDir;
  });

  document.getElementById("stage-summary").textContent = zh
    ? `结构化产品目录 · ${sorted.length} 款 · 默认字母排序，无综合排名`
    : `Structured Directory · ${sorted.length} items · Alphabetical default`;

  const qMap = Object.fromEntries(QUADRANTS.map(q => [q.id, zh ? q.titleZh : q.titleEn]));
  qMap.unclassified = zh ? "研发中 / 待归类" : "Dev / Unclassified";

  document.getElementById("stage-body").innerHTML = `
    <div class="table-scroll">
      <table class="atlas-table">
        <thead>
          <tr>
            <th data-sort="name">${zh ? "品牌与型号 ↕" : "Product ↕"}</th>
            <th>${zh ? "工作模式" : "Mode"}</th>
            <th>${zh ? "原声留存" : "Audio Policy"}</th>
            <th data-sort="weight">${zh ? "重量 ↕" : "Weight ↕"}</th>
            <th data-sort="price">${zh ? "USD 标价 ↕" : "USD Price ↕"}</th>
            <th>${zh ? "官方入口 / 对比" : "Links"}</th>
          </tr>
        </thead>
        <tbody>
          ${sorted.map(p => {
            const isSel = p.id === state.selectedId;
            const inCmp = state.compareIds.includes(p.id);
            return `
              <tr class="t-row ${isSel ? "is-selected" : ""}" data-id="${p.id}">
                <td>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span class="inline-dot" style="background:${FORM_COLORS[p.form]}"></span>
                    <strong>${p.name}</strong>
                  </div>
                  <div class="mono" style="font-size:11px;color:var(--muted);margin-left:17px;">${p.brand}</div>
                </td>
                <td>${qMap[p.quadrant]}</td>
                <td>${zh ? p.audioPolicyLabelZh : p.audioPolicyLabelEn}</td>
                <td class="mono">${p.weightG != null ? `${p.weightG}g` : "未披露"}</td>
                <td class="mono">${p.priceUSD != null ? `$${p.priceUSD}` : "未披露"}</td>
                <td>
                  <div style="display:flex;gap:12px;align-items:center;">
                    <a class="text-link mono" href="${p.url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${p.domain} ↗</a>
                    <button class="toggle-inline" aria-pressed="${inCmp}" data-cmp="${p.id}" type="button">${inCmp ? "已选" : "+ 对比"}</button>
                  </div>
                </td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;

  document.querySelectorAll("#stage-body th[data-sort]").forEach(th => {
    th.addEventListener("click", () => {
      const k = th.dataset.sort;
      if (state.sortKey === k) state.sortDir *= -1;
      else { state.sortKey = k; state.sortDir = 1; }
      renderAll();
    });
  });
  document.querySelectorAll("#stage-body tr.t-row").forEach(tr => {
    tr.addEventListener("click", () => openProduct(tr.dataset.id));
  });
  document.querySelectorAll("#stage-body button[data-cmp]").forEach(btn => {
    btn.addEventListener("click", e => { e.stopPropagation(); toggleCompare(btn.dataset.cmp); });
  });
}

function renderDossier(opts = {}) {
  const ws = document.getElementById("workspace");
  const aside = document.getElementById("dossier");
  const isOpen = Boolean(state.selectedId);
  ws.classList.toggle("dossier-open", isOpen);
  aside.setAttribute("aria-hidden", String(!isOpen));
  if (!isOpen) return;

  const zh = state.lang === "zh";
  const p = PRODUCTS.find(x => x.id === state.selectedId);
  if (!p) return;

  const catIdx = String(PRODUCTS.findIndex(x => x.id === p.id) + 1).padStart(2, "0");
  const col = FORM_COLORS[p.form] || "var(--ink)";
  const inCmp = state.compareIds.includes(p.id);

  document.getElementById("d-cat-index").textContent = `ARCHIVE NO. ${catIdx} / ${String(PRODUCTS.length).padStart(2, "0")}`;

  /* 1. Museum Specimen Plate (Text-placeholder with abstract morphological proportion, no fake renders) */
  document.getElementById("d-specimen").innerHTML = `
    <div class="specimen-top mono">
      <span>${(zh ? p.formLabelZh : p.formLabelEn).toUpperCase()}</span>
      <span>${p.verifiedAt}</span>
    </div>
    <div class="specimen-center">
      ${getFormSilhouetteSvg(p.form, col, 56)}
    </div>
    <div class="specimen-bottom mono">
      <span>${p.domain}</span>
      <span>${zh ? "公开影像待授权收录 · 文字占位" : "Official photo pending · Typographic plate"}</span>
    </div>
  `;

  /* 2-3. Identity & One-line Positioning */
  document.getElementById("d-brand").textContent = p.brand;
  document.getElementById("d-name").textContent = p.name;
  document.getElementById("d-version").textContent = `${p.version} · ${zh ? p.statusLabelZh : p.statusLabelEn}`;
  document.getElementById("d-oneliner").textContent = zh ? p.oneLinerZh : p.oneLinerEn;

  /* 4. Core Behavior */
  document.getElementById("d-saves").textContent = p.savesWhatZh;
  document.getElementById("d-responds").textContent = p.respondsWhereZh;

  /* 5. Specifications */
  const priceDisplay = p.priceUSD != null
    ? `$${p.priceUSD} USD（${p.priceUSDTypeZh}）`
    : (p.priceCNY != null ? `¥${p.priceCNY} CNY（${p.priceCNYTypeZh}）` : (p.priceUSDTypeZh || "未披露 / 待核实"));

  document.getElementById("d-specs").innerHTML = `
    <div class="d-spec-row"><span class="d-spec-k">${zh ? "佩戴形态" : "Form"}</span><span class="d-spec-v">${zh ? p.formLabelZh : p.formLabelEn}</span></div>
    <div class="d-spec-row"><span class="d-spec-k">${zh ? "标称重量" : "Weight"}</span><span class="d-spec-v mono">${p.weightNoteZh}</span></div>
    <div class="d-spec-row"><span class="d-spec-k">${zh ? "硬件标价" : "Hardware"}</span><span class="d-spec-v">${priceDisplay}</span></div>
    <div class="d-spec-row"><span class="d-spec-k">${zh ? "订阅条件" : "Plan"}</span><span class="d-spec-v">${p.subscriptionZh}</span></div>
    <div class="d-spec-row"><span class="d-spec-k">${zh ? "交付服务" : "Service"}</span><span class="d-spec-v">${p.serviceLabelZh}</span></div>
  `;

  /* 6. Classification Rationale & Evidence */
  document.getElementById("d-why").textContent = p.whyHereZh;
  document.getElementById("d-evidence").textContent = `${p.evidenceLevel} · ${p.verifiedAt}`;
  const issueTitle = encodeURIComponent(`[纠错] ${p.name} (${p.version})`);
  const issueBody = encodeURIComponent(`产品：${p.name} (${p.id})\n涉及字段：\n建议修正内容：\n公开来源 URL：\n`);
  document.getElementById("d-correct").href = `${ATLAS_META.repoIssuesUrl}?title=${issueTitle}&body=${issueBody}`;

  /* 7. Official Entry & Compare */
  const urlEl = document.getElementById("d-url");
  urlEl.href = p.url;
  urlEl.textContent = zh ? `访问官网 (${p.domain}) ↗` : `Official (${p.domain}) ↗`;

  const cmpBtn = document.getElementById("d-cmp-btn");
  cmpBtn.textContent = inCmp ? (zh ? "✓ 已在对比" : "✓ Comparing") : (zh ? "+ 加入对比" : "+ Compare");
  cmpBtn.classList.toggle("active", inCmp);
  cmpBtn.onclick = () => toggleCompare(p.id);

  if (opts.refreshDossier) {
    const inner = aside.querySelector(".dossier-inner");
    inner.classList.remove("refreshing");
    void inner.offsetWidth;
    inner.classList.add("refreshing");
  }
}

function renderCompareTray() {
  const tray = document.getElementById("compare-tray");
  tray.hidden = state.compareIds.length === 0;
  document.getElementById("tray-count").textContent = `COMPARE ${state.compareIds.length}/4`;
  document.getElementById("tray-chips").innerHTML = state.compareIds.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    return `<button class="tray-chip" data-rm="${id}" type="button">${p.name} ×</button>`;
  }).join("");
  document.querySelectorAll("#tray-chips .tray-chip").forEach(btn => {
    btn.addEventListener("click", () => toggleCompare(btn.dataset.rm));
  });
}

function openCompareModal() {
  if (state.compareIds.length < 2) {
    showToast(state.lang === "zh" ? "请至少选择 2 款产品进行并排对比" : "Select at least 2 products to compare");
    return;
  }
  const list = state.compareIds.map(id => PRODUCTS.find(x => x.id === id)).filter(Boolean);
  const qMap = Object.fromEntries(QUADRANTS.map(q => [q.id, q.titleZh]));
  qMap.unclassified = "研发中 / 待归类";

  const rows = [
    { label: "品牌与版本", fn: p => `${p.brand} · ${p.version}` },
    { label: "工作模式象限", fn: p => qMap[p.quadrant] },
    { label: "上市与服务", fn: p => `${p.statusLabelZh} / ${p.serviceLabelZh}` },
    { label: "佩戴形态", fn: p => p.formLabelZh },
    { label: "标称重量", fn: p => p.weightNoteZh },
    { label: "硬件标价（不含订阅）", fn: p => p.priceUSD != null ? `$${p.priceUSD} USD（${p.priceUSDTypeZh}）` : p.priceUSDTypeZh },
    { label: "订阅要求", fn: p => p.subscriptionZh },
    { label: "它保存什么", fn: p => p.savesWhatZh },
    { label: "它在哪里回应", fn: p => p.respondsWhereZh },
    { label: "证据与核实日", fn: p => `${p.evidenceLevel} (${p.verifiedAt})` },
    { label: "官方入口", fn: p => `<a class="text-link mono" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.domain} ↗</a>` }
  ];

  document.getElementById("compare-table-wrap").innerHTML = `
    <table class="atlas-table">
      <thead>
        <tr>
          <th style="width:148px;">同口径字段</th>
          ${list.map(p => `<th><strong>${p.name}</strong></th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr>
            <td style="color:var(--muted);font-weight:500;">${r.label}</td>
            ${list.map(p => `<td>${r.fn(p)}</td>`).join("")}
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
  document.getElementById("compare-modal").hidden = false;
}

function renderAll(opts = {}) {
  const matched = getFilteredProducts();

  document.querySelectorAll(".vtab").forEach(b => b.classList.toggle("active", b.dataset.view === state.view));
  document.getElementById("scatter-market-wrap").hidden = state.view !== "scatter";
  document.getElementById("form-legend").hidden = state.view === "list";

  const selA = document.getElementById("sel-audio");
  const selF = document.getElementById("sel-form");
  const selS = document.getElementById("sel-status");
  selA.value = state.audio; selA.classList.toggle("is-filtered", state.audio !== "all");
  selF.value = state.form; selF.classList.toggle("is-filtered", state.form !== "all");
  selS.value = state.status; selS.classList.toggle("is-filtered", state.status !== "all");

  document.getElementById("btn-refs").setAttribute("aria-pressed", String(state.includeRefs));
  document.getElementById("btn-reset-filters").hidden = !hasActiveFilters();
  document.querySelectorAll("[data-market]").forEach(b => b.classList.toggle("active", b.dataset.market === state.market));

  if (opts.viewChanged) {
    state.panX = 0; state.panY = 0; state.zoom = 1;
    const sb = document.getElementById("stage-body");
    sb.classList.remove("view-entering");
    void sb.offsetWidth;
    sb.classList.add("view-entering");
  }

  if (state.view === "mode") renderModeView(matched);
  else if (state.view === "scatter") renderScatterView(matched);
  else renderListView(matched);

  renderDossier(opts);
  renderCompareTray();
}

document.addEventListener("DOMContentLoaded", () => {
  readUrlState();
  if (state.selectedId) state.hasEntered = true;
  document.getElementById("search-input").value = state.query;
  renderAll();
  requestAnimationFrame(() => document.body.classList.add("is-ready"));

  document.querySelectorAll(".vtab").forEach(btn => {
    btn.addEventListener("click", () => {
      if (state.view === btn.dataset.view) return;
      state.view = btn.dataset.view;
      playTone("view");
      renderAll({ viewChanged: true });
    });
  });

  document.getElementById("sel-audio").addEventListener("change", e => { state.audio = e.target.value; playTone("tick"); renderAll(); });
  document.getElementById("sel-form").addEventListener("change", e => { state.form = e.target.value; playTone("tick"); renderAll(); });
  document.getElementById("sel-status").addEventListener("change", e => { state.status = e.target.value; playTone("tick"); renderAll(); });
  document.getElementById("search-input").addEventListener("input", e => { state.query = e.target.value; renderAll(); });

  document.getElementById("btn-refs").addEventListener("click", () => {
    state.includeRefs = !state.includeRefs;
    playTone("tick");
    renderAll();
  });

  document.getElementById("btn-reset-filters").addEventListener("click", () => {
    state.audio = "all"; state.form = "all"; state.status = "all"; state.query = "";
    document.getElementById("search-input").value = "";
    playTone("tick");
    renderAll();
  });

  document.querySelectorAll("[data-market]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.market = btn.dataset.market;
      playTone("tick");
      renderAll();
    });
  });

  /* Disclosure toggle */
  const toggleDisclosure = () => {
    const dr = document.getElementById("disclosure-drawer");
    dr.hidden = !dr.hidden;
    document.getElementById("btn-disclosure").setAttribute("aria-expanded", String(!dr.hidden));
  };
  document.getElementById("btn-disclosure").addEventListener("click", toggleDisclosure);
  document.getElementById("btn-disclosure-foot").addEventListener("click", () => {
    document.getElementById("disclosure-drawer").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.getElementById("btn-close-disclosure").addEventListener("click", toggleDisclosure);

  /* Dossier stepper & close */
  const step = delta => {
    const list = getFilteredProducts();
    if (!list.length) return;
    const idx = state.selectedId ? list.findIndex(p => p.id === state.selectedId) : -1;
    const next = list[(idx + delta + list.length) % list.length];
    openProduct(next.id);
  };
  document.getElementById("btn-prev").addEventListener("click", () => step(-1));
  document.getElementById("btn-next").addEventListener("click", () => step(1));
  document.getElementById("btn-close-dossier").addEventListener("click", closeDossier);

  document.addEventListener("keydown", e => {
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "Escape") {
      const modal = document.getElementById("compare-modal");
      if (!modal.hidden) modal.hidden = true;
      else closeDossier();
    } else if (e.key === "0" && (state.view === "mode" || state.view === "scatter")) {
      state.zoom = 1; state.panX = 0; state.panY = 0; applyViewportTransform();
    }
  });

  /* Compare Modal */
  document.getElementById("btn-open-compare").addEventListener("click", openCompareModal);
  document.getElementById("btn-clear-compare").addEventListener("click", () => { state.compareIds = []; renderAll(); });
  document.getElementById("btn-close-compare").addEventListener("click", () => { document.getElementById("compare-modal").hidden = true; });
  document.getElementById("compare-modal").addEventListener("click", e => { if (e.target.id === "compare-modal") e.currentTarget.hidden = true; });

  /* Secondary Utilities */
  document.getElementById("btn-share").addEventListener("click", async () => {
    const url = buildShareUrl();
    try { await navigator.clipboard.writeText(url); showToast("已复制当前筛选与视图链接"); }
    catch (_) { window.history.replaceState({}, "", url); showToast("已将当前状态写入地址栏"); }
    playTone("tick");
  });

  document.getElementById("btn-theme").addEventListener("click", e => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
    e.currentTarget.textContent = dark ? "Dark" : "Light";
    playTone("view");
  });

  document.getElementById("btn-lang").addEventListener("click", e => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    e.currentTarget.textContent = state.lang === "zh" ? "EN" : "中文";
    document.getElementById("hero-h1").textContent = state.lang === "zh" ? "看见不同的 AI 可穿戴。" : "See AI Wearables Clearly.";
    playTone("tick");
    renderAll();
  });

  document.getElementById("btn-sound").addEventListener("click", e => {
    state.sound = !state.sound;
    e.currentTarget.setAttribute("aria-pressed", String(state.sound));
    e.currentTarget.textContent = state.sound ? "Sound On" : "Sound Off";
    if (state.sound) playTone("compare");
  });
});
