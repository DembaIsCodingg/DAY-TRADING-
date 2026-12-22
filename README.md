# ✦ GOLD CLOTH — AMT × VP Backtest & Live Archive

Minimalist static web archive tracking **Auction Market Theory + Volume Profile + 4H Market Framing** backtests and live futures executions (`MES1!`, `ES1!`, `MGC1!`), hosted on **GitHub Pages** and updated via daily discipline commits.

- **Live Website:** https://dembaiscodingg.github.io/DAY-TRADING-/
- **Repository:** https://github.com/DembaIsCodingg/DAY-TRADING-

## Features
- **Live KPI Strip:** Net `R`, Dollar P&L, Win Rate, Profit Factor, Expectancy, Best Streak, and **Gold Cloth Rule-Compliance Edge** (`Obeyed` vs `Leak`).
- **Interactive SVG Equity Curve:** Toggle `R-Multiple` vs `$ P&L`, hover any session node, click to open its visual breakdown.
- **Edge Attribution:** Breakdown by Month, `10:00 AM` Condition (`Trap Set`, `No Wick Yet`, `ON Expansion`, `Invalidated`), Market, and Armor Compliance.
- **Activity Calendar Heatmap:** Mon–Fri session strip (Mondays intentionally shaded `OFF`).
- **Visual Chart Archive + Lightbox:** 70+ authentic TradingView chart screenshots with fullscreen zoom & keyboard navigation (`←` / `→` / `Esc`) and 1-click **Copy Discord Review**.
- **Built-in Gold Cloth v2 Playbook** & **`+ Log Trade` Preview Builder**.

## Daily Commit Workflow

### Option A — Terminal Interactive Logger (Fastest)
```powershell
.\add-trade.ps1
```
Prompts for trade specs + chart PNG paths, copies images into `images/`, updates `data/trades.json` & `data/trades.js`, commits, and pushes straight to GitHub Pages.

### Option B — Quick Daily Sync & Push
After editing `data/trades.json` (or dropping a downloaded `trades.json` from the web `+ Log Trade` button):
```powershell
.\daily-commit.ps1
```

### Option C — No-Trade / Monday Off Discipline Commit
Keep the daily GitHub streak green even when doing nothing is the best trade:
```powershell
.\daily-commit.ps1 -AllowEmpty -Message "Monday OFF — observed Weekly Open"
```

## GitHub Pages (One-Time Activation)
In GitHub: **Settings → Pages → Build and deployment → Branch: `main` / `/ (root)` → Save**. Every daily push updates https://dembaiscodingg.github.io/DAY-TRADING-/ automatically in ~30 seconds.
