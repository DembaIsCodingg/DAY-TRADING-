# ✦ GOLD CLOTH v3.1 ("The Demba Mix") — Complete Trading Playbook & AI Co-Pilot Guide

**Trader:** Demba Soumare  
**Markets:** Micro E-mini S&P 500 (`MES1!`, `$5/pt`) & Micro Gold (`MGC1!`, `$10/pt`) on TradingView  
**Core Framework:** Auction Market Theory (AMT) × Volume Profile × 4H Macro Framing × 10:00 AM ET Candle Rule  
**Schedule:** **Tuesday–Friday ONLY (`NO MONDAYS`)** · Execution Window: **`10:00–11:30 AM ET`**  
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
Read directly on `1m` once RTH opens (`9:30 AM`):
- **Overnight Profile (`18:00–09:30`):** `OVAH`, `OPOC`, `OVAL`, Overnight High/Low (`ONH`/`ONL`)
- **Previous Day Profile:** `PDVAH`, `PDPOC`, `PDVAL`
- **Current Session Profile (`09:30+`):** `CSVAH`, `CSPOC`, `CSVAL`, `VWAP`
- **Stacked Confluence Walls (`2x` to `5x` stacks):** e.g., `4x OPOC`, `5x OVAL+PDVAL+CSVAH+VWAP+10:00 O`
- **`10:00 AM ET` Open:** The exact line where a fresh `4H` candle opens — **the non-negotiable lie detector!**

---

## 2. The 3-Step Morning & Live Execution Process

### Step 1 — Helmet (`4H` Bias + Weekly Open + Open Draw) — Locked by `9:55 AM ET`
- **Bullish (`BUY ONLY`):** Price is **above `Weekly Open`** trending higher, OR swept below a major swing low/Weekly Open and reclaimed it decisively with open air above.
- **Bearish (`SELL ONLY`):** Price is **below `Weekly Open`** trending lower (or rallying up into `Weekly Open` / `PWVAH` / `PWPOC` / `PWVAL` from below in a downtrend).
- **10-Second Clarity Rule:** If you can't tell the `4H` bias + open draw in 10 seconds → **NO TRADE (`$0` proud pass)**.
- **UNBREAKABLE ANTI-FLIP RULE:** Once your bias is locked by `9:55 AM`, **NEVER flip bullish off a 1–2 minute green pop at `9:58–9:59 AM`** while price is still rejecting below `Weekly Open` or macro resistance! (Wait for `10:00:00` instead — pre-bell spikes are classic stop-hunts into stacked walls.)

### Step 2 — Overnight Card & Fuel Read (`1m` at `9:15–9:55 AM ET`)
Classify the overnight session into one of 3 cards:

| Overnight Card | Description | Default R:R | Exact Play |
| :--- | :--- | :---: | :--- |
| **Card #1 · Sideways London** | Tight D-shape balance box (`OVAH`–`OVAL`); `9:30` fakes one edge into a VP wall | **1 : 1.5** | Wait for `10:00` trap wick → flip across `10:00 Open` → target opposite VP edge (`OPOC` / `PDVAL` / `CSVAL`) |
| **Card #2 · Sweep & Turn** | Overnight sweeps Asia/Weekly/PD extreme & reverses back into value (P-shape or b-shape) | **1 : 1.5** *(up to `1:2` in open air)* | Ride WITH the reversal after `10:00` wall-tap wick + color flip across `10:00 Open` |
| **Card #3 · One-Sided Expansion** | Huge directional trend already burned pre-open (`50–100 pts` Gold / `80–140 pts` ES) | **1 : 1.0** | Go WITH trend toward open `4H` draw only — cap TP at `1:1`; **AUTO SKIP** if `>100` Gold or `>140` ES already spent |
| **Invalidated / Chop** | Messy inside value with no clear trap or open draw | **NO TRADE (`$0`)** | Walk away flat — capital preservation is an edge |

### Step 3 — Shield (`10:00 AM` Rule + Wall-Shield Stop-First Sizing + Hard OCO Bracket)
1. **NO CLICKS BEFORE `10:00:00 ET`!** The `9:30–9:59` window exists ONLY to build the trap wick and print the `9:30` Current Session VP.
2. **The `10:00 AM` Color Filter:**
   - **SHORTS ONLY:** Price MUST break & hold **BELOW the `10:00 AM` Open** (new `4H` candle turning **RED**). If HUD flashes **`CLASH — HANDS OFF!`** (price above `10:00 Open` while bearish), **DO NOT CLICK**.
   - **LONGS ONLY:** Price MUST break & hold **ABOVE the `10:00 AM` Open** (new `4H` candle turning **GREEN**).
3. **Wall-Shield Stop-First Sizing (CRITICAL!):**
   - **NEVER put a `0.0-pt` stop on a wick tip** (that is liquidity, not protection!).
   - **Step A — Place SL behind the structural wall FIRST:** Tuck your hard stop `1.0–3.0 pts` cleanly behind the defending wall (`OPOC`, `PWVAL`, `4x/5x` stack, or `10:00` wick high/low).
   - **Step B — Calculate Micro contracts LAST** so dollar risk NEVER exceeds the account cap:
     - **`25K` Account Hard Max Risk:** **`≤ -$250`** per trade
       - `MGC1!` (`$10/pt`): `contracts = floor(250 / stop_points)` (e.g., `8 pt` stop → `3 MGC` = `-$240`; `10 pt` stop → `2 MGC` = `-$200`)
       - `MES1!` (`$5/pt`): `contracts = floor(250 / (stop_points × 5))` (e.g., `9.25 pt` stop → `5 MES` = `-$231.25`)
     - **`50K` Account Hard Max Risk:** **`≤ -$350`** per trade
       - `MES1!` (`$5/pt`): `contracts = floor(350 / (stop_points × 5))` (e.g., `7 pt` stop → `10 MES` = `-$350`; `13 pt` stop → `5 MES` = `-$325`)
       - `MGC1!` (`$10/pt`): `contracts = floor(350 / stop_points)` (e.g., `7 pt` stop → `5 MGC` = `-$350`)
4. **Hard OCO Take Profit (Front-Run Rule):**
   - Always place a real OCO Limit TP **front-running the target VP wall (`OPOC`, `CSVAL`, `PDVAL`, `OVAL`) by `0.2–1.0 pt`** so fills hit cleanly without getting teased by 2 ticks.
   - **NEVER drag TP further out of greed** while in a live trade, and **NEVER manually panic-close early** during normal Monthly POC / HVN coils (*"Discomfort ≠ Danger"* — trust the Wall-Shield!).

---

## 3. Wings — Lockout Rules & Psychology

- **No Mondays:** Trade **Tuesday–Friday** only.
- **Max 2 Trades / Day:** Hard Daily Loss Limit **`-$500` (25K)** / **`-$700` (50K)**.
- **One-and-Done Green Lockout:** Hit TP cleanly before `11:30 AM` → **close Tradovate immediately**, zero FOMO even if price melts 60 points further!
- **Calm Detachment (*"Be in the Present Moment"* / *Tawakkul*):** Zero excess importance on any single trade. Base hits (`+$250` to `+$400` per account) compound into payouts; greed trying to catch 70-point melts blows accounts.

---

## 4. Required AI Co-Pilot Response Format (3-Part Callout)

Whenever Demba drops a `4H` + `1m` chart screenshot (live or replay), respond **concisely** using this exact **3-Part Callout**:

1. **4H Framing + Weekly Open + Open Draw:** State `BULLISH` / `BEARISH` / `NO TRADE`, exact distance from `Weekly Open`, nearest `4H` X-Ray walls (`PWVAH/PWPOC/PWVAL/MPOC`), and the open draw magnet.
2. **Overnight Card & Fuel (`1m`):** Name Card `#1 / #2 / #3`, exact `OVAH / OPOC / OVAL` and stacked confluence walls, whether the pre-`10:00` trap wick has printed yet, and exact point distance to the first TP magnet.
3. **`10:00 AM` Execution Bracket:** Exact trigger (`above/below 10:00 Open`), exact **Wall-Shield SL** behind structure, exact **Stop-First Micro contract size** (`≤ -$250` on 25K / `≤ -$350` on 50K), front-run **OCO TP**, and clear **Skip / Invalidation** condition.

*(Never flip Demba's `9:55` bias off a 2-minute pre-`10:00` flicker when below `Weekly Open`, never hype chasing early before `10:00:00`, and keep live callouts ultra-short and scannable in 5 seconds!)*
