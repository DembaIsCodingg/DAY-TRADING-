<#
.SYNOPSIS
  Interactive helper to log a new backtest or live session into data/trades.json, copy optional TradingView screenshots into images/, and run daily-commit.ps1.
#>
$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $RepoRoot

Write-Host ""
Write-Host "✦ GOLD CLOTH — LOG NEW SESSION" -ForegroundColor Yellow
Write-Host "----------------------------------------" -ForegroundColor DarkGray

$defaultDate = Get-Date -Format "yyyy-MM-dd"
$date      = Read-Host "Date [$defaultDate]"
if ([string]::IsNullOrWhiteSpace($date)) { $date = $defaultDate }
$dayOfWeek = (Get-Date $date).ToString("ddd")
$month     = $date.Substring(0, 7)

$mode      = Read-Host "Mode (Backtest / Live) [Backtest]"
if ([string]::IsNullOrWhiteSpace($mode)) { $mode = "Backtest" }

$symbol    = (Read-Host "Symbol (MES1! / MGC1! / ES1!) [MES1!]").ToUpper()
if ([string]::IsNullOrWhiteSpace($symbol)) { $symbol = "MES1!" }

$bias      = Read-Host "4H Bias (Bullish / Bearish / Balance) [Bullish]"
if ([string]::IsNullOrWhiteSpace($bias)) { $bias = "Bullish" }

$direction = Read-Host "Direction (Long / Short / None) [Long]"
if ([string]::IsNullOrWhiteSpace($direction)) { $direction = "Long" }

$condition = Read-Host "10:00 Condition (Trap Set / No Wick Yet / ON Expansion / Invalidated) [Trap Set]"
if ([string]::IsNullOrWhiteSpace($condition)) { $condition = "Trap Set" }

$result    = Read-Host "Result (Win / Loss / No Trade) [Win]"
if ([string]::IsNullOrWhiteSpace($result)) { $result = "Win" }

$rank      = Read-Host "Armor Rank (Gold (A+) / Silver (A) / Bronze (B) / No Trade) [Gold (A+)]"
if ([string]::IsNullOrWhiteSpace($rank)) { $rank = "Gold (A+)" }

$size      = Read-Host "Size (e.g. 7 MES / 5 MGC / 0) [7 MES]"
if ([string]::IsNullOrWhiteSpace($size)) { $size = "7 MES" }

$open10    = Read-Host "10:00 Open Price"
$entry     = Read-Host "Entry Price (or —)"
$stop      = Read-Host "Stop Loss (or —)"
$exit      = Read-Host "Exit Price (or —)"

$riskStr   = Read-Host "Risk USD [350]"
$riskUsd   = if ([string]::IsNullOrWhiteSpace($riskStr)) { 350 } else { [double]$riskStr }

$pnlStr    = Read-Host "P&L USD (e.g. 350 or -350 or 0) [0]"
$pnlUsd    = if ([string]::IsNullOrWhiteSpace($pnlStr)) { 0 } else { [double]$pnlStr }

$calcR     = if ($riskUsd -gt 0) { [math]::Round($pnlUsd / $riskUsd, 1) } else { 0 }
$rStr      = Read-Host "Return R [$calcR]"
$rMult     = if ([string]::IsNullOrWhiteSpace($rStr)) { $calcR } else { [double]$rStr }

$compStr   = Read-Host "Obeyed Gold Cloth Rules? (y/n) [y]"
$compliant = ($compStr -ne "n" -and $compStr -ne "N")
$violation = if ($compliant) { $null } else { Read-Host "Rule Violation / Leak" }

$summary   = Read-Host "Setup & Auction Summary"
$lesson    = Read-Host "Key Lesson"

# Optional screenshots
$images = @()
Write-Host "Optional: paste full file path(s) to chart PNGs (press Enter on empty line when done):" -ForegroundColor DarkGray
$idx = 1
while ($true) {
    $imgPath = (Read-Host "  Chart #$idx path (blank to finish)").Trim('"')
    if ([string]::IsNullOrWhiteSpace($imgPath)) { break }
    if (Test-Path $imgPath) {
        $ext = [System.IO.Path]::GetExtension($imgPath)
        $dstName = "$date-$($symbol.ToLower() -replace '[^a-z0-9]','')-$('{0:D2}' -f $idx)$ext"
        Copy-Item $imgPath (Join-Path $RepoRoot "images\$dstName") -Force
        $cap = Read-Host "  Caption for Chart #$idx"
        if ([string]::IsNullOrWhiteSpace($cap)) { $cap = "Chart #$idx" }
        $images += [PSCustomObject]@{ src = "images/$dstName"; caption = $cap }
        $idx++
    } else {
        Write-Host "  File not found: $imgPath" -ForegroundColor Red
    }
}

$slug = ($symbol.ToLower() -replace '[^a-z0-9]', '')
$id = "$date-$slug-$(Get-Date -Format 'HHmm')"

$entryObj = [PSCustomObject]@{
    id           = $id
    date         = $date
    dayOfWeek    = $dayOfWeek
    month        = $month
    mode         = $mode
    symbol       = $symbol
    bias         = $bias
    direction    = $direction
    condition    = $condition
    rank         = $rank
    size         = $size
    entry        = if ($entry) { $entry } else { "—" }
    stop         = if ($stop) { $stop } else { "—" }
    exit         = if ($exit) { $exit } else { "—" }
    open10       = if ($open10) { $open10 } else { "—" }
    riskUsd      = $riskUsd
    pnlUsd       = $pnlUsd
    rMultiple    = $rMult
    result       = $result
    compliant    = $compliant
    violation    = $violation
    setupSummary = $summary
    lesson       = $lesson
    images       = $images
}

$JsonPath = Join-Path $RepoRoot "data\trades.json"
$data = (Get-Content $JsonPath -Raw -Encoding UTF8) | ConvertFrom-Json
$list = New-Object System.Collections.ArrayList
foreach ($t in $data.trades) { [void]$list.Add($t) }
[void]$list.Add($entryObj)
$data.trades = $list.ToArray()

[System.IO.File]::WriteAllText($JsonPath, ($data | ConvertTo-Json -Depth 10) + "`n", [System.Text.UTF8Encoding]::new($false))
Write-Host "✓ Saved $id to data/trades.json!" -ForegroundColor Green

$pushNow = Read-Host "Run daily-commit.ps1 and push to GitHub now? (y/n) [y]"
if ($pushNow -ne "n" -and $pushNow -ne "N") {
    & (Join-Path $RepoRoot "daily-commit.ps1")
}
