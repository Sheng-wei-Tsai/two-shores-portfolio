# 雙語詢價與私人收件匣

正式官網使用 `services.html` 和 `zh/services.html`。舊地區頁會轉址。預設由訪客的郵件程式開啟草稿，訪客須自行寄出。官網未啟用表單、收件服務或資料庫。以下為選配的本機流程。建置使用 Python 3.11 以上與 IANA 時區資料。公用網站、詢價收件、本人管理各有獨立入口。既有 Go 排行榜沒有新增欄位或路由。

## 本機驗收

從專案根目錄執行。每項測試使用合成資料，Chrome 使用臨時設定檔。工作台相容性測試可將 `WORKBENCH_HTML` 設為本機工作台 HTML 的路徑，無須提供任何客戶備份。

```sh
npm run build
npm test
python3 -m unittest discover -s _intake -v
node scripts/verify-intake.mjs
PROOF_DIR="$(mktemp -d)" node scripts/verify-markets.mjs
(cd server && env -u GOROOT go test -count=1 ./...)
```

需要手動操作時，在三個終端機分別執行下列命令，結束時用 Ctrl+C。請勿在公用網站根目錄、其他 Git 目錄或雲端同步目錄放資料庫、工作台備份和金鑰。未配置公開端點的靜態頁只提供直接寄信，預覽伺服器在回應時將端點指向本機。

```sh
export SITE_OUTPUT="$(mktemp -d)"
INTAKE_ORIGIN=https://intake.example.invalid python3 src/build-index.py
python3 _intake/preview.py
```

```sh
INTAKE_DIR="$HOME/.two-shores-demo" SITE_ORIGIN=http://127.0.0.1:4179 python3 _intake/service.py public
```

管理端使用密碼管理器生成至少 32 個隨機英數字元。透過隱藏輸入讀取，無須在命令列填寫金鑰。

```sh
OWNER_TOKEN="$(python3 -c 'import getpass; print(getpass.getpass("Owner key "))')" INTAKE_DIR="$HOME/.two-shores-demo" python3 _intake/service.py owner
```

1. 開啟 [本機服務頁](http://127.0.0.1:4179/zh/services.html)，按「洽談專案」。測試請使用假資料。表單只以 JSON POST 送至收件服務。網址只帶市場代碼，語系切換不會搬移已輸入的內容。
2. [本人收件匣](http://127.0.0.1:8711/) 輸入金鑰。新件預設下一個平日跟進，以台北日期計算，未扣國定假日。查看雙方時區、核對自己的行事曆，再自行回覆。系統不寄信、不鎖位，兩人能要求同一時段。排程依台北週二、四 08–10 點與週三 21–22 點，至少提前 24 小時，向後開放 14 天。每次 20 分鐘。
3. 設定進度、跟進日期、下一步後逐筆儲存。15 分鐘沒有成功的管理請求會自動鎖定。若其他視窗已修改同筆案件，重新整理後再編輯。刪除即移除收件匣記錄。相同內容在保留期內重送只留一筆，不延長保存期限。
4. 工作台轉入是單向操作。先在工作台儲存並備份現有清單，於收件匣選取該備份後下載合併檔。舊資料只在瀏覽器內合併，同 ID 保留原有工作台編輯。新案件使用 Web 代號，姓名、信箱、需求與內部筆記不會匯出。既有備份仍可能含私人資料。確認總筆數再於工作台還原，保留原備份供復原。新案金額為 0、匯率與工時等暫填 1，請先重新設定再估價。刪除與到期清理不會跨系統同步，請一併處理工作台與備份副本。

## 上線前置條件

目前僅做本機驗收。需另行授權部署、網域設定和任何外發。公開網站預設未配置 API。勿把管理端、私有儲存或任何憑證放進 GitHub Pages 或排行榜服務。

- 準備獨立 HTTPS 網域、具有 IANA 時區資料的 Python、單機常駐服務與加密持久磁碟。SQLite 檔案本身沒有額外加密。使用低權限專用帳號，私有目錄模式 0700、資料庫 0600。不要使用會隨重啟清空的暫存檔案系統。
- 在獨立虛擬環境安裝 `_intake/requirements.txt`。先以 `sh _intake/check-proxy.sh` 測試本機 nginx 與 Gunicorn，需空出 8710 和 8712。此測試只在回環位址走 HTTP，未驗證正式 DNS 或 TLS。
- 在 `_intake/` 啟動 `gunicorn -c gunicorn.conf.py 'service:public()'`，只提供 `INTAKE_DIR` 與 `SITE_ORIGIN=https://byhenrytsai.com`。將 `nginx.inc` 引入專用 TLS server，僅代理 slots 和 leads。關閉上游請求紀錄、錯誤內容收集、追蹤和請求重播。用邊緣逐來源限流，代理後應用程式共用每分鐘 8 次 POST 的保守上限。需要擴充時先替換單程序限流與 SQLite 方案。
- 本人管理另以相同資料目錄、獨立管理金鑰執行 owner。僅限回環位址，遠端管理使用 SSH 本機轉送至相同 8711 埠。不得在公用反向代理開放管理服務。金鑰輪替後重啟管理程序。
- 每次存取資料庫都清除滿 90 天的詢價。為處理無流量期間，另以服務帳號設定週期工作執行 `python3 _intake/service.py purge`，配置相同 INTAKE_DIR。確認執行結果、備份加密與到期清理，定期在隔離目錄測試還原。
- API 準備好後，以 `INTAKE_ORIGIN` 指定獨立 HTTPS origin，重新執行 `npm run build`。該值公開可見，僅填來源網域。先確認正確 CORS、人工收件流程、時段、隱私文案與刪除操作。故障時保留使用者輸入及無預填內容的信箱連結。撤回表單可清空該變數重建，保留私人資料與清理排程。
