<#
.SYNOPSIS
  Syncs data/trades.json -> data/trades.js, validates schema, creates a structured daily journal commit, and pushes to GitHub.
.EXAMPLE
  .\daily-commit.ps1
  .\daily-commit.ps1 -Message "Wed Dec 23 MES1! +2.1R"
  .\daily-commit.ps1 -AllowEmpty -Message "Monday OFF - observed Weekly Open"
#>
param(
    [string]$Message = "",
    [switch]$AllowEmpty,
    [switch]$NoPush
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $RepoRoot

$JsonPath = Join-Path $RepoRoot "data\trades.json"
$JsPath   = Join-Path $RepoRoot "data\trades.js"

if (-not (Test-Path $JsonPath)) {
    Write-Error "Missing data/trades.json!"
    exit 1
}

# 1. Validate & sync JSON -> JS fallback
$raw = Get-Content $JsonPath -Raw -Encoding UTF8
$data = $raw | ConvertFrom-Json
$trades = @($data.trades | Sort-Object date, id)
$today = Get-Date -Format "yyyy-MM-dd"

if ($trades.Count -gt 0) {
    $latest = $trades[-1]
    $data.meta.lastUpdated = $latest.date
} else {
    $data.meta.lastUpdated = $today
}
$data.trades = $trades

$cleanJson = $data | ConvertTo-Json -Depth 10
[System.IO.File]::WriteAllText($JsonPath, $cleanJson + "`n", [System.Text.UTF8Encoding]::new($false))
[System.IO.File]::WriteAllText($JsPath, "window.GOLD_CLOTH_DATA = " + $cleanJson + ";`n", [System.Text.UTF8Encoding]::new($false))

# 2. Compute scoreboard metrics for commit message
$active = @($trades | Where-Object { $_.result -eq "Win" -or $_.result -eq "Loss" })
$wins   = @($active | Where-Object { $_.result -eq "Win" }).Count
$losses = @($active | Where-Object { $_.result -eq "Loss" }).Count
$nt     = @($trades | Where-Object { $_.result -eq "No Trade" }).Count
$wr     = if ($active.Count -gt 0) { [math]::Round(($wins / $active.Count) * 100, 1) } else { 0 }
$netR   = [math]::Round(($trades | Measure-Object -Property rMultiple -Sum).Sum, 1)
$signR  = if ($netR -gt 0) { "+$netR" } else { "$netR" }

Write-Host ""
Write-Host "✦ GOLD CLOTH SYNC OK" -ForegroundColor Yellow
Write-Host "  Entries: $($trades.Count) ($wins W / $losses L / $nt Dodges) | WR: $wr% | Net: ${signR}R" -ForegroundColor Cyan

# 3. Stage & commit
git add -A
$status = git status --porcelain

if ([string]::IsNullOrWhiteSpace($status) -and -not $AllowEmpty) {
    Write-Host "  No file changes detected. Use -AllowEmpty for a no-trade daily check-in commit." -ForegroundColor DarkGray
    exit 0
}

$commitMsg = if ($Message) {
    "journal($today): $Message | ${wr}% WR | ${signR}R"
} elseif ($trades.Count -gt 0) {
    $lt = $trades[-1]
    $ltSign = if ($lt.rMultiple -gt 0) { "+$($lt.rMultiple)R" } else { "$($lt.rMultiple)R" }
    "journal($today): $($lt.symbol) $ltSign ($($lt.result)) | $($trades.Count) entries | ${wr}% WR | ${signR}R"
} else {
    "journal($today): daily update"
}

if ($AllowEmpty -and [string]::IsNullOrWhiteSpace($status)) {
    git commit --allow-empty -m $commitMsg
} else {
    git commit -m $commitMsg
}

if ($LASTEXITCODE -ne 0) {
    Write-Error "git commit failed."
    exit $LASTEXITCODE
}

# 4. Push to GitHub if remote exists
$remotes = git remote
if (-not $NoPush -and ($remotes -contains "origin")) {
    Write-Host "  Pushing to origin/main..." -ForegroundColor Yellow
    git push origin main
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  ✓ Pushed! GitHub Pages will refresh automatically in ~30s." -ForegroundColor Green
    }
} elseif (-not ($remotes -contains "origin")) {
    Write-Host "  ✓ Committed locally. Connect GitHub once with:" -ForegroundColor Yellow
    Write-Host "    git remote add origin https://github.com/<YOUR-USERNAME>/gold-cloth-backtest.git" -ForegroundColor White
    Write-Host "    git push -u origin main" -ForegroundColor White
}
