# ✦ GOLD CLOTH v3.2 ("The Demba Mix") — Complete Trading Playbook & AI Co-Pilot Guide

**Trader:** Demba Soumare  
**Markets:** Micro E-mini S&P 500 (`MES1!`, `$5/pt`) & Micro Gold (`MGC1!`, `$10/pt`) on TradingView  
**Core Framework:** Auction Market Theory (AMT) × Volume Profile × 4H Macro Framing × 10:00 AM ET Candle Rule  
**Schedule:** **Tuesday–Friday ONLY (`NO MONDAYS`)** · Execution Window: **`10:00–11:30 AM ET`** *(Key Macros: `9:50–10:10` & `10:50–11:10 ET`)*  
**Live Archive & Audited Data:**
- Interactive Dashboard: https://dembaiscodingg.github.io/DAY-TRADING-/
- Complete Machine-Readable Trade Log (`44` sessions · `32W / 10L / 2 Dodges` · `76.2%` WR · `+58.1R` Net · `6/6` Live Streak): https://dembaiscodingg.github.io/DAY-TRADING-/data/trades.json

---

## 1. The "X-Ray" Timeframe Split (Macro vs. Intraday)

TradingView's `1m` chart runs out of historical bars after ~5–10 days, which causes Monthly and older Weekly profiles to shift or disappear on `1m`. Conversely, `4H` candles are too coarse to compute exact overnight or `10:00 AM` levels. **Always split the chart by job:**

### A. On `4H` (Macro X-Ray Map — Update Weekly, Bold Solid Lines)
Mark **only the 2–3 nearest macro levels** close to current price:
- **Weekly Open** (blue stepped line — the #1 macro directional divider!)
- **Previous Week Profile:** `PWVAH`, `PWPOC`, `PWVAL` (red solid lines)
- **Monthly Profile:** `MVAH`, `MPOC`, `MVAL` (white solid lines)
- **Rule:** Macro lines are **major ceilings/floors & TP destinations** — NEVER chase shorts straight into `MPOC` support or longs straight into `PWVAH`/`Weekly Open` resistance!

### B. On `1m` (Intraday Execution — Prep `9:15–10:00 AM ET`, Thin Dotted Lines)
Read directly on `1m` via **`AMT + VP Market Framing v3.2`** once RTH opens (`9:30 AM`):
- **Overnight Profile (`18:00–09:30`):** `OVAH`, `OPOC`, `OVAL`, Overnight High/Low (`ONH`/`ONL`)
- **Previous Day Profile:** `PDVAH`, `PDPOC`, `PDVAL`
- **Current Session Profile (`09:30+`):** `CSVAH`, `CSPOC`, `CSVAL`, `VWAP`
- **Time & Price Context Anchors (v3.2):**
  - **`10:00 AM ET` Open:** The exact line where a fresh `4H` candle opens — **the non-negotiable lie detector!**
  - **Previous Day's `10:00 AM` Open (`P10:00`):** Auto-carried forward on `1m` & fed into the stack engine — when pre-`10:00` candle bodies reject it near `OVAH/OVAL/PDVAL`, it flags an elite reversal pivot.
  - **Prior `4:14 PM` RTH Close (`4:14 C`) & `9:30–9:59` H/L (`MES1!`):** Auto-plotted TP/gap-fill cross-checks (`10:00 AM` reversals frequently magnetize straight into the `9:30` extreme or unfilled RTH gap).
- **Stacked Confluence Walls (`2x` to `5x` stacks):** e.g., `4x OPOC`, `5x OVAL+PDVAL+CSVAH+VWAP+10:00 O`.

---

## 2. The 3-Step Morning & Live Execution Process

### Step 1 — Helmet (`4H` Bias + Calendar Gate + Open Draw) — Locked by `9:55 AM ET`
- **Low-Prob Calendar & Weekly Gates (v3.2):** Before reading bias, tag today **`LOW-PROB (1:1 TP Cap, 30–50% Smaller Risk, or $0 Skip)`** if ANY of these apply:
  1. **Day *BEFORE* Tier-1 News (`CPI`, `FOMC`, `NFP`)** — smart money coils range ahead of the catalyst.
  2. **Bank Holidays / Light Holiday Sessions**.
  3. **Post-Expansion Thursday (*Seek & Destroy*):** Tue–Wed already smashed the main Weekly/Monthly VP target.
- **Bullish (`BUY ONLY`):** Price is **above `Weekly Open`** trending higher, OR swept below a major swing low/Weekly Open and reclaimed it decisively with open air above.
- **Bearish (`SELL ONLY`):** Price is **below `Weekly Open`** trending lower (or rallying up into `Weekly Open` / `PWVAH` / `PWPOC` / `PWVAL` from below in a downtrend).
- **10-Second Clarity + Opposing View Rule:** If you can't tell the `4H` bias + open draw in 10 seconds—or both bull and bear arguments look equally plausible → **NO TRADE (`$0` proud pass)**.
- **UNBREAKABLE ANTI-FLIP RULE:** Once bias is locked by `9:55 AM`, **NEVER flip bullish off a 1–2 minute green pop at `9:58–9:59 AM`** while price is still rejecting below `Weekly Open` or macro resistance!

### Step 2 — Overnight Card & "Look Left" Purge Check (`1m` at `9:15–9:55 AM ET`)
Classify the overnight session into one of 3 cards:

| Overnight Card | Description | Default R:R | Exact Play |
| :--- | :--- | :---: | :--- |
| **Card #1 · Sideways London** | Tight D-shape box (`OVAH`–`OVAL`); `9:30` fakes one edge into a VP wall | **1 : 1.5** | Wait for `10:00` trap wick → body-close flip across `10:00 Open` → target opposite VP edge (`OPOC` / `PDVAL` / `CSVAL` / `9:30 H/L`) |
| **Card #2 · Sweep & Turn** | Overnight sweeps Asia/Weekly/PD extreme & reverses back into value (`P`/`b`-shape) | **1 : 1.5** *(up to `1:2` in open air)* | Ride WITH the reversal after `10:00` wall-tap wick + body-close flip across `10:00 Open` |
| **Card #3 · One-Sided Expansion** | Huge directional trend already burned pre-open (`50–100 pts` Gold / `80–140 pts` ES) | **1 : 1.0** | Go WITH trend toward unreached `4H` draw only — cap TP at `1:1`; **AUTO SKIP** if `>100` Gold or `>140` ES spent |
| **Invalidated / Idiot Box** | Messy inside value with overlapping wicks & zero displacement | **NO TRADE (`$0`)** | Walk away flat — capital preservation is an edge |

- **"Look Left" Purge Check (`9:55 AM`, Auto-Tracked on HUD v3.2):**
  - **Bearish:** Did `9:30–9:59` already sweep `ONH`? **YES (`Single Purge`)** → `10:00` can expand right away on clean break below `10:00 Open`. **NO (`ONH Intact`)** → expect a `10:00` **Double Purge** up first; do NOT click tick #1 at `10:00:05`!
  - **Bullish:** Did `9:30–9:59` already sweep `ONL`? **YES (`Single Purge`)** → ready on clean reclaim above `10:00 Open`. **NO (`ONL Intact`)** → expect a `10:00` flush first!
  - **Optional `MES1!` Tie-Breaker:** Glance at `MNQ1!` at `ONH`/`ONL` sweeps — SMT divergence adds A+ conviction (never a standalone entry).

### Step 3 — Shield (`10:00 AM` Body-Close Rule + Wall-Shield Stop-First Sizing + Hard OCO Bracket)
1. **NO CLICKS BEFORE `10:00:00 ET`!** `9:30–9:59` exists strictly to print the trap wick and build the `9:30` Current Session VP.
2. **The `10:00 AM` Body-Close Filter & Macro Windows:**
   - Require a **`1m`/`5m` candle body close** cleanly on your bias side of `10:00 AM` Open (not a 10-second wick poke!). If HUD flashes **`CLASH — HANDS OFF!`**, DO NOT CLICK.
   - **Key Macro Windows (shaded subtly on v3.2):** **`9:50–10:10 ET`** (primary trap-to-trigger flip) and **`10:50–11:10 ET`** (secondary reversal break if `10:00–10:30` coils — stay patient before your `11:30` cutoff!).
3. **Wall-Shield Stop-First Sizing (CRITICAL!):**
   - **NEVER put a `0.0-pt` stop on a wick tip** (liquidity, not protection!).
   - **Step A — Place SL behind the structural wall FIRST:** Tuck hard stop `1.0–3.0 pts` cleanly behind the defending wall (`OPOC`, `PWVAL`, `4x–5x` stack, or `10:00` wick high/low).
   - **Step B — Calculate Micro contracts LAST** (`Contracts = floor(MaxRisk / (SL_pts × $/pt))`):
     - **`25K` Account Hard Max Risk:** **`≤ -$250`** per trade (`MGC1! $10/pt`, `MES1! $5/pt`)
     - **`50K` Account Hard Max Risk:** **`≤ -$350`** per trade (`≤17.5%` of `$2,000` drawdown)
   - **Pre-Loss "Dead Money" Acceptance:** Verbally accept `-1R` across your full fleet as *already spent* before clicking.
4. **Hard OCO Take Profit (Front-Run Rule):**
   - Front-run target VP walls (`OPOC`, `CSVAL`, `PDVAL`, `OVAL`, or `9:30 H/L`) by **`0.2–1.0 pt`**.
   - **NEVER drag TP further out of greed** and **NEVER panic-close early** during normal Monthly POC / HVN coils (*"Discomfort ≠ Danger"* — *"you become stupider after entry"*).

---

## 3. Wings — Lockout Rules, Psychology & Prop-Firm Discipline

- **No Mondays:** Trade **Tuesday–Friday** only.
- **Hide Dollar P&L:** Display **Points / Ticks only** in Tradovate (especially across a 5-account fleet so multiplied dollar swings don't trigger cortisol!).
- **Max 2 Trades / Day + Mandatory `2–5` Min Post-SL Cooldown (v3.2):** After ANY stop-out, **hands off the mouse for 2–5 minutes** (stand up / breathe / reset physiology) before evaluating Trade #2. Hard DLL **`-$500` (25K)** / **`-$700` (50K)**.
- **One-and-Done Green Lockout (`≤ 11:30 AM`):** Hit TP → **close Tradovate immediately**, zero chart-peeking into PM chop, zero FOMO even if price melts 60 pts further!
- **Prop-Firm Payout Rule (v3.2):** Request **full/max eligible payouts** instead of small `$200–$500` pulls that burn your `3–5` payout counter into an early Live cushion reset. Scale strictly on S-Tier firms (**Tradeify**, **Lucid**, **FundedNext Futures**).
- **Calm Detachment (*"Be in the Present Moment"* / *Tawakkul*):** Reward yourself for **rule adherence**, not P&L. Zero excess importance on any single trade or payout day.

---

## 4. Required AI Co-Pilot Response Format (3-Part Callout)

Whenever Demba drops `4H` + `1m` chart screenshots (live or replay), respond **concisely** using this exact **3-Part Callout**:

1. **4H Framing + Weekly Open + Calendar Gate + Open Draw:** State `BULLISH` / `BEARISH` / `NO TRADE` (plus Low-Prob Day flag if Pre-News/Holiday/Post-Exp Thu), exact distance from `Weekly Open`, nearest `4H` X-Ray walls (`PWVAH/PWPOC/PWVAL/MPOC`), and the open draw magnet.
2. **Overnight Card, Look-Left Purge & Fuel (`1m`):** Name Card `#1 / #2 / #3`, exact `OVAH / OPOC / OVAL` + `Prev 10:00 Open` / stacked walls, whether `ONH/ONL` was already swept (**Single vs. Double Purge**), and exact points to Magnet #1 (cross-checking `9:30 H/L` & `4:14 C`).
3. **`10:00 AM` Execution Bracket:** Exact **body-close trigger** (`above/below 10:00 Open`, noting `9:50–10:10` / `10:50–11:10` macros), **Wall-Shield SL** behind structure, exact **Stop-First Micro size** (`≤ -$250` 25K / `≤ -$350` 50K), front-run **OCO TP**, and explicit **Skip / Invalidation** rule.
