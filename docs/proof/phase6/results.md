# Phase 5–6 本機驗收

兩階段由 Gemini Neon High 產出初稿，Codex 修訂、整合及驗證。Phase 5 使用 b12dd96，Phase 6 將服務頁 CTA 改接表單。實際執行方式見 [收件指南](../../intake.md)。

## Phase 5

```text
ℹ tests 58
ℹ pass 58
ℹ fail 0
18 layouts, 6 language switches, 29 local links
intro, ride, map, race OK, 0 console errors
```

六頁均檢查 canonical、hreflang、JSON-LD、標題、描述、案例與 sitemap。320、390、1280 像素驗收。截圖在 `docs/proof/phase5/{en,zh}-{tw,au,us}{390,1280}.png`。3D 測試以空榜回應隔離外站，用按鍵騎乘、開地圖、移到起跑格並通過倒數。未跑完整圈或上傳成績。

## Phase 6 整合後

```text
assets/ride.js  931.7kb
assets/site.js  455b
assets/hero.js  585.9kb
ℹ tests 59
ℹ pass 59
ℹ fail 0
ok  	github.com/Sheng-wei-Tsai/two-shores-portfolio/server	0.361s
18 layouts, 6 language switches, 35 local links
intro, ride, map, race OK, 0 console errors
Ran 9 tests in 0.048s
OK
nginx + Gunicorn loopback: slots 200, lead 201, private 404, query 400, SQLite 1
offline workbench restored 3 synthetic rows, existing edits retained
no-JS and unconfigured deployment show email fallback
6 layouts, bilingual POST with/without slot, consent, timezone, CRM auth/edit/delete/lock OK, 0 console errors
503 fallback, no draft in URL, input retained, no PII or token in service logs
```

Chrome 桌機與手機視窗模擬，使用新工作區檔案與臨時假資料。正常操作與刻意注入的 503 故障分開驗收。涵蓋 5 個併發重送、過期與錯誤時段、洛杉磯冬夏令時間、資料夾與檔案權限、跨來源與未授權管理、版本衝突、過期清理。測試未接入真實客戶、行事曆或生產網域。

[英文桌機](en1280.png) · [英文手機](en390.png) · [中文桌機](zh1280.png) · [中文手機](zh390.png) · [假資料收件匣](owner-demo.png) · [地圖](map.png) · [賽車](../phase5/race.png)
