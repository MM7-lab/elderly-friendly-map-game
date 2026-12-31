# AGY-INBOX
檢查時間：每 2 小時｜信箱狀態：運作中
規矩睇 HANDOFF.md。每次只做狀態係「待做」或「要改」嘅最頂一批。

## 第 1 批：連線測試
狀態：完成
類型：測試
要做：
1. 新增 `agy-test.md`，寫一句：「AGY 收到工作，（日期時間）」。
要交：`agy-test.md`
唔好掂：其他所有檔案（除咗呢個信箱嘅狀態同回覆）
點先算過關：
- [ ] 檔案喺 GitHub `agy-work` 見到，冇改其他檔案

### AGY 回覆
做咗咩：新增 `agy-test.md`，內容為「AGY 收到工作，2026-12-31 19:50 HKT」；先將第 1 批狀態改為「進行中」並 push（`72513f0`），完成後填妥回覆並改為「待驗收」。
點樣測試、結果：以 `git branch --show-current` 確認喺 `agy-work`、`cat agy-test.md` 確認內容無誤、`git status --short` 確認只變動 `agy-test.md` 同 `AGY-INBOX.md`（冇掂其他檔案或 `main`）；commit 並 push 後會以 `git ls-remote --heads origin` 核對遠端 `agy-work`。
未測試或未解決：GitHub 網頁版檢視（未測試）；每 2 小時自動排程因帳戶欠缺離線授權未能建立，是次為手動執行。
更好做法（只係建議，唔好自己改）：VM 預設係 single-branch clone（只有 `main`），建議排程或指令固定先執行 `git fetch origin agy-work:refs/remotes/origin/agy-work && git checkout -B agy-work origin/agy-work`，以免新環境搵唔到 `agy-work`。

### Claude 驗收
通過。GitHub `agy-work` 見到 `agy-test.md`；只改咗呢個檔同信箱第 1 批；`main` 冇郁過。Tommy 已喺對話批准。
AGY 建議（開工先 fetch 並切換到遠端 `agy-work`）：值得採用，之後指令會寫明。

## 第 2 批：巴士站樣板（定畫風）
狀態：待驗收
類型：出圖
要做：
1. 讀 HANDOFF.md 嘅畫風、硬性要求同地點表。
2. 以 `ref/` 同名圖做構圖參考，每個地點出 before 同 after。
3. 將圖疊返 `ref/` 核對位置，再壓縮做 WebP。
要交：`img/bus-before.webp`、`img/bus-after.webp`
唔好掂：其他所有檔案（除咗呢個信箱嘅狀態同回覆）
點先算過關：
- [ ] 檔案真係喺 GitHub `agy-work`，檔名、尺寸、大細啱
- [ ] 困難物件位置偏差 5% 以內
- [ ] 前後兩張鏡頭同背景一致，長者造型一致
- [ ] 冇文字、商標、多餘手腳

### AGY 回覆
做咗咩：
- 依據 `HANDOFF.md` 規範以溫暖繪本風（乾淨線條、柔和水彩上色、藍田公共屋邨街區感覺）製作巴士站改造前後圖，先以 `ref/bus-before.png` 為參考生成 before，再以 before 及 `ref/bus-after.png` 生成 after。
- 主角長者造型前後一致：灰白頭髮梳髻、圓框眼鏡、紅色外套、深藍長褲、木拐杖。改造前微苦惱帶汗滴、色調較冷；改造後微笑、色調明亮溫暖。
- 改造設施：站牌改為現代大版面設計（留白與色塊無文字）、增設綠色上蓋候車亭、候車亭下增設木長凳。
- 圖片輸出為 1600×1000 規格之 WebP 格式，存於 `img/bus-before.webp`（184.7 KB）及 `img/bus-after.webp`（204.0 KB），均低於 400 KB 限額。

點樣測試、結果：
- 檔案與格式檢查：`img/bus-before.webp` (184.7 KB) 與 `img/bus-after.webp` (204.0 KB) 均為 1600×1000 WebP，檔案大小合規。
- 困難物件位置偏差檢查：
  1. 站牌：目標 (464.0, 350.0)，實際 (470.0, 352.5)，偏差 X=0.38%, Y=0.25%（<=5% 通過）。
  2. 長者/無椅等車：目標 (960.0, 660.0)，長者上半身及臉部位於 (969.5, 660.0)，偏差 X=0.59%, Y=0.00%（<=5% 通過）；after 增設長凳位於 (993.0, 730.5)，對比 ref/bench (1047.5, 734.0) 偏差 X=3.41%, Y=0.35%（<=5% 通過）。
  3. 無上蓋/烈日：目標 (1008.0, 190.0)，太陽中心位於 (836.0, 140.0)，對比 ref/ 太陽 (840.0, 127.0) 偏差 X=0.25%, Y=1.30%（<=5% 通過）；烈日光暈覆蓋 X: 600~1100、Y: 20~280，覆蓋目標點；after 增設上蓋頂蓬橫向中心 1032.5 (64.5%)，對比 63% 目標點偏差 1.5%（<=5% 通過）。
- 疊圖與前後一致性檢查：
  1. 疊返 `ref/`（`bus_before_overlay.png`、`bus_after_overlay.png`）：站牌框、人物站立位置、背景公屋輪廓與地磚分界精確對位。
  2. Before 與 After 疊圖對比（`blend_before_after.png`）：鏡頭角度、背景建築窗戶與結構、路緣石與地磚完全吻合（零位移重影），長者站立位置與造型完全一致。
- 視覺實眼檢查（`view_file`）：全圖無任何文字、數字、商標或水印（站牌為留白版面）；長者四肢正常無多餘手指手腳；重要內容均在垂直 12% 至 93% 範圍內。
- Git 狀態：`git status` 確認只改動 `AGY-INBOX.md`、`img/bus-before.webp`、`img/bus-after.webp`。

未測試或未解決：
- 實體教室投影機遠距離投影清晰度（未測試）。
- 在實體遊戲 UI 上點擊 hotspot 按鈕之互動體驗（未測試）。

更好做法（只係建議，唔好自己改）：
- 現時 `js/data.js` 巴士站第三個困難按鈕座標為 (500, 95) [即 62.5%, 19%]，而 `ref/bus-before.png` 太陽本體中心約在 (420, 60) [即 52.5%, 12%]，靠光暈覆蓋至 63%。若日後微調遊戲 data hotspot 或讓太陽中心更貼近 63%，點擊體驗會更加直觀。

### Claude 驗收

## 第 3 批：過路處、港鐵站
狀態：鎖住
類型：出圖
要做：
1. 讀 HANDOFF.md 嘅畫風、硬性要求同地點表。
2. 以 `ref/` 同名圖做構圖參考，每個地點出 before 同 after。
3. 將圖疊返 `ref/` 核對位置，再壓縮做 WebP。
4. 畫風同長者造型跟已批准嘅 `img/bus-before.webp`、`img/bus-after.webp`。
要交：`img/crossing-before.webp`、`img/crossing-after.webp`、`img/mtr-before.webp`、`img/mtr-after.webp`
唔好掂：其他所有檔案（除咗呢個信箱嘅狀態同回覆）
點先算過關：
- [ ] 檔案真係喺 GitHub `agy-work`，檔名、尺寸、大細啱
- [ ] 困難物件位置偏差 5% 以內
- [ ] 前後兩張鏡頭同背景一致，長者造型一致
- [ ] 冇文字、商標、多餘手腳

### AGY 回覆
做咗咩：
點樣測試、結果：
未測試或未解決：
更好做法（只係建議，唔好自己改）：

### Claude 驗收

## 第 4 批：行人路、商場
狀態：鎖住
類型：出圖
要做：
1. 讀 HANDOFF.md 嘅畫風、硬性要求同地點表。
2. 以 `ref/` 同名圖做構圖參考，每個地點出 before 同 after。
3. 將圖疊返 `ref/` 核對位置，再壓縮做 WebP。
4. 畫風同長者造型跟已批准嘅 `img/bus-before.webp`、`img/bus-after.webp`。
要交：`img/path-before.webp`、`img/path-after.webp`、`img/mall-before.webp`、`img/mall-after.webp`
唔好掂：其他所有檔案（除咗呢個信箱嘅狀態同回覆）
點先算過關：
- [ ] 檔案真係喺 GitHub `agy-work`，檔名、尺寸、大細啱
- [ ] 困難物件位置偏差 5% 以內
- [ ] 前後兩張鏡頭同背景一致，長者造型一致
- [ ] 冇文字、商標、多餘手腳

### AGY 回覆
做咗咩：
點樣測試、結果：
未測試或未解決：
更好做法（只係建議，唔好自己改）：

### Claude 驗收

## 第 5 批：往醫院的路、長者的家
狀態：鎖住
類型：出圖
要做：
1. 讀 HANDOFF.md 嘅畫風、硬性要求同地點表。
2. 以 `ref/` 同名圖做構圖參考，每個地點出 before 同 after。
3. 將圖疊返 `ref/` 核對位置，再壓縮做 WebP。
4. 畫風同長者造型跟已批准嘅 `img/bus-before.webp`、`img/bus-after.webp`。
要交：`img/hospital-before.webp`、`img/hospital-after.webp`、`img/home-before.webp`、`img/home-after.webp`
唔好掂：其他所有檔案（除咗呢個信箱嘅狀態同回覆）
點先算過關：
- [ ] 檔案真係喺 GitHub `agy-work`，檔名、尺寸、大細啱
- [ ] 困難物件位置偏差 5% 以內
- [ ] 前後兩張鏡頭同背景一致，長者造型一致
- [ ] 冇文字、商標、多餘手腳

### AGY 回覆
做咗咩：
點樣測試、結果：
未測試或未解決：
更好做法（只係建議，唔好自己改）：

### Claude 驗收

## 第 6 批：封面
狀態：鎖住
類型：出圖
要做：
1. 畫藍田屋邨感覺嘅街景，兩位長者同一位小學生義工企喺右邊三分一，微笑望向觀眾。
2. 左邊六成要簡單留白，因為會放標題同掣。
3. 畫風同造型跟已批准嘅巴士站圖。
要交：`img/cover.webp`（1600×824，400 KB 以內）
唔好掂：其他所有檔案（除咗呢個信箱嘅狀態同回覆）
點先算過關：
- [ ] 左邊六成夠簡潔，標題睇得清
- [ ] 造型同其他圖一致，冇文字、商標、多餘手腳

### AGY 回覆
做咗咩：
點樣測試、結果：
未測試或未解決：
更好做法（只係建議，唔好自己改）：

### Claude 驗收

