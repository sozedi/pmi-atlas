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
  selectedId: PRODUCTS[0].id, // First alphabetical product (no PMi default privilege)
  compareIds: [],
  sortKey: "name",
  sortDir: 1,
  lang: "zh",
  sound: false
};

/* Subtle harmonic interaction sound */
let audioCtx = null;
function playTone(freq = 540, dur = 0.05, gainVal = 0.022) {
  if (!state.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.1, audioCtx.currentTime + dur);
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(gainVal, audioCtx.currentTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur + 0.01);
  } catch (_) {}
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2000);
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

function getFilteredProducts() {
  const q = state.query.trim().toLowerCase();
  return PRODUCTS.filter(p => {
    if (!state.includeRefs && !p.isHardware) return false;
    if (state.audio !== "all" && p.audioPolicy !== state.audio) return false;
    if (state.form !== "all" && p.form !== state.form) return false;
    if (state.status !== "all" && p.status !== state.status) return false;
    if (q) {
      const hay = `${p.name} ${p.brand} ${p.formLabelZh} ${p.audioPolicyLabelZh} ${p.oneLinerZh} ${p.oneLinerEn} ${p.scenesZh.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function selectProduct(id, scrollMobile = false) {
  state.selectedId = id;
  playTone(580, 0.05, 0.02);
  renderAll();
  if (scrollMobile && window.innerWidth < 1024) {
    document.getElementById("dossier").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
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
  playTone(640, 0.055, 0.022);
  renderAll();
}

function renderModeView(items) {
  const zh = state.lang === "zh";
  const classified = items.filter(p => p.quadrant !== "unclassified");
  const unclassified = items.filter(p => p.quadrant === "unclassified");

  document.getElementById("stage-summary").textContent = zh
    ? `工作模式分类图 · 符合筛选 ${items.length} 款（已归类 ${classified.length} · 研发中/待归类 ${unclassified.length}）· 等大圆点不表示强弱`
    : `Work-Mode Classification · ${items.length} shown (${classified.length} classified · ${unclassified.length} dev/unclassified) · Equal dots, no quality ranking`;

  const makeNodeBtn = p => {
    const col = FORM_COLORS[p.form] || "var(--ink)";
    const isSel = p.id === state.selectedId;
    const statusShort = p.status === "dev" ? "研发中" : p.status === "discontinued" ? "停售" : p.status === "preorder" ? "候补" : "";
    return `
      <button class="mode-node ${isSel ? "selected" : ""}" data-id="${p.id}" type="button" title="${p.name} — ${zh ? p.oneLinerZh : p.oneLinerEn}">
        <span class="node-ring" style="color:${isSel ? "var(--bg)" : col}"></span>
        <span>${p.name}</span>
        ${statusShort ? `<span class="node-status-tag mono">${statusShort}</span>` : ""}
      </button>
    `;
  };

  const cellsHtml = QUADRANTS.map(q => {
    const qItems = classified.filter(p => p.quadrant === q.id);
    return `
      <div class="quad-cell">
        <div class="quad-head">
          <h3>${zh ? q.titleZh : q.titleEn}</h3>
          <p>${zh ? q.axisTagZh : q.axisTagEn}</p>
        </div>
        <div class="node-grid">
          ${qItems.length ? qItems.map(makeNodeBtn).join("") : `<span class="empty-cell">${zh ? "当前筛选无匹配产品" : "No matching products"}</span>`}
        </div>
      </div>
    `;
  }).join("");

  const dockHtml = `
    <div class="dock-box">
      <div class="dock-head">
        <h4>${zh ? "待归类 / 研发中（不以规划目标计入已交付坐标）" : "Unclassified / In Development"}</h4>
        <span class="mono">${unclassified.length} ${zh ? "项 · 仍可搜索、查看资料与加入对比" : "items · searchable & comparable"}</span>
      </div>
      <div class="node-grid">
        ${unclassified.length ? unclassified.map(makeNodeBtn).join("") : `<span class="empty-cell">${zh ? "当前筛选下无待归类/研发中条目" : "None in current filter"}</span>`}
      </div>
    </div>
  `;

  document.getElementById("stage-body").innerHTML = `
    <div class="axis-top mono">↑ ${zh ? "提供当下回应或执行模式" : "Real-Time Response / Action"}</div>
    <div class="axis-middle-wrap">
      <div class="axis-side left mono">← ${zh ? "任务式触发" : "Task Trigger"}</div>
      <div class="mode-grid">${cellsHtml}</div>
      <div class="axis-side mono">${zh ? "提供跨场景持续采集" : "Continuous Capture"} →</div>
    </div>
    <div class="axis-bottom mono">↓ ${zh ? "事后处理与回看" : "Post-Session Review & Recall"}</div>
    ${dockHtml}
  `;

  document.querySelectorAll("#stage-body .mode-node").forEach(btn => {
    btn.addEventListener("click", () => selectProduct(btn.dataset.id, true));
  });
}

function renderScatterView(items) {
  const zh = state.lang === "zh";
  const mkt = state.market;
  const priceKey = mkt === "USD" ? "priceUSD" : "priceCNY";
  const sym = mkt === "USD" ? "$" : "¥";

  const plotted = items.filter(p => typeof p[priceKey] === "number" && typeof p.weightG === "number");
  const missing = items.filter(p => !(typeof p[priceKey] === "number" && typeof p.weightG === "number"));

  document.getElementById("stage-summary").textContent = zh
    ? `真实参数散点（${mkt} 硬件标价 × 实际佩戴重量）· 符合筛选 ${items.length} · 已绘点 ${plotted.length} · 缺少公开数据 ${missing.length}`
    : `Verified Hardware Scatter (${mkt} Price × Weight g) · ${items.length} matched · ${plotted.length} plotted · ${missing.length} missing`;

  const W = 760, H = 440;
  const PAD = { l: 64, r: 44, t: 30, b: 52 };
  const pw = W - PAD.l - PAD.r, ph = H - PAD.t - PAD.b;

  const maxP = plotted.length ? Math.max(250, Math.ceil(Math.max(...plotted.map(p => p[priceKey])) / 100) * 100) : 500;
  const maxW = plotted.length ? Math.max(40, Math.ceil(Math.max(...plotted.map(p => p.weightG)) / 10) * 10) : 40;
  const tx = v => PAD.l + (v / maxP) * pw;
  const ty = v => PAD.t + (1 - v / maxW) * ph;

  let svgInner = `<rect x="${PAD.l}" y="${PAD.t}" width="${pw}" height="${ph}" fill="none" stroke="var(--line)" />`;
  for (let i = 0; i <= 4; i++) {
    const pv = Math.round((maxP / 4) * i);
    const wv = Math.round((maxW / 4) * i);
    svgInner += `<line class="sc-grid" x1="${tx(pv)}" y1="${PAD.t}" x2="${tx(pv)}" y2="${H - PAD.b}" />`;
    svgInner += `<text class="sc-tick mono" x="${tx(pv)}" y="${H - PAD.b + 18}" text-anchor="middle">${sym}${pv}</text>`;
    svgInner += `<line class="sc-grid" x1="${PAD.l}" y1="${ty(wv)}" x2="${W - PAD.r}" y2="${ty(wv)}" />`;
    svgInner += `<text class="sc-tick mono" x="${PAD.l - 10}" y="${ty(wv) + 4}" text-anchor="end">${wv}g</text>`;
  }

  svgInner += `
    <line class="sc-axis" x1="${PAD.l}" y1="${H - PAD.b}" x2="${W - PAD.r}" y2="${H - PAD.b}" />
    <line class="sc-axis" x1="${PAD.l}" y1="${PAD.t}" x2="${PAD.l}" y2="${H - PAD.b}" />
    <text class="sc-tick" x="${PAD.l + pw / 2}" y="${H - 10}" text-anchor="middle">${zh ? `硬件标价（${mkt}，不含后续订阅费）` : `Hardware List Price (${mkt}, excl. subscription)`}</text>
    <text class="sc-tick" transform="translate(18 ${PAD.t + ph / 2}) rotate(-90)" text-anchor="middle">${zh ? "标称佩戴重量 (g)" : "Stated Weight (g)"}</text>
  `;

  if (plotted.length === 0) {
    svgInner += `<text class="sc-label" x="${PAD.l + pw / 2}" y="${PAD.t + ph / 2}" text-anchor="middle">${zh ? `当前筛选在 ${mkt} 市场暂无同时披露重量与单机标价的已核实条目（绝不自动混算汇率）` : `No items with both verified weight & ${mkt} price in current filter`}</text>`;
  } else {
    plotted.forEach(p => {
      const cx = tx(p[priceKey]), cy = ty(p.weightG);
      const col = FORM_COLORS[p.form] || "var(--ink)";
      const isSel = p.id === state.selectedId;
      const anchor = cx > W - 160 ? "end" : "start";
      const dx = anchor === "end" ? -12 : 12;
      svgInner += `
        <g class="sc-node ${isSel ? "selected" : ""}" data-id="${p.id}" tabindex="0" role="button">
          <circle cx="${cx}" cy="${cy}" r="${isSel ? 8.5 : 6.5}" fill="${isSel ? "var(--ink)" : "var(--surface)"}" stroke="${col}" stroke-width="2.5" />
          <text class="sc-label" x="${cx + dx}" y="${cy + 4}" text-anchor="${anchor}">${p.name} (${sym}${p[priceKey]}, ${p.weightG}g)</text>
        </g>
      `;
    });
  }

  const missingHtml = `
    <div class="dock-box">
      <div class="dock-head">
        <h4>${zh ? "缺少当前轴公开数据（数据缺失 ≠ 0）" : "Missing Public Data for Selected Axes (Missing ≠ 0)"}</h4>
        <span class="mono">${missing.length} ${zh ? "款" : "items"}</span>
      </div>
      <div class="node-grid">
        ${missing.map(p => {
          const missReason = [];
          if (typeof p[priceKey] !== "number") missReason.push(`${mkt}标价未核实`);
          if (typeof p.weightG !== "number") missReason.push("重量未披露");
          const isSel = p.id === state.selectedId;
          return `
            <button class="mode-node ${isSel ? "selected" : ""}" data-id="${p.id}" type="button">
              <span class="node-ring" style="color:${isSel ? "var(--bg)" : (FORM_COLORS[p.form] || "var(--ink)")}"></span>
              <span>${p.name}</span>
              <span class="node-status-tag mono">${missReason.join(" · ")}</span>
            </button>
          `;
        }).join("")}
      </div>
    </div>
  `;

  document.getElementById("stage-body").innerHTML = `
    <div class="scatter-wrap"><svg class="scatter-svg" viewBox="0 0 ${W} ${H}">${svgInner}</svg></div>
    ${missingHtml}
  `;

  document.querySelectorAll("#stage-body [data-id]").forEach(el => {
    el.addEventListener("click", () => selectProduct(el.dataset.id, true));
  });
}

function renderListView(items) {
  const zh = state.lang === "zh";
  const sorted = [...items].sort((a, b) => {
    if (state.sortKey === "weight") {
      const aw = a.weightG ?? 9999, bw = b.weightG ?? 9999;
      return (aw - bw) * state.sortDir;
    }
    if (state.sortKey === "price") {
      const ap = a.priceUSD ?? 99999, bp = b.priceUSD ?? 99999;
      return (ap - bp) * state.sortDir;
    }
    return a.name.localeCompare(b.name) * state.sortDir;
  });

  document.getElementById("stage-summary").textContent = zh
    ? `结构化列表 · 共 ${sorted.length} 款 · 默认按名称字母排序（无主观综合排名）`
    : `Structured Ledger · ${sorted.length} items · Alphabetical default (no editorial rank)`;

  const qMap = Object.fromEntries(QUADRANTS.map(q => [q.id, zh ? q.titleZh : q.titleEn]));
  qMap.unclassified = zh ? "研发中 / 待归类" : "Dev / Unclassified";

  document.getElementById("stage-body").innerHTML = `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th data-sort="name">${zh ? "品牌与型号 ↕" : "Product ↕"}</th>
            <th>${zh ? "工作模式" : "Mode"}</th>
            <th>${zh ? "原声留存策略" : "Audio Policy"}</th>
            <th data-sort="weight">${zh ? "重量 ↕" : "Weight ↕"}</th>
            <th data-sort="price">${zh ? "USD 硬件价 ↕" : "USD Price ↕"}</th>
            <th>${zh ? "官网与对比" : "Links"}</th>
          </tr>
        </thead>
        <tbody>
          ${sorted.map(p => {
            const isSel = p.id === state.selectedId;
            const inCmp = state.compareIds.includes(p.id);
            return `
              <tr class="t-row ${isSel ? "selected" : ""}" data-id="${p.id}">
                <td><strong>${p.name}</strong><div class="mono" style="font-size:11px;color:var(--ink-muted)">${p.brand}</div></td>
                <td>${qMap[p.quadrant]}</td>
                <td>${zh ? p.audioPolicyLabelZh : p.audioPolicyLabelEn}</td>
                <td class="mono">${p.weightG != null ? `${p.weightG}g` : "未披露"}</td>
                <td class="mono">${p.priceUSD != null ? `$${p.priceUSD}` : "未披露"}</td>
                <td>
                  <div style="display:flex;gap:8px;align-items:center;">
                    <a class="inline-link mono" href="${p.url}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${p.domain} ↗</a>
                    <button class="chip ${inCmp ? "active" : ""}" data-cmp="${p.id}" type="button">${inCmp ? "已选" : "+对比"}</button>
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
    tr.addEventListener("click", () => selectProduct(tr.dataset.id, true));
  });
  document.querySelectorAll("#stage-body button[data-cmp]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      toggleCompare(btn.dataset.cmp);
    });
  });
}

function renderDossier(items) {
  const zh = state.lang === "zh";
  const p = PRODUCTS.find(x => x.id === state.selectedId) || items[0] || PRODUCTS[0];
  const inCmp = state.compareIds.includes(p.id);

  document.getElementById("d-brand").textContent = `${p.brand} · ${p.domain}`;
  document.getElementById("d-name").textContent = p.name;
  document.getElementById("d-version").textContent = `${p.version} · ${zh ? p.statusLabelZh : p.statusLabelEn}`;

  const urlEl = document.getElementById("d-url");
  urlEl.href = p.url;
  urlEl.textContent = zh ? `访问官网 (${p.domain}) ↗` : `Official (${p.domain}) ↗`;

  const cmpBtn = document.getElementById("d-cmp-btn");
  cmpBtn.textContent = inCmp ? (zh ? "✓ 已在对比栏" : "✓ Comparing") : (zh ? "+ 加入对比" : "+ Compare");
  cmpBtn.classList.toggle("active", inCmp);
  cmpBtn.onclick = () => toggleCompare(p.id);

  document.getElementById("d-oneliner").textContent = zh ? p.oneLinerZh : p.oneLinerEn;
  document.getElementById("d-saves").textContent = p.savesWhatZh;
  document.getElementById("d-responds").textContent = p.respondsWhereZh;

  const priceDisplay = p.priceUSD != null
    ? `$${p.priceUSD} USD（${p.priceUSDTypeZh}）`
    : (p.priceCNY != null ? `¥${p.priceCNY} CNY（${p.priceCNYTypeZh}）` : (p.priceUSDTypeZh || "未披露 / 待核实"));

  document.getElementById("d-specs").innerHTML = `
    <div class="spec-row"><span class="spec-k">${zh ? "佩戴形态" : "Form Factor"}</span><span class="spec-v">${zh ? p.formLabelZh : p.formLabelEn}</span></div>
    <div class="spec-row"><span class="spec-k">${zh ? "标称重量" : "Weight"}</span><span class="spec-v mono">${p.weightNoteZh}</span></div>
    <div class="spec-row"><span class="spec-k">${zh ? "硬件标价" : "Hardware Price"}</span><span class="spec-v">${priceDisplay}</span></div>
    <div class="spec-row"><span class="spec-k">${zh ? "订阅条件" : "Subscription"}</span><span class="spec-v">${p.subscriptionZh}</span></div>
    <div class="spec-row"><span class="spec-k">${zh ? "交付与服务" : "Service"}</span><span class="spec-v">${p.serviceLabelZh}</span></div>
  `;

  document.getElementById("d-why").textContent = p.whyHereZh;
  document.getElementById("d-evidence").textContent = `${p.evidenceLevel} · 核实于 ${p.verifiedAt}`;

  const issueTitle = encodeURIComponent(`[纠错] ${p.name} (${p.version})`);
  const issueBody = encodeURIComponent(`产品：${p.name} (${p.id})\n涉及字段：\n建议修正内容：\n公开来源 URL：\n`);
  document.getElementById("d-correct").href = `${ATLAS_META.repoIssuesUrl}?title=${issueTitle}&body=${issueBody}`;
}

function renderCompareTray() {
  const tray = document.getElementById("compare-tray");
  tray.classList.toggle("visible", state.compareIds.length > 0);
  document.getElementById("tray-count").textContent = `对比 ${state.compareIds.length}/4`;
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
    { label: "上市与服务状态", fn: p => `${p.statusLabelZh} / ${p.serviceLabelZh}` },
    { label: "佩戴形态", fn: p => p.formLabelZh },
    { label: "标称重量", fn: p => p.weightNoteZh },
    { label: "硬件标价（不含订阅）", fn: p => p.priceUSD != null ? `$${p.priceUSD} USD（${p.priceUSDTypeZh}）` : p.priceUSDTypeZh },
    { label: "订阅要求", fn: p => p.subscriptionZh },
    { label: "它保存什么（原声策略）", fn: p => p.savesWhatZh },
    { label: "它在哪里回应", fn: p => p.respondsWhereZh },
    { label: "证据来源与核实日", fn: p => `${p.evidenceLevel} (${p.verifiedAt})` },
    { label: "官方入口", fn: p => `<a class="inline-link mono" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.domain} ↗</a>` }
  ];

  document.getElementById("compare-table-wrap").innerHTML = `
    <table>
      <thead>
        <tr>
          <th style="width:150px;">同口径字段</th>
          ${list.map(p => `<th><strong>${p.name}</strong></th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr>
            <td style="color:var(--ink-muted);font-weight:500;">${r.label}</td>
            ${list.map(p => `<td>${r.fn(p)}</td>`).join("")}
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
  document.getElementById("compare-modal").classList.add("open");
}

function renderAll() {
  const items = getFilteredProducts();
  document.getElementById("scatter-market-wrap").style.display = state.view === "scatter" ? "flex" : "none";

  document.querySelectorAll(".view-tab").forEach(b => b.classList.toggle("active", b.dataset.view === state.view));
  document.querySelectorAll("[data-fgroup]").forEach(group => {
    const key = group.dataset.fgroup;
    group.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.val === state[key]));
  });
  document.querySelectorAll("[data-market]").forEach(c => c.classList.toggle("active", c.dataset.market === state.market));
  const refsBtn = document.getElementById("btn-refs");
  refsBtn.classList.toggle("active", state.includeRefs);
  refsBtn.textContent = state.includeRefs ? "含非独立硬件参照：开" : "含非独立硬件参照：关";

  if (state.view === "mode") renderModeView(items);
  else if (state.view === "scatter") renderScatterView(items);
  else renderListView(items);

  renderDossier(items);
  renderCompareTray();
}

document.addEventListener("DOMContentLoaded", () => {
  readUrlState();
  document.getElementById("search-input").value = state.query;
  renderAll();

  document.querySelectorAll(".view-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      state.view = btn.dataset.view;
      playTone(580, 0.055, 0.02);
      renderAll();
    });
  });

  document.querySelectorAll("[data-fgroup] .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const key = chip.closest("[data-fgroup]").dataset.fgroup;
      state[key] = chip.dataset.val;
      playTone(520, 0.04, 0.018);
      renderAll();
    });
  });

  document.querySelectorAll("[data-market]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.market = btn.dataset.market;
      playTone(560, 0.045, 0.02);
      renderAll();
    });
  });

  document.getElementById("btn-refs").addEventListener("click", () => {
    state.includeRefs = !state.includeRefs;
    playTone(540, 0.045, 0.02);
    renderAll();
  });

  document.getElementById("search-input").addEventListener("input", e => {
    state.query = e.target.value;
    renderAll();
  });

  const step = delta => {
    const list = getFilteredProducts();
    if (!list.length) return;
    const idx = list.findIndex(p => p.id === state.selectedId);
    const next = list[(idx + delta + list.length) % list.length];
    selectProduct(next.id, false);
  };
  document.getElementById("btn-prev").addEventListener("click", () => step(-1));
  document.getElementById("btn-next").addEventListener("click", () => step(1));

  document.addEventListener("keydown", e => {
    if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "Escape") document.getElementById("compare-modal").classList.remove("open");
  });

  document.getElementById("btn-open-compare").addEventListener("click", openCompareModal);
  document.getElementById("btn-clear-compare").addEventListener("click", () => {
    state.compareIds = [];
    renderAll();
  });
  document.getElementById("btn-close-compare").addEventListener("click", () => {
    document.getElementById("compare-modal").classList.remove("open");
  });
  document.getElementById("compare-modal").addEventListener("click", e => {
    if (e.target.id === "compare-modal") e.currentTarget.classList.remove("open");
  });

  document.getElementById("btn-share").addEventListener("click", async () => {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast("已复制当前筛选与对比链接");
    } catch (_) {
      window.history.replaceState({}, "", url);
      showToast("已将当前状态写入地址栏");
    }
    playTone(660, 0.06, 0.024);
  });

  document.getElementById("btn-theme").addEventListener("click", e => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
    e.currentTarget.textContent = dark ? "Film Dark" : "Paper Light";
    playTone(dark ? 620 : 440, 0.06, 0.02);
  });

  document.getElementById("btn-lang").addEventListener("click", e => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    e.currentTarget.textContent = state.lang === "zh" ? "EN" : "中文";
    document.getElementById("hero-h1").textContent = state.lang === "zh" ? "看见不同的 AI 可穿戴。" : "See AI Wearables Clearly.";
    document.getElementById("hero-sub").textContent = state.lang === "zh"
      ? "按场景与工作模式发现产品，按有来源的数据理解差异，前往官网形成自己的判断。"
      : "Discover products by work mode, compare sourced facts, and go straight to official brand sites.";
    playTone(560, 0.05, 0.02);
    renderAll();
  });

  document.getElementById("btn-sound").addEventListener("click", e => {
    state.sound = !state.sound;
    e.currentTarget.classList.toggle("sound-on", state.sound);
    e.currentTarget.classList.toggle("active", state.sound);
    e.currentTarget.querySelector(".sound-txt").textContent = state.sound ? "Sound · On" : "Sound · Off";
    if (state.sound) playTone(660, 0.075, 0.03);
  });
});
