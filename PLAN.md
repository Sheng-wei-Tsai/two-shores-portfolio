# 作品集每週維護

- 每週一布里斯本 09:00 比對 GitHub 與 main，輸出本機待審清單。優先處理轉私人、失效連結和遺失素材。推送日期只用來排查變動。
- 首批補上 NeoQuest 教學影片與 OzExplore 地圖，保留八篇雙語案例。下一批檢查名片生成器的編輯和預覽流程、咖啡百科的手機操作。練習專案維持文字索引。
- 私人作品採獨立公開別名、問題、操作、結果與核准素材。使用假資料，逐格檢查影片、聲音、字幕及檔案 metadata。禁止存入私庫網址、原始碼、客戶資料。上架前修改首頁、索引、3D 互動以容許無 repo，檢查產物與 Git 歷史新增內容。
- 人工審閱雙語文案、素材授權、手機桌機截圖、測試及 ride 後再核准發佈。掃描不自動部署。

## 本機維護

launchd 任務 com.byhenrytsai.portfolio-weekly 使用 Mac 本地時間及登入者的 gh 權限。報告存放在 ~/Library/Application Support/TwoShores/，首次回溯 30 天，之後從上次成功時間計算。更新 scripts/weekly-audit.py 後需同步到該資料夾。若 GitHub 驗證失效，檢查 errors.log 和報告日期。掃描檢查帳號下的 GitHub 專案可見性與 main 精選素材檔名，外部展示站與影片內容仍需人工驗收。

## Phase 2–4 · International enquiries
- Add bilingual product pages using real demo screenshots. Keep the eight existing case studies and ride controls.
- Inventory private projects locally outside the public Git tree. Record suitability, risks and demo requirements, without publishing names or links.
- Group the remaining public work and show an analytics UI study. Add bilingual enquiry paths for Taiwan, Australia and the US. Keep lead data, pricing assumptions and operations documents off the website.
- Check regenerated output, links, mobile and desktop views, privacy, existing tests and ride interactions before approval.

## Phase 5 · Regional services
- Audit the six Neon pages against existing prices, cases and location. Integrate home links, language twins, structured data and sitemap. Verify local links and responsive screenshots.

## Phase 6 · Enquiries and consultation requests
- Audit Neon's bilingual form, validation and Taipei schedule. Integrate a separate private store and owner workflow. Test delivery, time zones, consent, retries, failures, expiry and offline workbench compatibility with synthetic data.
- Run the site and ride regressions, document deployment dependencies and register both commits for review. No production changes.
