(() => {
  const state = {
    meta: {},
    trades: [],
    filters: {
      mode: "All",
      month: "All",
      symbol: "All",
      result: "All",
      compliance: "All",
      search: ""
    },
    chartMetric: "r",
    breakdownGroup: "month",
    activeTrade: null,
    lightboxImages: [],
    lightboxIndex: 0
  };

  // ---------- UTILITIES ----------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const fmtR = (r) => `${r > 0 ? "+" : ""}${Number(r).toFixed(1)}R`;
  const fmtUsd = (v) => {
    const abs = Math.abs(Number(v)).toLocaleString("en-US", {
      minimumFractionDigits: Number(v) % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
    return `${v > 0 ? "+" : v < 0 ? "-" : ""}$${abs}`;
  };

  const monthLabel = (ym) => {
    const map = { "2026-10": "Oct 2026", "2026-11": "Nov 2026", "2026-12": "Dec 2026" };
    if (map[ym]) return map[ym];
    const [y, m] = ym.split("-");
    const names = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${names[parseInt(m, 10) - 1] || m} ${y}`;
  };

  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // ---------- DATA LOADING ----------
  async function loadData() {
    let data = null;
    try {
      const res = await fetch("data/trades.json", { cache: "no-store" });
      if (res.ok) data = await res.json();
    } catch {
      // Fallback to data/trades.js when opened directly via file://
    }
    if (!data && window.GOLD_CLOTH_DATA) {
      data = window.GOLD_CLOTH_DATA;
    }
    if (!data) {
      console.error("Failed to load trade data.");
      return;
    }
    state.meta = data.meta || {};
    state.trades = (data.trades || []).slice().sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
    populateDynamicFilters();
    renderHeaderMeta();
    renderAll();
  }

  function populateDynamicFilters() {
    const symSel = $("#symbolFilter");
    const existing = new Set(["All"]);
    state.trades.forEach((t) => existing.add(t.symbol));
    symSel.innerHTML = Array.from(existing)
      .map((s) => `<option value="${escapeHtml(s)}">${s === "All" ? "All Markets" : escapeHtml(s)}</option>`)
      .join("");

    // Dynamic month pills if new months get added in 2027
    const months = Array.from(new Set(state.trades.map((t) => t.month))).sort();
    const pillWrap = $("#monthPills");
    pillWrap.innerHTML =
      `<button class="pill ${state.filters.month === "All" ? "active" : ""}" data-month="All">All</button>` +
      months
        .map(
          (m) =>
            `<button class="pill ${state.filters.month === m ? "active" : ""}" data-month="${escapeHtml(m)}">${escapeHtml(monthLabel(m).split(" ")[0])}</button>`
        )
        .join("");
  }

  function renderHeaderMeta() {
    if (state.meta.strategyVersion) {
      $("#strategyMeta").textContent = `${state.meta.strategyVersion} · Tue–Fri · 10:00–11:30 ET · Fixed $${state.meta.defaultRiskUsd || 350} Shield`;
    }
    const latest = state.trades.length ? state.trades[state.trades.length - 1].date : state.meta.lastUpdated || "—";
    $("#lastUpdatedBadge").textContent = `Last Logged Session: ${latest} · ${state.trades.length} Entries`;
  }

  // ---------- FILTERING ----------
  function getFilteredTrades() {
    const { mode, month, symbol, result, compliance, search } = state.filters;
    const q = search.trim().toLowerCase();
    return state.trades.filter((t) => {
      if (mode !== "All" && t.mode !== mode) return false;
      if (month !== "All" && t.month !== month) return false;
      if (symbol !== "All" && t.symbol !== symbol) return false;
      if (result !== "All" && t.result !== result) return false;
      if (compliance === "Clean" && !t.compliant) return false;
      if (compliance === "Violation" && t.compliant) return false;
      if (q) {
        const blob = `${t.date} ${t.symbol} ${t.bias} ${t.condition} ${t.setupSummary} ${t.lesson} ${t.violation || ""} ${t.entry} ${t.exit}`.toLowerCase();
        if (!blob.includes(q)) return false;
      }
      return true;
    });
  }

  // ---------- STATS COMPUTATION ----------
  function computeStats(list) {
    const active = list.filter((t) => t.result === "Win" || t.result === "Loss");
    const wins = active.filter((t) => t.result === "Win");
    const losses = active.filter((t) => t.result === "Loss");
    const noTrades = list.filter((t) => t.result === "No Trade");

    const netR = list.reduce((s, t) => s + Number(t.rMultiple || 0), 0);
    const netUsd = list.reduce((s, t) => s + Number(t.pnlUsd || 0), 0);
    const grossWinR = wins.reduce((s, t) => s + Math.max(0, Number(t.rMultiple || 0)), 0);
    const grossLossR = Math.abs(losses.reduce((s, t) => s + Math.min(0, Number(t.rMultiple || 0)), 0));
    const pf = grossLossR > 0 ? grossWinR / grossLossR : grossWinR > 0 ? Infinity : 0;
    const wr = active.length ? (wins.length / active.length) * 100 : 0;
    const avgR = active.length ? netR / active.length : 0;

    // Best winning streak
    let bestStreak = 0;
    let curStreak = 0;
    active.forEach((t) => {
      if (t.result === "Win") {
        curStreak += 1;
        if (curStreak > bestStreak) bestStreak = curStreak;
      } else {
        curStreak = 0;
      }
    });

    // Compliance split
    const cleanActive = active.filter((t) => t.compliant);
    const cleanWins = cleanActive.filter((t) => t.result === "Win").length;
    const cleanWr = cleanActive.length ? (cleanWins / cleanActive.length) * 100 : 0;
    const leakActive = active.filter((t) => !t.compliant);
    const leakWins = leakActive.filter((t) => t.result === "Win").length;
    const leakWr = leakActive.length ? (leakWins / leakActive.length) * 100 : 0;

    const totalCharts = list.reduce((s, t) => s + (t.images ? t.images.length : 0), 0);

    return {
      total: list.length,
      activeCount: active.length,
      wins: wins.length,
      losses: losses.length,
      noTrades: noTrades.length,
      netR,
      netUsd,
      pf,
      wr,
      avgR,
      bestStreak,
      cleanActiveCount: cleanActive.length,
      cleanWins,
      cleanWr,
      leakActiveCount: leakActive.length,
      leakWins,
      leakWr,
      totalCharts
    };
  }

  // ---------- RENDER KPIs ----------
  function renderKPIs(list) {
    const s = computeStats(list);
    const pfText = s.pf === Infinity ? "∞" : s.pf.toFixed(2);
    const netClass = s.netR > 0 ? "val-gold" : s.netR < 0 ? "val-loss" : "";
    const wrClass = s.wr >= 60 ? "val-win" : s.wr >= 50 ? "val-gold" : "val-loss";

    $("#kpiGrid").innerHTML = `
      <div class="kpi-card kpi-hero">
        <div class="kpi-label">Net Return</div>
        <div class="kpi-value ${netClass}">${fmtR(s.netR)}</div>
        <div class="kpi-sub">${fmtUsd(s.netUsd)} logged · ${s.activeCount} trades</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">Win Rate</div>
        <div class="kpi-value ${wrClass}">${s.wr.toFixed(1)}%</div>
        <div class="kpi-sub">${s.wins}W · ${s.losses}L · ${s.noTrades} Dodge${s.noTrades === 1 ? "" : "s"}</div>
        <div class="kpi-bar"><div class="kpi-bar-fill" style="width:${Math.min(100, s.wr)}%"></div></div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">Expectancy &amp; PF</div>
        <div class="kpi-value">${s.avgR >= 0 ? "+" : ""}${s.avgR.toFixed(2)}R</div>
        <div class="kpi-sub">Profit Factor ${pfText} · per trade</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">Gold Cloth Edge</div>
        <div class="kpi-value val-win">${s.cleanActiveCount ? s.cleanWr.toFixed(1) + "%" : "—"}</div>
        <div class="kpi-sub">Obeyed (${s.cleanWins}W/${s.cleanActiveCount - s.cleanWins}L) vs Leak (${s.leakActiveCount ? s.leakWr.toFixed(0) + "%" : "0"})</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">Streak &amp; Proof</div>
        <div class="kpi-value val-gold">${s.bestStreak}W</div>
        <div class="kpi-sub">Best run · ${s.totalCharts} chart PNGs</div>
      </div>
    `;
  }

  // ---------- RENDER EQUITY CURVE (SVG) ----------
  function renderEquityChart(list) {
    const svg = $("#equityChart");
    const tooltip = $("#chartTooltip");
    tooltip.classList.add("hidden");

    if (!list.length) {
      svg.innerHTML = `<text x="410" y="145" text-anchor="middle" fill="#647084" font-family="JetBrains Mono" font-size="13">No sessions in current filter</text>`;
      return;
    }

    const isUsd = state.chartMetric === "usd";
    const W = 820;
    const H = 290;
    const pad = { top: 22, right: 24, bottom: 34, left: 60 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    let cum = 0;
    const pts = [{ label: "Start", val: 0, trade: null }];
    list.forEach((t) => {
      cum += isUsd ? Number(t.pnlUsd || 0) : Number(t.rMultiple || 0);
      pts.push({ label: t.date, val: cum, trade: t });
    });

    const vals = pts.map((p) => p.val);
    let minV = Math.min(0, ...vals);
    let maxV = Math.max(0, ...vals);
    if (maxV === minV) {
      maxV += 1;
      minV -= 1;
    }
    const span = maxV - minV;
    minV -= span * 0.08;
    maxV += span * 0.1;

    const xOf = (i) => pad.left + (pts.length === 1 ? plotW / 2 : (i / (pts.length - 1)) * plotW);
    const yOf = (v) => pad.top + ((maxV - v) / (maxV - minV)) * plotH;

    // Gridlines (5 ticks)
    const ticks = 5;
    let gridSvg = "";
    for (let i = 0; i <= ticks; i++) {
      const v = minV + ((maxV - minV) * i) / ticks;
      const y = yOf(v);
      const label = isUsd
        ? `${v < 0 ? "-" : ""}$${Math.abs(Math.round(v)).toLocaleString()}`
        : `${v > 0 ? "+" : ""}${v.toFixed(0)}R`;
      gridSvg += `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(255,255,255,0.055)" stroke-dasharray="3 4" />
        <text x="${pad.left - 10}" y="${y + 4}" text-anchor="end" fill="#647084" font-family="JetBrains Mono" font-size="10.5">${label}</text>
      `;
    }

    // Zero baseline
    const zeroY = yOf(0);
    gridSvg += `<line x1="${pad.left}" y1="${zeroY}" x2="${W - pad.right}" y2="${zeroY}" stroke="rgba(212,175,55,0.3)" stroke-width="1" />`;

    // X-axis sparse labels
    const xStep = Math.max(1, Math.ceil((pts.length - 1) / 6));
    let xLabelsSvg = "";
    for (let i = 1; i < pts.length; i += xStep) {
      const x = xOf(i);
      const shortDate = pts[i].label.slice(5); // MM-DD
      xLabelsSvg += `<text x="${x}" y="${H - 10}" text-anchor="middle" fill="#647084" font-family="JetBrains Mono" font-size="10">${shortDate}</text>`;
    }

    // Polyline & Area path
    const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${xOf(i).toFixed(1)} ${yOf(p.val).toFixed(1)}`).join(" ");
    const areaPath = `${linePath} L ${xOf(pts.length - 1).toFixed(1)} ${zeroY.toFixed(1)} L ${xOf(0).toFixed(1)} ${zeroY.toFixed(1)} Z`;

    // Nodes
    let nodesSvg = "";
    pts.forEach((p, i) => {
      if (!p.trade) return;
      const t = p.trade;
      const cx = xOf(i);
      const cy = yOf(p.val);
      if (t.mode === "Live") {
        nodesSvg += `<rect class="chart-node" data-idx="${i}" x="${(cx - 5.5).toFixed(1)}" y="${(cy - 5.5).toFixed(1)}" width="11" height="11" rx="2" transform="rotate(45 ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="#f3d06b" stroke="#07080b" stroke-width="1.8" />`;
      } else {
        const fill = t.result === "Win" ? "#22c55e" : t.result === "Loss" ? "#ef4444" : "#94a3b8";
        nodesSvg += `<circle class="chart-node" data-idx="${i}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.6" fill="${fill}" stroke="#07080b" stroke-width="1.6" />`;
      }
    });

    svg.innerHTML = `
      <defs>
        <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f3d06b" stop-opacity="0.26" />
          <stop offset="100%" stop-color="#d4af37" stop-opacity="0.01" />
        </linearGradient>
      </defs>
      ${gridSvg}
      ${xLabelsSvg}
      <path d="${areaPath}" fill="url(#goldArea)" />
      <path d="${linePath}" fill="none" stroke="#e5c158" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" />
      ${nodesSvg}
    `;

    // Bind hover & click
    svg.querySelectorAll(".chart-node").forEach((el) => {
      const idx = Number(el.dataset.idx);
      const pt = pts[idx];
      const t = pt.trade;

      el.addEventListener("mouseenter", (e) => {
        const resColor = t.result === "Win" ? "#22c55e" : t.result === "Loss" ? "#ef4444" : "#94a3b8";
        tooltip.innerHTML = `
          <div class="tt-head">
            <span>${t.date} · ${escapeHtml(t.symbol)}</span>
            <span style="color:${resColor}">${fmtR(t.rMultiple)}</span>
          </div>
          <div class="tt-meta">${t.mode} · ${t.bias} · ${t.condition} · ${fmtUsd(t.pnlUsd)}</div>
          <div class="tt-cum">Cumulative: ${isUsd ? fmtUsd(pt.val) : fmtR(pt.val)}</div>
        `;
        tooltip.classList.remove("hidden");
        positionTooltip(e);
      });

      el.addEventListener("mousemove", positionTooltip);
      el.addEventListener("mouseleave", () => tooltip.classList.add("hidden"));
      el.addEventListener("click", () => openTradeDrawer(t));
    });

    function positionTooltip(e) {
      const wrapRect = $("#equityChartWrap").getBoundingClientRect();
      const ttW = tooltip.offsetWidth || 210;
      const ttH = tooltip.offsetHeight || 86;
      let left = e.clientX - wrapRect.left + 14;
      let top = e.clientY - wrapRect.top - ttH - 12;
      if (left + ttW > wrapRect.width - 8) left = e.clientX - wrapRect.left - ttW - 14;
      if (top < 6) top = e.clientY - wrapRect.top + 14;
      tooltip.style.left = `${Math.max(6, left)}px`;
      tooltip.style.top = `${top}px`;
    }
  }

  // ---------- RENDER BREAKDOWN PANEL ----------
  function renderBreakdown(list) {
    const group = state.breakdownGroup;
    const buckets = new Map();

    list.forEach((t) => {
      let key;
      if (group === "month") key = monthLabel(t.month);
      else if (group === "condition") key = t.condition;
      else if (group === "symbol") key = t.symbol;
      else key = t.compliant ? "Gold Cloth Obeyed ✓" : "Rule Violation / Leak !";

      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(t);
    });

    const rows = Array.from(buckets.entries()).map(([name, items]) => {
      const s = computeStats(items);
      return { name, ...s };
    });

    if (group === "armor") {
      rows.sort((a, b) => (a.name.includes("Obeyed") ? -1 : 1));
    } else if (group !== "month") {
      rows.sort((a, b) => b.netR - a.netR);
    }

    if (!rows.length) {
      $("#breakdownList").innerHTML = `<div class="muted" style="padding:20px 0;text-align:center;">No data</div>`;
      return;
    }

    $("#breakdownList").innerHTML = rows
      .map((r) => {
        const barColor = r.netR > 0 ? (r.wr >= 75 ? "#f3d06b" : "#22c55e") : r.netR < 0 ? "#ef4444" : "#94a3b8";
        const netColor = r.netR > 0 ? "val-win" : r.netR < 0 ? "val-loss" : "muted";
        const barPct = r.activeCount ? Math.max(4, r.wr) : 100;
        return `
          <div class="bd-item">
            <div class="bd-top">
              <span class="bd-name">${escapeHtml(r.name)}</span>
              <span class="bd-stats">
                <span class="muted">${r.activeCount ? r.wr.toFixed(0) + "% WR" : "0 Trades"}</span>
                <span class="${netColor}" style="font-weight:700">${fmtR(r.netR)}</span>
              </span>
            </div>
            <div class="bd-bar-track">
              <div class="bd-bar-fill" style="width:${barPct}%;background:${barColor}"></div>
            </div>
            <div class="bd-sub">
              <span>${r.wins}W · ${r.losses}L${r.noTrades ? ` · ${r.noTrades} Dodge` : ""}</span>
              <span>${fmtUsd(r.netUsd)}</span>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // ---------- RENDER CALENDAR HEATMAP ----------
  function renderCalendar(list) {
    // Group trades by YYYY-MM-DD
    const byDate = new Map();
    list.forEach((t) => {
      if (!byDate.has(t.date)) byDate.set(t.date, []);
      byDate.get(t.date).push(t);
    });

    const months = Array.from(new Set(["2026-10", "2026-11", "2026-12", ...state.trades.map((t) => t.month)])).sort().slice(-3);

    $("#calendarGrid").innerHTML = months
      .map((ym) => {
        const [year, mon] = ym.split("-").map(Number);
        const daysInMonth = new Date(year, mon, 0).getDate();
        const monthItems = list.filter((t) => t.month === ym);
        const mNetR = monthItems.reduce((s, t) => s + Number(t.rMultiple || 0), 0);
        const netCls = mNetR > 0 ? "val-gold" : mNetR < 0 ? "val-loss" : "muted";

        // Build Mon-Fri cells
        const cells = [];
        // Find weekday of first weekday (Mon=1..Fri=5)
        let firstWeekdayCol = null;
        for (let d = 1; d <= daysInMonth; d++) {
          const dow = new Date(year, mon - 1, d).getDay(); // 0=Sun..6=Sat
          if (dow === 0 || dow === 6) continue;
          if (firstWeekdayCol === null) {
            firstWeekdayCol = dow; // 1..5
            for (let pad = 1; pad < firstWeekdayCol; pad++) {
              cells.push(`<div class="cal-cell empty"></div>`);
            }
          }
          const iso = `${ym}-${String(d).padStart(2, "0")}`;
          const dayTrades = byDate.get(iso);
          if (dayTrades && dayTrades.length) {
            const dayR = dayTrades.reduce((s, t) => s + Number(t.rMultiple || 0), 0);
            const hasLive = dayTrades.some((t) => t.mode === "Live");
            const allNT = dayTrades.every((t) => t.result === "No Trade");
            let cls = "c-win";
            if (allNT) cls = "c-nt";
            else if (dayR < 0) cls = "c-loss";
            else if (hasLive || dayR >= 3) cls = "c-gold";
            const tip = `${iso}: ${dayTrades.map((t) => `${t.symbol} ${fmtR(t.rMultiple)}`).join(", ")}`;
            cells.push(`
              <div class="cal-cell has-trade ${cls}" data-date="${iso}" title="${escapeHtml(tip)}">
                <span>${d}</span>
                <span class="cal-r">${allNT ? "0R" : fmtR(dayR).replace(".0R", "R")}</span>
              </div>
            `);
          } else {
            cells.push(`<div class="cal-cell ${dow === 1 ? "mon-off" : ""}">${d}</div>`);
          }
        }

        return `
          <div class="cal-month">
            <div class="cal-month-head">
              <span class="cal-month-title">${monthLabel(ym)}</span>
              <span class="cal-month-net ${netCls}">${monthItems.length ? fmtR(mNetR) : "—"}</span>
            </div>
            <div class="cal-weekdays">
              <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span>
            </div>
            <div class="cal-days">${cells.join("")}</div>
          </div>
        `;
      })
      .join("");

    // Bind click on calendar day
    $$(".cal-cell.has-trade").forEach((cell) => {
      cell.addEventListener("click", () => {
        const iso = cell.dataset.date;
        const matches = byDate.get(iso);
        if (matches && matches.length) {
          // Open the last/primary trade of that date
          openTradeDrawer(matches[matches.length - 1]);
        }
      });
    });
  }

  // ---------- RENDER TRADE TABLE ----------
  function renderLedger(list) {
    const tbody = $("#ledgerBody");
    const empty = $("#emptyState");
    const sorted = list.slice().reverse(); // Newest first in ledger table

    $("#ledgerCount").textContent = `Showing ${sorted.length} of ${state.trades.length} logged sessions · newest first`;

    if (!sorted.length) {
      tbody.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");

    tbody.innerHTML = sorted
      .map((t) => {
        const modeBadge = t.mode === "Live" ? `<span class="badge badge-live">LIVE</span>` : `<span class="badge badge-replay">REPLAY</span>`;
        const biasCls = t.bias === "Bullish" ? "bias-bull" : "bias-bear";
        const rCls = t.result === "Win" ? "val-win" : t.result === "Loss" ? "val-loss" : "muted";
        const execLine =
          t.result === "No Trade"
            ? `NO TRADE (10:00 O ${escapeHtml(t.open10 || "—")})`
            : `${escapeHtml(t.direction)} ${escapeHtml(t.size)} · ${escapeHtml(t.entry)} → ${escapeHtml(t.exit)}`;
        const armorHtml = t.compliant
          ? `<span class="armor-ok">✓ Obeyed</span>`
          : `<span class="armor-leak" title="${escapeHtml(t.violation || "Rule violation")}">! Leak</span>`;
        const imgCount = t.images ? t.images.length : 0;

        return `
          <tr data-id="${escapeHtml(t.id)}">
            <td>
              <div class="date-cell">
                <div class="date-main">${escapeHtml(t.date)} ${modeBadge}</div>
                <span class="date-day">${escapeHtml(t.dayOfWeek)} · ${escapeHtml(t.rank)}</span>
              </div>
            </td>
            <td><span class="sym-pill">${escapeHtml(t.symbol)}</span></td>
            <td>
              <span class="${biasCls}">${escapeHtml(t.bias)}</span>
              <span class="cond-sub">${escapeHtml(t.condition)}</span>
            </td>
            <td>
              <div class="exec-main">${execLine}</div>
              <div class="exec-sub">${escapeHtml(t.setupSummary)}</div>
            </td>
            <td class="num"><span class="r-val ${rCls}">${fmtR(t.rMultiple)}</span></td>
            <td class="num"><span class="usd-val ${rCls}">${fmtUsd(t.pnlUsd)}</span></td>
            <td>${armorHtml}</td>
            <td class="num"><span class="img-count">${imgCount ? `▣ ${imgCount}` : "—"}</span></td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll("tr").forEach((tr) => {
      tr.addEventListener("click", () => {
        const trade = state.trades.find((x) => x.id === tr.dataset.id);
        if (trade) openTradeDrawer(trade);
      });
    });
  }

  // ---------- TRADE DETAIL DRAWER ----------
  function openTradeDrawer(t) {
    state.activeTrade = t;
    const resBadge =
      t.result === "Win"
        ? `<span class="badge badge-win">WIN · ${fmtR(t.rMultiple)}</span>`
        : t.result === "Loss"
          ? `<span class="badge badge-loss">LOSS · ${fmtR(t.rMultiple)}</span>`
          : `<span class="badge badge-nt">NO TRADE · 0.0R DODGE</span>`;
    const modeBadge = t.mode === "Live" ? `<span class="badge badge-live">LIVE TRADOVATE</span>` : `<span class="badge badge-replay">MANUAL REPLAY</span>`;
    const armorBadge = t.compliant ? `<span class="badge badge-gold">✓ GOLD CLOTH OBEYED</span>` : `<span class="badge badge-warn">! RULE LEAK</span>`;

    $("#drawerBadges").innerHTML = `${modeBadge}${resBadge}${armorBadge}`;
    $("#drawerTitle").textContent = `${t.dayOfWeek} ${t.date} — ${t.symbol} (${t.bias})`;

    const violationHtml = !t.compliant
      ? `<div class="violation-alert"><strong>Rule Violation Flagged:</strong> ${escapeHtml(t.violation || "Did not follow full Gold Cloth criteria.")}</div>`
      : "";

    const galleryHtml =
      t.images && t.images.length
        ? `
          <div>
            <h4 class="subhead" style="margin-bottom:10px;">Chart Progression (${t.images.length}) — Click to Zoom</h4>
            <div class="gallery-grid">
              ${t.images
                .map(
                  (img, idx) => `
                  <div class="gallery-card" data-img-idx="${idx}">
                    <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" loading="lazy" />
                    <div class="gallery-cap">
                      <span>${idx + 1}. ${escapeHtml(img.caption)}</span>
                      <span class="muted">Zoom ↗</span>
                    </div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        `
        : `<div class="note-box"><h4>Chart Screenshots</h4><p class="muted">No TradingView PNGs attached for this replay entry yet.</p></div>`;

    const pnlCls = t.pnlUsd > 0 ? "val-win" : t.pnlUsd < 0 ? "val-loss" : "";

    const sameDay = state.trades.filter((x) => x.date === t.date);
    const daySwitcherHtml =
      sameDay.length > 1
        ? `
          <div class="day-switcher">
            <span class="day-switcher-label">${sameDay.length} sessions on ${escapeHtml(t.date)}:</span>
            <div class="day-switcher-pills">
              ${sameDay
                .map(
                  (s) => `
                  <button type="button" class="day-pill ${s.id === t.id ? "active" : ""}" data-switch-id="${escapeHtml(s.id)}">
                    ${escapeHtml(s.symbol)} · ${fmtUsd(s.pnlUsd)}
                  </button>
                `
                )
                .join("")}
            </div>
          </div>
        `
        : "";

    $("#drawerBody").innerHTML = `
      ${daySwitcherHtml}
      ${violationHtml}
      <div class="spec-grid">
        <div class="spec-box"><div class="spec-k">Direction / Size</div><div class="spec-v">${escapeHtml(t.direction)} · ${escapeHtml(t.size)}</div></div>
        <div class="spec-box"><div class="spec-k">10:00 Condition</div><div class="spec-v">${escapeHtml(t.condition)}</div></div>
        <div class="spec-box"><div class="spec-k">10:00 Open</div><div class="spec-v">${escapeHtml(t.open10 || "—")}</div></div>
        <div class="spec-box"><div class="spec-k">Entry</div><div class="spec-v">${escapeHtml(t.entry)}</div></div>
        <div class="spec-box"><div class="spec-k">Stop Loss</div><div class="spec-v">${escapeHtml(t.stop)}</div></div>
        <div class="spec-box"><div class="spec-k">Exit</div><div class="spec-v">${escapeHtml(t.exit)}</div></div>
        <div class="spec-box"><div class="spec-k">Return (R)</div><div class="spec-v ${pnlCls}">${fmtR(t.rMultiple)}</div></div>
        <div class="spec-box"><div class="spec-k">P&amp;L ($)</div><div class="spec-v ${pnlCls}">${fmtUsd(t.pnlUsd)}</div></div>
        <div class="spec-box"><div class="spec-k">Armor Rank</div><div class="spec-v val-gold">${escapeHtml(t.rank)}</div></div>
      </div>

      <div class="note-box">
        <h4>Auction &amp; Execution Breakdown</h4>
        <p>${escapeHtml(t.setupSummary)}</p>
      </div>

      ${t.didGood ? `<div class="note-box note-good"><h4>✓ What I Did Good</h4><p>${escapeHtml(t.didGood)}</p></div>` : ""}
      ${t.whyLost ? `<div class="note-box note-lost"><h4>✕ Why It Lost / Heat Note</h4><p>${escapeHtml(t.whyLost)}</p></div>` : ""}
      ${t.improveNext ? `<div class="note-box note-improve"><h4>✦ What To Do Better Next Time</h4><p>${escapeHtml(t.improveNext)}</p></div>` : ""}

      <div class="note-box">
        <h4>Key Lesson Locked In</h4>
        <p>${escapeHtml(t.lesson)}</p>
      </div>

      ${galleryHtml}
    `;

    // Bind same-day switcher pills
    $("#drawerBody").querySelectorAll(".day-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = state.trades.find((x) => x.id === btn.dataset.switchId);
        if (target) openTradeDrawer(target);
      });
    });

    // Bind lightbox clicks
    $("#drawerBody").querySelectorAll(".gallery-card").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(t.images || [], Number(card.dataset.imgIdx));
      });
    });

    $("#copyDiscordBtn").textContent = "Copy Discord";
    $("#drawerBackdrop").classList.remove("hidden");
    $("#tradeDrawer").classList.remove("hidden");
  }

  function buildDiscordMarkdown(t) {
    const lines = [
      `**${t.dayOfWeek} ${t.date} — \`${t.symbol}\` ${t.mode} ${t.direction} (${fmtUsd(t.pnlUsd)} | ${fmtR(t.rMultiple)}) — ${t.result.toUpperCase()}**`,
      ``,
      `**4H Framing:** ${t.bias} · **10:00 Condition:** ${t.condition} · **Rank:** ${t.rank}`,
      `**Execution:** ${t.direction} \`${t.size}\` @ \`${t.entry}\` → \`${t.exit}\` (SL \`${t.stop}\` · 10:00 Open \`${t.open10 || "—"}\`)`,
      `**Setup:** ${t.setupSummary}`
    ];
    if (t.didGood) lines.push(`**What I Did Good:** ${t.didGood}`);
    if (t.whyLost) lines.push(`**Why It Lost:** ${t.whyLost}`);
    if (t.improveNext) lines.push(`**What To Do Better:** ${t.improveNext}`);
    lines.push(`**Lesson:** ${t.lesson}`);
    lines.push(!t.compliant && t.violation ? `**Rule Alert:** ${t.violation}` : `**Gold Cloth Armor:** ✓ Obeyed`);
    return lines.join("\n");
  }

  // ---------- LIGHTBOX ----------
  function openLightbox(images, index) {
    if (!images.length) return;
    state.lightboxImages = images;
    state.lightboxIndex = index;
    updateLightbox();
    $("#lightbox").classList.remove("hidden");
  }

  function updateLightbox() {
    const img = state.lightboxImages[state.lightboxIndex];
    $("#lbImg").src = img.src;
    $("#lbImg").alt = img.caption;
    $("#lbCaption").textContent = `${state.lightboxIndex + 1} / ${state.lightboxImages.length} — ${img.caption}`;
    $("#lbPrev").style.visibility = state.lightboxImages.length > 1 ? "visible" : "hidden";
    $("#lbNext").style.visibility = state.lightboxImages.length > 1 ? "visible" : "hidden";
  }

  function closeOverlays() {
    $("#drawerBackdrop").classList.add("hidden");
    $("#tradeDrawer").classList.add("hidden");
    $("#logDrawer").classList.add("hidden");
    $("#playbookModal").classList.add("hidden");
    $("#lightbox").classList.add("hidden");
  }

  // ---------- LOG TRADE FORM ----------
  function initLogForm() {
    const form = $("#logTradeForm");
    const today = new Date().toISOString().slice(0, 10);
    form.elements.date.value = today;

    // Auto-calculate R when P&L or Risk changes
    const recalcR = () => {
      const risk = Number(form.elements.riskUsd.value);
      const pnl = Number(form.elements.pnlUsd.value);
      if (risk > 0 && !Number.isNaN(pnl) && form.elements.pnlUsd.value !== "") {
        form.elements.rMultiple.value = (pnl / risk).toFixed(1);
      }
    };
    form.elements.pnlUsd.addEventListener("input", recalcR);
    form.elements.riskUsd.addEventListener("input", recalcR);

    form.elements.compliant.addEventListener("change", () => {
      $("#violationField").classList.toggle("hidden", form.elements.compliant.checked);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const dateStr = fd.get("date");
      const dt = new Date(dateStr + "T12:00:00");
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const imgsRaw = String(fd.get("images") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const newTrade = {
        id: `${dateStr}-${String(fd.get("symbol")).toLowerCase().replace(/[^a-z0-9]/g, "")}-${Date.now().toString().slice(-3)}`,
        date: dateStr,
        dayOfWeek: days[dt.getDay()] || "—",
        month: dateStr.slice(0, 7),
        mode: fd.get("mode"),
        symbol: String(fd.get("symbol")).toUpperCase(),
        bias: fd.get("bias"),
        direction: fd.get("direction"),
        condition: fd.get("condition"),
        rank: fd.get("rank"),
        size: fd.get("size") || "—",
        entry: fd.get("entry") || "—",
        stop: fd.get("stop") || "—",
        exit: fd.get("exit") || "—",
        open10: fd.get("open10") || "—",
        riskUsd: Number(fd.get("riskUsd") || 350),
        pnlUsd: Number(fd.get("pnlUsd") || 0),
        rMultiple: Number(fd.get("rMultiple") || 0),
        result: fd.get("result"),
        compliant: form.elements.compliant.checked,
        violation: form.elements.compliant.checked ? null : String(fd.get("violation") || "Rule violation"),
        setupSummary: String(fd.get("setupSummary") || "Logged via Gold Cloth Web Builder."),
        lesson: String(fd.get("lesson") || "—"),
        images: imgsRaw.map((fn, i) => ({
          src: fn.startsWith("images/") ? fn : `images/${fn}`,
          caption: `Chart ${i + 1}`
        }))
      };

      state.trades.push(newTrade);
      state.trades.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
      state.meta.lastUpdated = dateStr;

      populateDynamicFilters();
      renderHeaderMeta();
      renderAll();

      const fb = $("#logFeedback");
      fb.textContent = `Added ${newTrade.date} ${newTrade.symbol} (${fmtR(newTrade.rMultiple)}) to live preview! Click "Download trades.json" and run .\\daily-commit.ps1 to push to GitHub.`;
      fb.classList.remove("hidden");
    });

    $("#downloadJsonBtn").addEventListener("click", () => {
      const payload = { meta: state.meta, trades: state.trades };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "trades.json";
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  // ---------- RENDER ALL ----------
  function renderAll() {
    const filtered = getFilteredTrades();
    renderKPIs(filtered);
    renderEquityChart(filtered);
    renderBreakdown(filtered);
    renderCalendar(filtered);
    renderLedger(filtered);
  }

  // ---------- EVENTS ----------
  function bindEvents() {
    $$(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".mode-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.filters.mode = btn.dataset.mode;
        renderAll();
      });
    });

    $("#monthPills").addEventListener("click", (e) => {
      const btn = e.target.closest(".pill");
      if (!btn) return;
      $$("#monthPills .pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.filters.month = btn.dataset.month;
      renderAll();
    });

    $("#symbolFilter").addEventListener("change", (e) => {
      state.filters.symbol = e.target.value;
      renderAll();
    });

    $("#resultFilter").addEventListener("change", (e) => {
      state.filters.result = e.target.value;
      renderAll();
    });

    $("#complianceFilter").addEventListener("change", (e) => {
      state.filters.compliance = e.target.value;
      renderAll();
    });

    $("#searchInput").addEventListener("input", (e) => {
      state.filters.search = e.target.value;
      renderAll();
    });

    $$(".panel-chart .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".panel-chart .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.chartMetric = btn.dataset.metric;
        renderEquityChart(getFilteredTrades());
      });
    });

    $$(".panel-breakdown .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".panel-breakdown .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.breakdownGroup = btn.dataset.group;
        renderBreakdown(getFilteredTrades());
      });
    });

    $("#drawerBackdrop").addEventListener("click", closeOverlays);
    $("#closeDrawerBtn").addEventListener("click", closeOverlays);
    $("#closeLogBtn").addEventListener("click", closeOverlays);
    $("#closePlaybookBtn").addEventListener("click", closeOverlays);

    $("#openPlaybookBtn").addEventListener("click", () => {
      $("#playbookModal").classList.remove("hidden");
    });

    const posterCard = $("#playbookPosterCard");
    if (posterCard) {
      posterCard.addEventListener("click", () => {
        openLightbox([{ src: "images/gold-cloth-visual-playbook.png", caption: "✦ Gold Cloth v3.0 — Visual Playbook Poster" }], 0);
      });
    }

    $("#openLogBtn").addEventListener("click", () => {
      $("#drawerBackdrop").classList.remove("hidden");
      $("#logDrawer").classList.remove("hidden");
    });

    $("#playbookModal").addEventListener("click", (e) => {
      if (e.target.id === "playbookModal") closeOverlays();
    });

    $("#copyDiscordBtn").addEventListener("click", async () => {
      if (!state.activeTrade) return;
      const md = buildDiscordMarkdown(state.activeTrade);
      try {
        await navigator.clipboard.writeText(md);
        $("#copyDiscordBtn").textContent = "Copied ✓";
        setTimeout(() => ($("#copyDiscordBtn").textContent = "Copy Discord"), 1800);
      } catch {
        prompt("Copy Discord markdown:", md);
      }
    });

    $("#lbClose").addEventListener("click", () => $("#lightbox").classList.add("hidden"));
    $("#lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") $("#lightbox").classList.add("hidden");
    });
    $("#lbPrev").addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxImages.length) % state.lightboxImages.length;
      updateLightbox();
    });
    $("#lbNext").addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxImages.length;
      updateLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeOverlays();
      if (!$("#lightbox").classList.contains("hidden")) {
        if (e.key === "ArrowLeft") $("#lbPrev").click();
        if (e.key === "ArrowRight") $("#lbNext").click();
      }
    });
  }

  bindEvents();
  initLogForm();
  loadData();
})();
