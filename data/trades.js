window.GOLD_CLOTH_DATA = {
    "meta":  {
                 "title":  "GOLD CLOTH",
                 "subtitle":  "AMT × Volume Profile Backtest \u0026 Live Archive",
                 "owner":  "Demba Soumare",
                 "strategyVersion":  "Gold Cloth v3 (4H + Weekly Open × 3 Cards × 10:00 Rule)",
                 "lastUpdated":  "2026-12-30",
                 "defaultRiskUsd":  350,
                 "dailyLockoutUsd":  700
             },
    "trades":  [
                   {
                       "id":  "2026-10-01-mes-1",
                       "date":  "2026-10-01",
                       "dayOfWeek":  "Thu",
                       "month":  "2026-10",
                       "mode":  "Backtest",
                       "symbol":  "MES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "4 MES",
                       "entry":  "7,698.25",
                       "stop":  "7,718.75",
                       "exit":  "7,681.00",
                       "open10":  "7,711.50",
                       "riskUsd":  355,
                       "pnlUsd":  345,
                       "rMultiple":  1.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Shorted top of lower D-shape beneath 2x CSVAH + 10:00 Open (7,711.50) with zero heat.",
                       "lesson":  "Exact $350 Micro sizing (4 MES on a buffered 20-pt stop) kept drawdown calm and delivered an effortless 1:1 opener.",
                       "images":  [
                                      {
                                          "src":  "images/2026-10-01-01-4h.png",
                                          "caption":  "4H Bearish Helmet Framing below Weekly Open"
                                      },
                                      {
                                          "src":  "images/2026-10-01-02-exec.png",
                                          "caption":  "1m Execution \u0026 Clean Target Hit (+$345)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-10-02-mes-1",
                       "date":  "2026-10-02",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-10",
                       "mode":  "Backtest",
                       "symbol":  "MES1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "ON Expansion",
                       "rank":  "Gold (A+)",
                       "size":  "7 MES",
                       "entry":  "7,792.25",
                       "stop":  "7,782.00",
                       "exit":  "7,802.25",
                       "open10":  "7,791.00",
                       "riskUsd":  358,
                       "pnlUsd":  350,
                       "rMultiple":  1.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Sniper buy limit at OPOC (7,792.25) after HUD flipped LONGS ONLY (\u003e10:00); 1:1 TP into OVAH.",
                       "lesson":  "Overnight already rallied +80 pts — respecting Condition #3 by taking a clean 1:1 internal scalp at OVAH locked profit cleanly.",
                       "images":  [
                                      {
                                          "src":  "images/2026-10-02-01-4h.png",
                                          "caption":  "4H Bullish Framing after V-Shaped Recovery"
                                      },
                                      {
                                          "src":  "images/2026-10-02-02-pre.png",
                                          "caption":  "Pre-Open +80pt Overnight Expansion Context"
                                      },
                                      {
                                          "src":  "images/2026-10-02-03-exec.png",
                                          "caption":  "Sniper Limit at OPOC -\u003e 1:1 TP at OVAH (+$350)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-10-06-mes-1",
                       "date":  "2026-10-06",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-10",
                       "mode":  "Backtest",
                       "symbol":  "MES1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "No Wick Yet",
                       "rank":  "Bronze (B)",
                       "size":  "14 MES",
                       "entry":  "7,883.50",
                       "stop":  "7,878.50",
                       "exit":  "7,878.50",
                       "open10":  "7,876.00",
                       "riskUsd":  350,
                       "pnlUsd":  -350,
                       "rMultiple":  -1.0,
                       "result":  "Loss",
                       "compliant":  false,
                       "violation":  "Chased thin yellow air (No Wick Yet) + tight 5-pt SL on 14 MES",
                       "setupSummary":  "Bought thin yellow air +12 pts above CSVAH after a straight +105-pt run with zero lower wick.",
                       "lesson":  "Birth of Condition #2 (No Wick Yet): when 9:30 runs straight with bias, NEVER chase at 10:00 — wait for the lower wick first! Hard $350 stop saved the account.",
                       "images":  [
                                      {
                                          "src":  "images/2026-10-06-01-stop.png",
                                          "caption":  "Stopped Out in Thin Yellow Air Above Value"
                                      },
                                      {
                                          "src":  "images/2026-10-06-02-rewind.png",
                                          "caption":  "10:08 Rewind Showing Zero Lower Wick"
                                      },
                                      {
                                          "src":  "images/2026-10-06-03-after.png",
                                          "caption":  "Post-Wick Continuation Proving Condition #2"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-10-08-mes-1",
                       "date":  "2026-10-08",
                       "dayOfWeek":  "Thu",
                       "month":  "2026-10",
                       "mode":  "Backtest",
                       "symbol":  "MES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "No Wick Yet",
                       "rank":  "Gold (A+)",
                       "size":  "7 MES",
                       "entry":  "7,831.50",
                       "stop":  "7,840.00",
                       "exit":  "7,820.50",
                       "open10":  "7,831.50",
                       "riskUsd":  297.5,
                       "pnlUsd":  385,
                       "rMultiple":  1.3,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Waited patiently for 10:00 upper wick (7,844) to fail back below 10:00 Open; four A+ markers at 3x CSPOC+VWAP+10:00 O.",
                       "lesson":  "Waiting for price to cross back below 10:00 Open cannot cost you money — if it never returns, you lose $0; when it does, you get zero heat.",
                       "images":  [
                                      {
                                          "src":  "images/2026-10-08-01-4h.png",
                                          "caption":  "4H Bearish Helmet Framing"
                                      },
                                      {
                                          "src":  "images/2026-10-08-02-exec.png",
                                          "caption":  "10:45 Reclaim Below 10:00 Open -\u003e Zero-Heat TP (+$385)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-10-09-mes-1",
                       "date":  "2026-10-09",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-10",
                       "mode":  "Backtest",
                       "symbol":  "MES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Bronze (B)",
                       "size":  "7 MES",
                       "entry":  "7,837.50",
                       "stop":  "7,845.75",
                       "exit":  "7,845.75",
                       "open10":  "7,836.00",
                       "riskUsd":  350,
                       "pnlUsd":  -350,
                       "rMultiple":  -1.0,
                       "result":  "Loss",
                       "compliant":  false,
                       "violation":  "HUD hidden — shorted above green 10:00 Open (CLASH)",
                       "setupSummary":  "Shorted above 10:00 Open (7,836.00) after price swept 7,828 thin tail and flipped the 4H candle green.",
                       "lesson":  "NEVER turn off the Gold Cloth HUD! Re-enabling it showed CLASH — HANDS OFF! flashing red right before the entry.",
                       "images":  [
                                      {
                                          "src":  "images/2026-10-09-01-4h.png",
                                          "caption":  "4H Bearish Lower Highs"
                                      },
                                      {
                                          "src":  "images/2026-10-09-02-open.png",
                                          "caption":  "10:00 AM Setup Before Reclaim"
                                      },
                                      {
                                          "src":  "images/2026-10-09-03-stop.png",
                                          "caption":  "Stopped Above Green 10:00 Open"
                                      },
                                      {
                                          "src":  "images/2026-10-09-04-hud.png",
                                          "caption":  "HUD Turned Back On — Flashed CLASH"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-10-13-mgc-1",
                       "date":  "2026-10-13",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-10",
                       "mode":  "Backtest",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "No Wick Yet",
                       "rank":  "Gold (A+)",
                       "size":  "6 MGC",
                       "entry":  "4,192.2",
                       "stop":  "4,197.8",
                       "exit":  "4,186.3",
                       "open10":  "4,192.3",
                       "riskUsd":  336,
                       "pnlUsd":  354,
                       "rMultiple":  1.1,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Condition #2 mirror on Micro Gold: waited for 4,196.7 top wick, shorted 2x OVAL + 10:00 Open retest.",
                       "lesson":  "Buffering the stop past the real swing wick (4,197.8) survived a classic 4,196.7 double purge by 1.1 full points and paid cleanly.",
                       "images":  [
                                      {
                                          "src":  "images/2026-10-13-01-4h.png",
                                          "caption":  "MGC 4H Bearish Below Weekly Open (4,221)"
                                      },
                                      {
                                          "src":  "images/2026-10-13-02-clash.png",
                                          "caption":  "10:00 AM No Wick Yet — Obeying CLASH"
                                      },
                                      {
                                          "src":  "images/2026-10-13-03-flip.png",
                                          "caption":  "Top Wick Printed \u0026 Flip to SHORTS ONLY"
                                      },
                                      {
                                          "src":  "images/2026-10-13-04-exec.png",
                                          "caption":  "Buffered SL Survived Double Purge -\u003e TP (+$354)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-03-es-1",
                       "date":  "2026-11-03",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Bronze (B)",
                       "size":  "1 ES",
                       "entry":  "7,589.00",
                       "stop":  "7,594.00",
                       "exit":  "7,594.00",
                       "open10":  "7,591.25",
                       "riskUsd":  250,
                       "pnlUsd":  -250,
                       "rMultiple":  -1.0,
                       "result":  "Loss",
                       "compliant":  false,
                       "violation":  "Entered before clean close below 7,583 OVAH",
                       "setupSummary":  "First short attempt at 7,589 before price accepted below OVAH (7,583).",
                       "lesson":  "Wait for confirmed acceptance below stacked VP before clicking sell.",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-03-01-4h.png",
                                          "caption":  "4H Bearish Framing"
                                      },
                                      {
                                          "src":  "images/2026-11-03-02-open.png",
                                          "caption":  "10:00 AM Setup Context"
                                      },
                                      {
                                          "src":  "images/2026-11-03-03-result.png",
                                          "caption":  "Reclaim Above 10:00 Open (7,591.25)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-03-es-2",
                       "date":  "2026-11-03",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Bronze (B)",
                       "size":  "1 ES",
                       "entry":  "7,586.50",
                       "stop":  "No Bracket SL",
                       "exit":  "7,591.50+",
                       "open10":  "7,591.25",
                       "riskUsd":  250,
                       "pnlUsd":  -250,
                       "rMultiple":  -1.0,
                       "result":  "Loss",
                       "compliant":  false,
                       "violation":  "No hard bracket SL — held through green 10:00 Open reclaim",
                       "setupSummary":  "Second short at 7,586.50 ran against us without a hard bracket SL as 4H flipped green.",
                       "lesson":  "ALWAYS attach a hard bracket SL on entry. Once 10:00 Open reclaims green, bears are dead.",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-03-03-result.png",
                                          "caption":  "Reclaim Above 10:00 Open Without Bracket SL"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-04-es-1",
                       "date":  "2026-11-04",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "ON Expansion",
                       "rank":  "Silver (A)",
                       "size":  "1 ES",
                       "entry":  "7,715.25",
                       "stop":  "7,705.25",
                       "exit":  "7,725.25",
                       "open10":  "7,715.00",
                       "riskUsd":  250,
                       "pnlUsd":  250,
                       "rMultiple":  1.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Classic +240pt overnight expansion — grabbed a clean +10pt (+40t) internal scalp off 10:00 Open.",
                       "lesson":  "Recognized pre-open fuel was burned; took +1.0R and exited right before NY reversed to 7,699.50.",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-04-01-4h.png",
                                          "caption":  "4H Bullish V-Shaped Displacement"
                                      },
                                      {
                                          "src":  "images/2026-11-04-02-open.png",
                                          "caption":  "10:00 Open Stack After Overnight Expansion"
                                      },
                                      {
                                          "src":  "images/2026-11-04-03-exec.png",
                                          "caption":  "Clean +10pt Scalp Locked Before Reversal (+1.0R)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-05-es-0",
                       "date":  "2026-11-05",
                       "dayOfWeek":  "Thu",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bullish",
                       "direction":  "None",
                       "condition":  "Invalidated",
                       "rank":  "No Trade",
                       "size":  "0",
                       "entry":  "—",
                       "stop":  "—",
                       "exit":  "—",
                       "open10":  "7,580.00",
                       "riskUsd":  0,
                       "pnlUsd":  0,
                       "rMultiple":  0.0,
                       "result":  "No Trade",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Came in Bullish, but 9:30 crashed -127 pts vertically through 7,626 Weekly Open before 10:00 AM.",
                       "lesson":  "Waiting to 10:00 AM saved us from a -350pt crash down to 7,350! Doing nothing is an elite position.",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-05-01-4h.png",
                                          "caption":  "Pre-Open Bull Flag Above Weekly Open"
                                      },
                                      {
                                          "src":  "images/2026-11-05-02-crash.png",
                                          "caption":  "9:30 Vertical Liquidation Invalidating Bullish Bias"
                                      },
                                      {
                                          "src":  "images/2026-11-05-03-saved.png",
                                          "caption":  "Aftermath: -230pt Further Dump Dodged ($0 Lost)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-06-es-1",
                       "date":  "2026-11-06",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Silver (A)",
                       "size":  "1 ES",
                       "entry":  "7,451.00",
                       "stop":  "7,461.00",
                       "exit":  "7,461.00",
                       "open10":  "7,461.50",
                       "riskUsd":  250,
                       "pnlUsd":  -250,
                       "rMultiple":  -1.0,
                       "result":  "Loss",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "First short entry at 7,451 clipped on a clean double purge up to 7,461.50.",
                       "lesson":  "Normal -1R cost of doing business — respected the hard stop and stayed calm for the re-entry.",
                       "images":  [

                                  ]
                   },
                   {
                       "id":  "2026-11-06-es-2",
                       "date":  "2026-11-06",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "1 ES",
                       "entry":  "7,461.50",
                       "stop":  "7,472.50",
                       "exit":  "7,422.75",
                       "open10":  "7,461.50",
                       "riskUsd":  250,
                       "pnlUsd":  875,
                       "rMultiple":  3.5,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Re-entered cleanly at 7,461.50 after double purge and caught full LVN flush to 7,422.75 (CSVAL).",
                       "lesson":  "Max 2 trades rule exists for this exact moment: recovering -1R with a +3.5R home run (+2.5R net day).",
                       "images":  [

                                  ]
                   },
                   {
                       "id":  "2026-11-11-es-1",
                       "date":  "2026-11-11",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "1 ES",
                       "entry":  "7,601.50",
                       "stop":  "7,596.50",
                       "exit":  "7,632.25",
                       "open10":  "7,601.50",
                       "riskUsd":  250,
                       "pnlUsd":  1537.5,
                       "rMultiple":  6.1,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Monster trade: Bullish bias, sniper fill at CSVAL sweep with hard $250 SL, rode green 4H body +30.75 pts (+123t).",
                       "lesson":  "Letting a clean Condition #1 winner run through the 4H expansion pays for six full stop-outs in a single morning.",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-11-01-4h.png",
                                          "caption":  "4H Bullish Structure"
                                      },
                                      {
                                          "src":  "images/2026-11-11-02-exec.png",
                                          "caption":  "Sniper CSVAL Entry -\u003e +30.75pt (+6.1R) Monster Win"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-12-es-1",
                       "date":  "2026-11-12",
                       "dayOfWeek":  "Thu",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "1 ES",
                       "entry":  "7,607.25",
                       "stop":  "7,597.25",
                       "exit":  "7,666.50",
                       "open10":  "7,607.25",
                       "riskUsd":  250,
                       "pnlUsd":  1475,
                       "rMultiple":  5.9,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Caught 3x OPOC + CSVAL at 7,607.25 and rode the entire 4H body +59.25 pts to 7,666.50 high.",
                       "lesson":  "Logged conservatively at +5.9R (10-pt MES stop model; +$2,962.50 actual on 1 ES). Back-to-back 5R+ wins!",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-12-01-4h.png",
                                          "caption":  "4H Bullish Trend Way Above Weekly Open"
                                      },
                                      {
                                          "src":  "images/2026-11-12-02-mid.png",
                                          "caption":  "3x OPOC + CSVAL Sniper Fill"
                                      },
                                      {
                                          "src":  "images/2026-11-12-03-exit.png",
                                          "caption":  "Full +59.25pt Ride to 7,666.50 (+5.9R)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-13-es-1",
                       "date":  "2026-11-13",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Silver (A)",
                       "size":  "1 ES",
                       "entry":  "7,551.75",
                       "stop":  "7,557.25",
                       "exit":  "7,535.00",
                       "open10":  "7,565.00",
                       "riskUsd":  250,
                       "pnlUsd":  750,
                       "rMultiple":  3.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Skipped 9:30 breakdown, didn\u0027t chase 7,581; shorted top of lower D-shape at 7,551.75 for +16.75 pts (+67t).",
                       "lesson":  "Refusing to chase and limiting the top edge of the lower D-shape gave a clean +3.0R right before the 7,555 bounce.",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-13-01-open.png",
                                          "caption":  "9:30 -60pt Breakdown Avoided"
                                      },
                                      {
                                          "src":  "images/2026-11-13-02-4h.png",
                                          "caption":  "4H Triple Rejection Breakdown"
                                      },
                                      {
                                          "src":  "images/2026-11-13-03-exec.png",
                                          "caption":  "Lower D-Shape Top Edge Short (+3.0R)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-17-es-1",
                       "date":  "2026-11-17",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "1 ES",
                       "entry":  "7,419.50",
                       "stop":  "7,429.50",
                       "exit":  "7,359.25",
                       "open10":  "7,432.75",
                       "riskUsd":  250,
                       "pnlUsd":  1500,
                       "rMultiple":  6.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "10:00 Open (7,432.75) A+ trap, sniper entry at 4x OVAL+PDVAL+CSPOC, zero drawdown for +60.25 pts.",
                       "lesson":  "4-level VP stack + Bearish 4H below Weekly Open = institutional freight train (+6.0R conservative; +$3,012.50 on 1 ES).",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-17-01-4h.png",
                                          "caption":  "4H Clean Breakdown Below Weekly Open"
                                      },
                                      {
                                          "src":  "images/2026-11-17-02-exec.png",
                                          "caption":  "4x Stack Sniper Entry — Zero Drawdown"
                                      },
                                      {
                                          "src":  "images/2026-11-17-03-exit.png",
                                          "caption":  "Actual Exit at 7,359.25 (+60.25 pts / +6.0R)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-18-es-1",
                       "date":  "2026-11-18",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "1 ES",
                       "entry":  "7,358.50",
                       "stop":  "7,368.75",
                       "exit":  "7,319.75",
                       "open10":  "7,374.50",
                       "riskUsd":  250,
                       "pnlUsd":  1025,
                       "rMultiple":  4.1,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Double A+ trap under 10:00 Open (7,374.50), buffered 10.25-pt SL, zero heat straight to 7,320 equal lows (+155t).",
                       "lesson":  "Six wins in a row! Targeting clear 4H equal lows (7,320) turned a routine short into +4.1R.",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-18-01-exec.png",
                                          "caption":  "Double A+ Trap -\u003e Exact 7,320 Equal Lows (+4.1R)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-19-es-1",
                       "date":  "2026-11-19",
                       "dayOfWeek":  "Thu",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "1 ES",
                       "entry":  "7,406.25",
                       "stop":  "7,415.50",
                       "exit":  "7,332.00",
                       "open10":  "7,402.00",
                       "riskUsd":  250,
                       "pnlUsd":  2000,
                       "rMultiple":  8.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Selling masterclass: clean bracket SL (7,415.50), zero panic, rode -250pt crash for +74.25 pts (+297 ticks).",
                       "lesson":  "Seven straight wins! Best trade of the archive (+8.0R / +$3,712.50 actual on 1 ES) from simply trusting the hard bracket.",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-19-01-4h.png",
                                          "caption":  "4H Helmet Read Below Weekly Open"
                                      },
                                      {
                                          "src":  "images/2026-11-19-02-open.png",
                                          "caption":  "10:00 AM Setup After 9:30 Upper Spike"
                                      },
                                      {
                                          "src":  "images/2026-11-19-03-mid.png",
                                          "caption":  "Clean Bracket Execution — Zero Panic"
                                      },
                                      {
                                          "src":  "images/2026-11-19-04-exit.png",
                                          "caption":  "Selling Masterclass Exit at 7,332.00 (+8.0R)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-20-es-1",
                       "date":  "2026-11-20",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "1 ES",
                       "entry":  "7,157.25",
                       "stop":  "7,172.75",
                       "exit":  "7,097.50",
                       "open10":  "7,204.25",
                       "riskUsd":  250,
                       "pnlUsd":  950,
                       "rMultiple":  3.8,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "10:00 Open rejected 7,210 thin tail; patient entry below CSPOC, zero heat, rode red 4H body +59.75 pts (+239t).",
                       "lesson":  "Eight straight wins \u0026 a perfect 4-for-4 Week 3 (+21.9R in a single week!).",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-20-01-exec.png",
                                          "caption":  "Patient Entry Below CSPOC -\u003e +239 Ticks (+3.8R)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-24-es-1",
                       "date":  "2026-11-24",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "1 ES",
                       "entry":  "7,216.75",
                       "stop":  "7,233.00",
                       "exit":  "7,176.00",
                       "open10":  "7,228.50",
                       "riskUsd":  250,
                       "pnlUsd":  625,
                       "rMultiple":  2.5,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "9:30 fake-out into 7,240 thin yellow tail, 10:00 Open (7,228.50) rejected twice; buffered 16.25-pt SL untouched.",
                       "lesson":  "NINE STRAIGHT WINS (+40R+ peak)! Price ran +60.75 pts (+3.7R max); logged conservatively at +2.5R TP.",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-24-01-4h.png",
                                          "caption":  "Bearish Weekly AMD Framing"
                                      },
                                      {
                                          "src":  "images/2026-11-24-02-exec.png",
                                          "caption":  "Nine Straight Wins — Buffered SL Untouched (+2.5R)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-27-es-1",
                       "date":  "2026-11-27",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bullish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Bronze (B)",
                       "size":  "1 ES",
                       "entry":  "7,236.25",
                       "stop":  "No Bracket SL",
                       "exit":  "7,246.25+",
                       "open10":  "7,227.75",
                       "riskUsd":  250,
                       "pnlUsd":  -250,
                       "rMultiple":  -1.0,
                       "result":  "Loss",
                       "compliant":  false,
                       "violation":  "Flipped Bullish -\u003e Bearish \u0026 shorted above green 10:00 Open",
                       "setupSummary":  "Came in Bullish, got scared by 9:30 dump into 7,227 thin tail, flipped Bearish and shorted above green 10:00 Open.",
                       "lesson":  "Birth of the Unbreakable Rule: NEVER flip bias mid-morning and NEVER short above a green 10:00 Open!",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-27-01-4h.png",
                                          "caption":  "Original 4H Bullish Read"
                                      },
                                      {
                                          "src":  "images/2026-11-27-02-dump.png",
                                          "caption":  "9:30 Fake-Out Dump Into Thin Tail"
                                      },
                                      {
                                          "src":  "images/2026-11-27-03-trap.png",
                                          "caption":  "Shorted Above Green 10:00 Open (7,227.75)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-11-27-es-2",
                       "date":  "2026-11-27",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-11",
                       "mode":  "Backtest",
                       "symbol":  "ES1!",
                       "bias":  "Bullish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Bronze (B)",
                       "size":  "1 ES",
                       "entry":  "7,239.25",
                       "stop":  "No Bracket SL",
                       "exit":  "7,255.00+",
                       "open10":  "7,227.75",
                       "riskUsd":  250,
                       "pnlUsd":  -250,
                       "rMultiple":  -1.0,
                       "result":  "Loss",
                       "compliant":  false,
                       "violation":  "Second counter-bias short above green 10:00 Open",
                       "setupSummary":  "Doubled down short at 7,239.25 fighting both original Bullish bias and green 4H candle.",
                       "lesson":  "Every single red day in November came from violating the 10:00 Open color rule. Respecting it went 10-for-10!",
                       "images":  [
                                      {
                                          "src":  "images/2026-11-27-04-after.png",
                                          "caption":  "Full Green 4H Rally Proving the Unbreakable Rule"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-01-mgc-1",
                       "date":  "2026-12-01",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-12",
                       "mode":  "Backtest",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "5 MGC",
                       "entry":  "3,652.2",
                       "stop":  "3,659.2",
                       "exit":  "3,645.2",
                       "open10":  "3,652.5",
                       "riskUsd":  350,
                       "pnlUsd":  350,
                       "rMultiple":  1.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Solo December opener: clean 5 MGC sniper short at 3,652.2 -\u003e 3,645.2 with exact fixed $350 bracket.",
                       "lesson":  "Clean, boring execution kicks off a 4-for-4 December Week 1 sweep.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-01-01-exec.png",
                                          "caption":  "Tue Dec 01 Sniper Short (+$350) \u0026 Dec 02 Context"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-02-mgc-1",
                       "date":  "2026-12-02",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-12",
                       "mode":  "Backtest",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "5 MGC",
                       "entry":  "3,682.4",
                       "stop":  "3,689.4",
                       "exit":  "3,675.4",
                       "open10":  "3,683.0",
                       "riskUsd":  350,
                       "pnlUsd":  350,
                       "rMultiple":  1.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "08:30 spiked into thin yellow tail above Weekly Open (3,684.0) and rejected; sniped short at 3,682.4 -\u003e 3,675.4.",
                       "lesson":  "Shorting right beneath Weekly Open + 10:00 Open gave immediate downside displacement into thin LVN.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-02-01-pre.png",
                                          "caption":  "Weekly Open Rejection Trap Setup (3,684.0)"
                                      },
                                      {
                                          "src":  "images/2026-12-02-02-4h.png",
                                          "caption":  "Dec Week 1 4H Chart Showing Tue/Wed/Thu Wins"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-03-mgc-1",
                       "date":  "2026-12-03",
                       "dayOfWeek":  "Thu",
                       "month":  "2026-12",
                       "mode":  "Backtest",
                       "symbol":  "MGC1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "ON Expansion",
                       "rank":  "Gold (A+)",
                       "size":  "5 MGC",
                       "entry":  "3,788.7",
                       "stop":  "3,781.2",
                       "exit":  "3,795.7",
                       "open10":  "3,788.0",
                       "riskUsd":  350,
                       "pnlUsd":  350,
                       "rMultiple":  1.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Identified BOTH Condition #2 (No Wick Yet) and Condition #3 (ON Expansion) solo; bought reclaim of 10:00 Open (3,788.0) for 1:1 TP.",
                       "lesson":  "100/100 solo execution — price pulled straight back to 3,789 right after tagging the exact 1:1 bracket TP!",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-03-01-4h.png",
                                          "caption":  "4H Context — 3-for-3 Week 1"
                                      },
                                      {
                                          "src":  "images/2026-12-03-02-exec.png",
                                          "caption":  "1m Reclaim of 10:00 Open -\u003e Exact 1:1 TP (+$350)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-04-mgc-1",
                       "date":  "2026-12-04",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-12",
                       "mode":  "Backtest",
                       "symbol":  "MGC1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "No Wick Yet",
                       "rank":  "Gold (A+)",
                       "size":  "5 MGC",
                       "entry":  "3,751.3",
                       "stop":  "3,744.3",
                       "exit":  "3,758.3",
                       "open10":  "3,749.9",
                       "riskUsd":  350,
                       "pnlUsd":  350,
                       "rMultiple":  1.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "9:30 ran straight up with no wick; waited through 10:00–10:25 sweep to 3,736.5, then longed 2x CSPOC + 10:00 Open reclaim with zero drawdown.",
                       "lesson":  "4-for-4 (100% WR, +$1,400) Week 1 sweep — both Bearish and Bullish days executed calmly with zero chasing.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-04-01-4h.png",
                                          "caption":  "4H Bullish Engulfing off Weekly Open (3,684)"
                                      },
                                      {
                                          "src":  "images/2026-12-04-02-sweep.png",
                                          "caption":  "10:00–10:25 Lower Wick Sweep Into Thin Yellow Tail"
                                      },
                                      {
                                          "src":  "images/2026-12-04-03-exec.png",
                                          "caption":  "Zero-Drawdown Reclaim of 10:00 Open (+$350)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-09-mgc-1",
                       "date":  "2026-12-09",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-12",
                       "mode":  "Backtest",
                       "symbol":  "MGC1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "No Wick Yet",
                       "rank":  "Bronze (B)",
                       "size":  "5 MGC",
                       "entry":  "3,811.9",
                       "stop":  "3,804.9",
                       "exit":  "3,818.9",
                       "open10":  "3,817.7",
                       "riskUsd":  350,
                       "pnlUsd":  350,
                       "rMultiple":  1.0,
                       "result":  "Win",
                       "compliant":  false,
                       "violation":  "Rule Watch: bought while HUD flashed CLASH below red 10:00 Open",
                       "setupSummary":  "Caught a +$350 bounce right into 10:00 Open (3,817.7) ceiling just before Gold topped and dumped to 3,660.",
                       "lesson":  "Paid in Replay, but flagged non-compliant: NEVER buy beneath a red 10:00 Open during CLASH live — this was the exact macro top!",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-09-01-exec.png",
                                          "caption":  "Escaped Into 10:00 Open Ceiling During Red CLASH"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-10-mgc-1",
                       "date":  "2026-12-10",
                       "dayOfWeek":  "Thu",
                       "month":  "2026-12",
                       "mode":  "Backtest",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "3 MGC",
                       "entry":  "3,782.6",
                       "stop":  "3,791.0",
                       "exit":  "3,770.8",
                       "open10":  "3,789.2",
                       "riskUsd":  252,
                       "pnlUsd":  354,
                       "rMultiple":  1.4,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "9:30 upper wick already printed at 3,812; front-ran OVAL (3,784.4) resistance under red 10:00 Open for +118 ticks.",
                       "lesson":  "When the trap wick already printed before 10:00, simply short the clean retest below 10:00 Open while 4H is solid red.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-10-01-4h.png",
                                          "caption":  "4H Failed Breakout Above 3,840 -\u003e Below Weekly Open"
                                      },
                                      {
                                          "src":  "images/2026-12-10-02-exec.png",
                                          "caption":  "Easy Money: Front-Ran OVAL Under Red 10:00 Open (+118t)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-11-mgc-0",
                       "date":  "2026-12-11",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-12",
                       "mode":  "Backtest",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "None",
                       "condition":  "No Wick Yet",
                       "rank":  "No Trade",
                       "size":  "0",
                       "entry":  "—",
                       "stop":  "—",
                       "exit":  "—",
                       "open10":  "3,710.8",
                       "riskUsd":  0,
                       "pnlUsd":  0,
                       "rMultiple":  0.0,
                       "result":  "No Trade",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "9:30 crashed -40 pts straight down (No Wick Yet); 10:22 reclaimed 10:00 Open (3,710.8) and NEVER returned below.",
                       "lesson":  "Live proof of \u0027what if it never comes back?\u0027: HUD flashed CLASH — HANDS OFF! -\u003e 0 trades, $0 lost while shorts got squeezed to 3,733+!",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-11-01-4h.png",
                                          "caption":  "4H Bearish Below Weekly Open"
                                      },
                                      {
                                          "src":  "images/2026-12-11-02-saved.png",
                                          "caption":  "Obeyed CLASH — Dodged Full Short Squeeze ($0 Lost)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-18-gc-1",
                       "date":  "2026-12-18",
                       "dayOfWeek":  "Fri",
                       "month":  "2026-12",
                       "mode":  "Backtest",
                       "symbol":  "GC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Silver (A)",
                       "size":  "1 GC (Wrong Contract)",
                       "entry":  "3,650.4",
                       "stop":  "No Bracket SL",
                       "exit":  "3,662.3",
                       "open10":  "3,650.5",
                       "riskUsd":  350,
                       "pnlUsd":  -1190,
                       "rMultiple":  -1.0,
                       "result":  "Loss",
                       "compliant":  false,
                       "violation":  "Loaded full-size GC1! ($100/pt) instead of MGC1! ($10/pt) + No SL",
                       "setupSummary":  "Valid 10:40 A+ short attempt under 10:00 Open (3,650.5), squeezed by triple higher lows at CSVAL (3,648.5).",
                       "lesson":  "Valid A+ setups still lose ~30% of the time — ALWAYS verify Micro contract (MGC1!) and hard $350 bracket SL before clicking!",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-18-01-loss.png",
                                          "caption":  "Full-Size GC1! Squeeze Without Bracket SL (-$1,190)"
                                      },
                                      {
                                          "src":  "images/2026-12-18-02-1m.png",
                                          "caption":  "1m Zoom: Valid 10:40 A+ Attempt Defeated by Triple Higher Lows"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-22-mes-live-1",
                       "date":  "2026-12-22",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MES1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "10 MES (50K Funded)",
                       "entry":  "7,370.75",
                       "stop":  "7,366.50",
                       "exit":  "7,380.00",
                       "open10":  "7,370.50",
                       "riskUsd":  350,
                       "pnlUsd":  462.5,
                       "rMultiple":  1.3,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "First live Gold Cloth trade! 08:30 swept Monday low (7,368) \u0026 reclaimed Weekly Open (7,380). Sat through 10:00 flush to 7,357 obeying CLASH + NO FLIP, then sniped 10:00 Open reclaim (7,370.75 -\u003e 7,380.00) with ZERO ticks drawdown.",
                       "lesson":  "Patience through CLASH + refusing to flip Bearish at 7,360 turned a trap morning into +$462.50 real money. Next polish: tighten sizing to 7-8 MES (\u003c= $350 buffered SL) and run Tradovate Group Trade.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-22-01-4h.png",
                                          "caption":  "9:16 AM — 4H Weekly AMD Sweep \u0026 Reclaim Above 7,380"
                                      },
                                      {
                                          "src":  "images/2026-12-22-02-base.png",
                                          "caption":  "9:54 AM — Clean D-Shape Base Around 2x OVAL + CSPOC"
                                      },
                                      {
                                          "src":  "images/2026-12-22-03-clash.png",
                                          "caption":  "10:01 AM — Saved by Waiting for 10:00 Close \u0026 CLASH"
                                      },
                                      {
                                          "src":  "images/2026-12-22-04-wick.png",
                                          "caption":  "10:14 AM — Deep Yellow Tail to 7,357 Forming 4H Lower Wick"
                                      },
                                      {
                                          "src":  "images/2026-12-22-05-exec.png",
                                          "caption":  "10:28 AM — Sniper Long @ 7,370.75 -\u003e 7,380.00 (+$462.50, 0 MAE)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-22-mes-live-2",
                       "date":  "2026-12-22",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MES1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "Trap Set",
                       "rank":  "Silver (A)",
                       "size":  "10 MES (25K Eval #1)",
                       "entry":  "7,380.25",
                       "stop":  "7,373.25",
                       "exit":  "7,384.50",
                       "open10":  "7,370.50",
                       "riskUsd":  350,
                       "pnlUsd":  202.5,
                       "rMultiple":  0.6,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "25K Eval #1 live continuation long on Weekly Open (7,380.00) retest at 10:19 while 4H held bright green above 10:00 Open. Locked +4.25 pts (+$202.50 net after fees) right beneath 2x CSVAH + VWAP (7,386) resistance before the 10:35 reversal.",
                       "lesson":  "Smart profit-taking right under 7,386 resistance before MES dumped back to 7,367.75. Next step: enable Tradovate Group Trade so one single A+ fill at 7,370.75 mirrors across all 3 accounts automatically.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-22-eval1-exec.png",
                                          "caption":  "25K Eval #1 — Long 10 MES @ 7,380.25 -\u003e 7,384.50 (+$202.50 Net)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-22-mes-live-3",
                       "date":  "2026-12-22",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MES1!",
                       "bias":  "Bullish",
                       "direction":  "Long",
                       "condition":  "Trap Set",
                       "rank":  "Silver (A)",
                       "size":  "10 MES (25K Eval #2)",
                       "entry":  "7,380.00",
                       "stop":  "7,373.00",
                       "exit":  "7,385.50",
                       "open10":  "7,370.50",
                       "riskUsd":  350,
                       "pnlUsd":  265.0,
                       "rMultiple":  0.8,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "25K Eval #2 live continuation long filled to the exact tick at Weekly Open (7,380.00) and exited at 7,385.50 (+5.50 pts / +$265.00 net after fees) right beneath 2x CSVAH + VWAP (7,386) before the entire morning move reversed.",
                       "lesson":  "3-for-3 green accounts on Day 1 Live (+$930.00 combined across 50K Funded + two 25K Evals)! Connecting all accounts via Tradovate Group Trade will keep every account on the exact same A+ entry.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-22-eval2-exec.png",
                                          "caption":  "25K Eval #2 — Long 10 MES @ 7,380.00 -\u003e 7,385.50 (+$265.00 Net)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-23-mgc-live-1",
                       "date":  "2026-12-23",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Silver (A)",
                       "size":  "8 MGC + 3 MGC (50K Funded)",
                       "entry":  "3,593.3 / 3,592.8",
                       "stop":  "3,598.0 / 3,596.3",
                       "exit":  "3,598.0 / 3,596.3",
                       "open10":  "3,596.6",
                       "riskUsd":  350,
                       "pnlUsd":  -497.6,
                       "rMultiple":  -1.4,
                       "result":  "Loss",
                       "compliant":  false,
                       "violation":  "Entered 1.7 pts early leaving 0.0-pt stop buffer past 3,598.4 wick; manually closed Trade #2 early in fear at 3,596.3",
                       "setupSummary":  "Picked MGC1! Bearish over choppy MES1!. 9:45 PMI news trapped buyers right at 3,606.5 (OVAL) and 10:02 rejected 2x CSPOC+10:00 O (3,596.6). Got teased by 2 ticks on the initial 10:03 flush to 3,581.5, then shorted 8 MGC @ 3,593.3 on the bounce (clipped at 3,598.0 on the 10:44 sweep to 3,598.6) and manually closed a 3 MGC re-entry early at 3,596.3 right before Gold dropped to 3,589.4.",
                       "didGood":  "100/100 market selection \u0026 directional read (picked MGC1! Bearish over choppy MES1!, called the exact 3,606.5 OVAL trap). Zero clicks before 10:00 AM, zero chasing when teased at 3,589.0, kept hard bracket SL attached on Trade #1, and obeyed the Max-2 Wings lockout at -$497.60 (well inside $700 daily limit, leaving the 50K Funded virtually breakeven at -$35 on the week!).",
                       "whyLost":  "1) Entered at 3,593.3 instead of the true upper edge (3,595.0) beneath 10:00 Open (3,596.6) — stealing 1.7 pts of stop buffer so 3,598.0 got tagged by 2 ticks on the 10:44 stop-run (3,598.6). 2) On Trade #2 (3 MGC @ 3,592.8), adrenaline made me panic-close at 3,596.3 right under 10:00 Open resistance one minute before it dropped back to 3,592.",
                       "improveNext":  "1) Front-run developing CSVAL by 0.5 pts on MGC so the initial A+ flush doesn\u0027t tease by 2 ticks. 2) Wait for the true upper edge near 10:00 Open (like Account #3\u0027s 3,595.0) so SL sits cleanly buffered past the swing wick (3,599.3+). 3) Never manually close a live bracket out of fear. 4) Set up Tradovate Group Trade so one clean A+ fill mirrors across all 3 accounts.",
                       "lesson":  "Better entry = wider stop buffer for the exact same $350 risk. Account #3 proved the exact same idea paid +$380.80 when entered at 3,595.0 with a buffered 3,599.3 stop!",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-23-01-trap.png",
                                          "caption":  "9:48 AM — 9:45 PMI News Spiked \u0026 Rejected 3,606.5 (OVAL) to the Tick"
                                      },
                                      {
                                          "src":  "images/2026-12-23-02-tease.png",
                                          "caption":  "10:15 AM — Teased by 2 Ticks on Developing CSVAL Before Flush to 3,581.5"
                                      },
                                      {
                                          "src":  "images/2026-12-23-03-50k-stop.png",
                                          "caption":  "10:43 AM — 50K Funded Clipped at 3,598.0 (0.0 Buffer) on 3,598.6 Stop-Run"
                                      },
                                      {
                                          "src":  "images/2026-12-23-04-50k-final.png",
                                          "caption":  "11:00 AM — 50K Funded Final Summary (-$497.60 Net) \u0026 Max-2 Lockout Enforced"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-23-mgc-live-2",
                       "date":  "2026-12-23",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Silver (A)",
                       "size":  "7 MGC (25K Eval #1)",
                       "entry":  "3,593.4",
                       "stop":  "3,598.4",
                       "exit":  "3,598.4",
                       "open10":  "3,596.6",
                       "riskUsd":  350,
                       "pnlUsd":  -425.4,
                       "rMultiple":  -1.2,
                       "result":  "Loss",
                       "compliant":  false,
                       "violation":  "Entered 1.6 pts early at 3,593.4 leaving zero buffer past the 3,598.4 wick tip — clipped by 2 ticks on 3,598.6 sweep",
                       "setupSummary":  "25K Eval #1 short 7 MGC @ 3,593.4 (after a tiny -$56 early fill at 3,589.5 -\u003e 3,590.3). Reached +$189 open profit before the 10:44 stop-run wicked to 3,598.6, tagging the exact 3,598.4 stop by 2 ticks before Gold flushed to 3,589.4.",
                       "didGood":  "Kept hard bracket SL intact at 3,598.4 without widening it, stayed disciplined after the stop-out with ZERO revenge Trade #2 on this account, and kept the account completely safe inside drawdown limits.",
                       "whyLost":  "Placed SL directly ON the 10:02 wick tip (3,598.4) with 0.0 buffer because entering early at 3,593.4 ate 1.6 pts of risk room. The 10:44 sweep hit 3,598.6 — just 2 ticks past the stop — then immediately reversed down to TP.",
                       "improveNext":  "Always buffer stops at least 1.0–1.5 pts past the swing wick (3,599.3+) and wait for the true upper edge under 10:00 Open instead of clicking mid-range. Enable Tradovate Group Trade so all accounts share one single sniper entry.",
                       "lesson":  "A stop sitting directly ON a wick tip is liquidity, not protection. Account #3 survived the exact same candle by 0.7 pts and hit full TP!",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-23-eval1-01-mid.png",
                                          "caption":  "10:35 AM — 25K Eval #1 Short 7 MGC @ 3,593.4 (+$189 Open, Zero-Buffer SL 3,598.4)"
                                      },
                                      {
                                          "src":  "images/2026-12-23-eval1-02-final.png",
                                          "caption":  "11:14 AM — 25K Eval #1 Final Account Summary (-$425.40 Net, Zero Revenge Trades)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-23-mgc-live-3",
                       "date":  "2026-12-23",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "7 MGC (25K Eval #2)",
                       "entry":  "3,595.0",
                       "stop":  "3,599.3",
                       "exit":  "3,589.4",
                       "open10":  "3,596.6",
                       "riskUsd":  301,
                       "pnlUsd":  380.8,
                       "rMultiple":  1.1,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Pure Gold Cloth blueprint! Sniped Short 7 MGC @ 3,595.0 on the exact 10:32 upper-edge bounce beneath 10:00 Open (3,596.6), buffered SL at 3,599.3 (+0.9 pts above 10:02 wick), survived the 10:44 stop-run (3,598.6) by 0.7 pts, and held calmly as 10:00 Open rejected 4 straight times until 11:12 tagged 3,589.4 TP to the exact single tick (+$380.80 net; equity now $26,118.40!).",
                       "didGood":  "10/10 textbook execution from start to finish: waited for the true upper edge (3,595.0), placed a real buffered hard SL (3,599.3) past the 3,598.4 wick for only $301 risk, kept ice-cold hands off the mouse through 45 minutes of chop \u0026 the 10:44 sweep, and front-ran CSVAL (3,587.6) with TP at 3,589.4 — filled to the exact tick!",
                       "whyLost":  "No loss — survived +3.6 pts of heat during the 10:44 stop-run solely because of the buffered stop (3,599.3) bought by entering at the true edge (3,595.0).",
                       "improveNext":  "Replicate THIS exact execution across all 3 accounts simultaneously via Tradovate Group Trade — this one setup alone would have paid +$1,142+ across all 3 accounts today!",
                       "lesson":  "25K Eval #2 is now at $26,118.40 (+$1,118+ toward passing funded). True edge entry + buffered stop + hands off the bracket = unbeatable edge.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-23-eval2-01-open.png",
                                          "caption":  "10:36 AM — Sniper Fill Short 7 MGC @ 3,595.0 (+$231 Open, Buffered SL 3,599.3)"
                                      },
                                      {
                                          "src":  "images/2026-12-23-eval2-02-survived.png",
                                          "caption":  "10:51 AM — Buffered SL (3,599.3) Survived 3,598.6 Double-Purge Sweep by 0.7 pts!"
                                      },
                                      {
                                          "src":  "images/2026-12-23-eval2-03-tp.png",
                                          "caption":  "11:12 AM — Tagged 3,589.4 TP to the Exact Single Tick (+$380.80 Net, Equity $26,118.40)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-24-mgc-live-1",
                       "date":  "2026-12-24",
                       "dayOfWeek":  "Thu",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "8 MGC (25K Eval #2 -\u003e FUNDED!)",
                       "entry":  "3,654.2",
                       "stop":  "3,657.9",
                       "exit":  "3,652.1",
                       "open10":  "3,655.3",
                       "riskUsd":  250,
                       "pnlUsd":  155.0,
                       "rMultiple":  0.6,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "CHRISTMAS EVE PASSING TRADE! Trusted macro Bearish structure below Weekly Open (3,677.2). After 10:00–10:25 trapped late buyers at 3,663.5 (failed breakout above CSPOC), price slammed back BELOW 2x OPOC + 10:00 Open (3,655.3), flipping the 4H candle solid RED (SHORTS ONLY \u003c 10:00) with stacked A Short markers. Shorted 8 MGC @ 3,654.2 and exited cleanly right above 9:30 Open (3,651.6) at 3,652.1 (+$168 gross / ~$155 net) — crossing $26,250 and passing 25K Funded Account #2 (5/5 straight green days)!",
                       "didGood":  "1) Trusted your own macro Bearish read below Weekly Open (3,677.2) instead of getting faked out by the +1.1% morning pop. 2) Waited patiently until price ACTUALLY broke back below 2x OPOC + 10:00 Open (3,655.3) so 4H flipped RED and HUD locked SHORTS ONLY (\u003c 10:00). 3) Exited right above 9:30 Open (3,651.6) at 3,652.1 — literally seconds before Gold bounced back to 3,655.0 — locking in Funded Account #2 cleanly!",
                       "whyLost":  null,
                       "improveNext":  "Only tiny polish for the brand-new 25K Funded: keep sizing at 4–5 MGC so a 3.7–5.0 pt buffered stop stays strictly \u003c= $250 max risk (8 MGC on 3.7 pts = $296). Otherwise 10/10 surgical finish!",
                       "lesson":  "SECOND FUNDED ACCOUNT UNLOCKED (5/5 green days)! Letting the 10:00 Open (3,655.3) act as the lie detector turned a tricky Christmas Eve morning into a clean pass.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-24-01-exec.png",
                                          "caption":  "10:46 AM — Short 8 MGC @ 3,654.2 -\u003e 3,652.1 (Right Above 9:30 Open 3,651.6, SHORTS ONLY \u003c 10:00)"
                                      },
                                      {
                                          "src":  "images/2026-12-24-02-passed.png",
                                          "caption":  "LUCIDFLEX 25K: PASSING! — 5/5 Straight Green Days -\u003e Funded Account #2 Unlocked!"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-24-mgc-live-2",
                       "date":  "2026-12-24",
                       "dayOfWeek":  "Thu",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "8 MGC (50K Funded)",
                       "entry":  "3,653.9",
                       "stop":  "3,657.4",
                       "exit":  "3,646.9",
                       "open10":  "3,655.3",
                       "riskUsd":  280,
                       "pnlUsd":  545.2,
                       "rMultiple":  2.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "GREEN FN — FULL +2.0R CHRISTMAS EVE MASTERCLASS ON 50K FUNDED! 4H swept \u0026 rejected Weekly Open (3,676–3,677.2) with back-to-back bearish closes. 10:00 AM rallied +8.3 pts to 3,663.6 forming its upper wick, then snapped back BELOW 2x OPOC + 10:00 Open (3,655.3) flipping 4H solid RED (SHORTS ONLY \u003c 10:00) with 4 stacked A Short markers. Shorted 8 MGC @ 3,653.9 (buffered SL 3,657.4 = -$280), trailed stop cleanly to 3,652.0 (+$152 locked) once price cracked 3,650, and rode the 11:00 flush straight to 3,646.9 (right on 2x OVAL + CSVAL 3,646.4) for +$560 gross (+$545.20 net, +2.0R) — flipping 50K Funded green on the week ($50,030.15)!",
                       "didGood":  "10/10 graduation-level execution: out-read the 4H Weekly Open rejection and waited patiently through the entire 10:00–10:25 upper-wick formation without clicking early. Entered cleanly under 2x OPOC + 10:00 O with exact \u003c= $350 risk (-$280), did NOT panic-close when 10:55 missed TP by 0.4 pts, trailed SL above 9:30 Open (3,652.0) to lock profit, and collected the full +2.0R (+$545.20 net) on the 11:00 AM flush!",
                       "whyLost":  null,
                       "improveNext":  "Nothing to fix on this execution — literally save these 3 screenshots as the gold-standard blueprint for every single future 1:2 trade!",
                       "lesson":  "Holding calmly through a 0.4-pt TP tease with a trailed stop turned +$325 into a full +2.0R (+$545.20 net) payday — AND pushed 50K Funded back green on the week right alongside passing Funded Account #2!",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-24-50k-01-4h.png",
                                          "caption":  "4H Framing — Weekly Open (3,677.2) Rejection + 10:00 Upper Wick \u0026 Downside Expansion"
                                      },
                                      {
                                          "src":  "images/2026-12-24-50k-02-entry.png",
                                          "caption":  "10:50 AM — Short 8 MGC @ 3,653.9 Below 2x OPOC + 10:00 Open (4 Stacked A Shorts, -$280 SL)"
                                      },
                                      {
                                          "src":  "images/2026-12-24-50k-03-tp.png",
                                          "caption":  "11:01 AM — GREEN FN! 11:00 Flush Smashed 3,646.9 TP Right on 2x OVAL + CSVAL (+$545.20 Net / +2.0R)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-29-mes-live-2",
                       "date":  "2026-12-29",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Silver (A)",
                       "size":  "11 MES (50K Funded)",
                       "entry":  "7,465.75",
                       "stop":  "7,472.75",
                       "exit":  "7,456.25",
                       "open10":  "7,476.00",
                       "riskUsd":  350,
                       "pnlUsd":  329.0,
                       "rMultiple":  0.9,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "50K Funded Live Day 1 recovery win! Came in Bearish below Weekly Open (7,488.50) after overnight rejected 7,488.50 twice. Second-guessing the Bearish read off a brief 9:58 green bounce into 4x OPOC (7,478.50) caused early stop-outs in the 10:00 chop, before locking back into Bearish conviction at 10:34: shorted 11 MES @ 7,465.75 on the retest under OVAL/PDPOC and rode straight to 7,456.25 (+9.50 pts / +$522.50 gross) — wiping morning drawdown to close +$329.00 net ($50,359.15, Winning Day 3/5)!",
                       "didGood":  "Stayed calm and emotionally detached through early drawdown (\"it\u0027s only money\"), trusted personal Bearish read below Weekly Open (7,488.50) \u0026 red 10:00 Open (7,476.00) at 10:34, caught a clean +9.50-pt drop to finish +$329.00 net ($50,359.15), and locked out flat with Winning Day 3/5 banked!",
                       "whyLost":  "Early drawdown came from letting a 2-minute 9:58 green bounce into 4x OPOC resistance plant doubt in an already-clear Bearish bias below Weekly Open (7,488.50), leading to tight early stop-outs instead of trusting Bearish with a buffered stop above the daily high.",
                       "improveNext":  "Never let a 2-minute pre-10:00 green flicker override a Bearish bias below Weekly Open. Trust your own first read, place one buffered wall-shield stop above the high, and stick to max 2 clean shots.",
                       "lesson":  "Double-green Payout Cycle #1 opener (+$713 combined across 50K \u0026 25K)! Trust your eyes when price is below Weekly Open and red under 10:00 Open — calm detachment turns rocky starts into Winning Day 3/5.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-29-mes-01-4h.png",
                                          "caption":  "9:10 AM — MES1! 4H Coiling Beneath Weekly Open (7,488.50)"
                                      },
                                      {
                                          "src":  "images/2026-12-29-mes-02-pre.png",
                                          "caption":  "9:33 AM — Card #1 Sideways Overnight Box Below Weekly Open (7,488.50)"
                                      },
                                      {
                                          "src":  "images/2026-12-29-mes-03-exec.png",
                                          "caption":  "10:56 AM — 10:34 Recovery Short 11 MES @ 7,465.75 -\u003e 7,456.25 (+$329.00 Net · $50,359.15 · Day 3/5)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-29-mgc-live-1",
                       "date":  "2026-12-29",
                       "dayOfWeek":  "Tue",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "8 MGC (25K Funded)",
                       "entry":  "3,587.0",
                       "stop":  "3,591.9",
                       "exit":  "3,582.2",
                       "open10":  "3,587.6",
                       "riskUsd":  250,
                       "pnlUsd":  369.2,
                       "rMultiple":  1.5,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "Payout Cycle #1 Day 1 opener on brand-new LucidFlex 25K Funded! 4H Bearish downtrend -65 pts below Weekly Open (3,659.5) + Card #2 London Sweep \u0026 Turn rejecting OVAH (3,634.0). Canceled early 9:51 limit, stayed hands off during the 10:00-10:15 green trap wick to 3,591.9, then sniped Short 8 MGC @ 3,587.0 (0.6 pts below 10:00 Open 3,587.6) and front-ran the 3,580 4H low at 3,582.2 (+4.8 pts / +$384 gross / +$369.20 net) right before the 10:21 waterfall smashed to 3,569.6 — Winning Day 1/5 banked!",
                       "didGood":  "10/10 patience \u0026 precision: canceled the early pre-10:00 limit, waited calmly through the green CLASH wick to 3,591.9, shorted right beneath 10:00 Open (3,587.0) as price held strongly below it, locked +$369.20 net ahead of the 3,580 4H low, and walked away green with zero FOMO.",
                       "whyLost":  null,
                       "improveNext":  "Keep live 25K MGC sizing at 3-4 MGC whenever the 10:00 wick needs a 6-8 pt wall-shield stop so single-trade risk always stays strictly \u003c= $250.",
                       "lesson":  "Smooth, boring Gold Cloth execution opens Payout Cycle #1 with Day 1/5 on the 25K Funded. Letting price hold cleanly below 10:00 Open makes the trigger effortless.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-29-mgc-01-4h.png",
                                          "caption":  "9:38 AM — 4H Bearish Downtrend -65 pts Below Weekly Open (3,659.5)"
                                      },
                                      {
                                          "src":  "images/2026-12-29-mgc-02-pre.png",
                                          "caption":  "9:39 AM — Overnight Card #2 Sweep \u0026 Turn Rejecting OVAH (3,634.0)"
                                      },
                                      {
                                          "src":  "images/2026-12-29-mgc-03-trap.png",
                                          "caption":  "10:06 AM — Green 10:00 Trap Wick Building Above 10:00 Open (3,587.6) — Hands Off"
                                      },
                                      {
                                          "src":  "images/2026-12-29-mgc-04-exec.png",
                                          "caption":  "10:34 AM — Sniper Short 8 MGC @ 3,587.0 -\u003e 3,582.2 (+$369.20 Net, 25K Funded Day 1/5)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-30-mes-live-1",
                       "date":  "2026-12-30",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MES1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "10 MES (50K Funded)",
                       "entry":  "7,451.50",
                       "stop":  "7,458.50",
                       "exit":  "7,444.00",
                       "open10":  "7,452.75",
                       "riskUsd":  350,
                       "pnlUsd":  365.0,
                       "rMultiple":  1.0,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "WALL-SHIELD MASTERCLASS ON 50K FUNDED (WINNING DAY 4/5)! 4H Bearish -31.75 pts below Weekly Open (7,488.50) + Card #1 Sideways London box rejecting 4x OPOC (7,457.50). Shorted 10 MES @ 7,451.50 beneath 10:00 Open (7,452.75) with exact -$350 Wall-Shield SL at 7,458.50 (+1.0 pt behind OPOC 7,457.50). Survived the 10:22 stop-run to 7,457.50 by 1.0 full point with ice-cold hands off the mouse, then rode the 10:25-10:29 meltdown straight to 7,444.00 TP (+0.50 pt inside PDVAL 7,443.50) for +$375 gross / +$365.00 net — pushing 50K Funded to $50,724.15 (4/5 winning days, 1 away from Payout #1)!",
                       "didGood":  "10/10 execution \u0026 composure: placed the hard Wall-Shield SL behind OPOC (7,458.50 = exact -$350), did NOT panic-close during the 10:22 spike to 7,457.50, front-ran PDVAL (7,443.50) cleanly at 7,444.00, and locked out the 50K immediately with zero FOMO even as MES kept melting to 7,438!",
                       "whyLost":  null,
                       "improveNext":  "Only minor polish: waiting until after the 10:22 green wick flip gives an even cleaner zero-heat entry (7,452.25), though your 7,458.50 Wall-Shield SL proved why stop-behind-wall protection is unbeatable!",
                       "lesson":  "A real Wall-Shield SL behind OPOC (7,458.50) turns a scary 10:22 stop-run into an effortless +$365.00 net payday ($50,724.15 · Day 4/5)!",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-30-mes-01-4h.png",
                                          "caption":  "9:49 AM — MES1! 4H Bearish -31.75 pts Below Weekly Open (7,488.50)"
                                      },
                                      {
                                          "src":  "images/2026-12-30-mes-02-pre.png",
                                          "caption":  "9:50 AM — Card #1 Sideways London Box Beneath 4x OPOC Wall (7,457.50)"
                                      },
                                      {
                                          "src":  "images/2026-12-30-mes-03-trap.png",
                                          "caption":  "10:23 AM — 10:22 Spike Tagged OPOC (7,457.50), Missed Wall-Shield SL (7,458.50) by 1.0 pt!"
                                      },
                                      {
                                          "src":  "images/2026-12-30-mes-04-tp.png",
                                          "caption":  "10:29 AM — Full TP Smashed @ 7,444.00 (+$365.00 Net · $50,724.15 · 50K Day 4/5)"
                                      }
                                  ]
                   },
                   {
                       "id":  "2026-12-30-mgc-live-2",
                       "date":  "2026-12-30",
                       "dayOfWeek":  "Wed",
                       "month":  "2026-12",
                       "mode":  "Live",
                       "symbol":  "MGC1!",
                       "bias":  "Bearish",
                       "direction":  "Short",
                       "condition":  "Trap Set",
                       "rank":  "Gold (A+)",
                       "size":  "4 MGC (25K Funded)",
                       "entry":  "3,559.3",
                       "stop":  "3,564.4",
                       "exit":  "3,551.4",
                       "open10":  "3,567.9",
                       "riskUsd":  204,
                       "pnlUsd":  309.6,
                       "rMultiple":  1.5,
                       "result":  "Win",
                       "compliant":  true,
                       "violation":  null,
                       "setupSummary":  "100/100 TEXTBOOK GOLD CLOTH ON 25K FUNDED — 4-FOR-4 PAYOUT CYCLE #1 SWEEP! 4H Bearish -100 pts below Weekly Open (3,659.5) + Card #2 London Sweep \u0026 Turn rejecting PDVAH (3,580.0). 10:00 AM spiked green above 10:00 Open (3,567.9) \u0026 OVAH (3,569.5), then slammed solid RED back beneath 10:00 Open. Executed upgraded Stop-First sizing: Short 4 MGC @ 3,559.3 with hard Wall-Shield SL at 3,564.4 (-$204 behind HVN/lower high) and hard OCO TP at 3,551.4 (+0.1 pt ahead of PDVAL 3,551.3). Refused to move TP lower out of greed and collected full +$316 gross / +$309.60 net (+1.5R) — pushing 25K Funded to $25,678.80 (Winning Day 2/5)!",
                       "didGood":  "100/100 flawless execution: fixed yesterday\u0027s sizing overnight (4 MGC = -$204 max risk strictly inside -$250 cap), hid SL cleanly behind the HVN/lower high (3,564.4) surviving the 10:23 bounce, obeyed the TP rule by refusing to drag TP past PDVAL (3,551.3), and walked away double-green (+$674.60 net combined before 10:37 AM ahead of FOMC Minutes)!",
                       "whyLost":  null,
                       "improveNext":  "Nothing to change — literally photocopy this 4 MGC bracket execution for the remaining 3 winning days on the 25K Funded!",
                       "lesson":  "4-for-4 (100% live WR, +$1,372.80 net in two mornings!) — proper Stop-First sizing + Wall-Shield SL + zero greed at PDVAL makes funding feel automatic.",
                       "images":  [
                                      {
                                          "src":  "images/2026-12-30-mgc-01-4h.png",
                                          "caption":  "9:47 AM — MGC1! 4H Downtrend -100 pts Below Weekly Open (3,659.5)"
                                      },
                                      {
                                          "src":  "images/2026-12-30-mgc-02-pre.png",
                                          "caption":  "9:48 AM — Card #2 Sweep \u0026 Turn Rejecting PDVAH (3,580.0) -\u003e Retesting OPOC (3,559.5)"
                                      },
                                      {
                                          "src":  "images/2026-12-30-mgc-03-open.png",
                                          "caption":  "10:25 AM — Textbook 4 MGC Short @ 3,559.3 (SL 3,564.4 -$204 -\u003e TP 3,551.4 +$316)"
                                      },
                                      {
                                          "src":  "images/2026-12-30-mgc-04-tp.png",
                                          "caption":  "10:36 AM — Full TP Smashed @ 3,551.4 (+$309.60 Net · $25,678.80 · 25K Day 2/5)"
                                      }
                                  ]
                   }
               ]
};
