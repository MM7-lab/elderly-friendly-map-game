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
狀態：進行中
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
點樣測試、結果：
未測試或未解決：
更好做法（只係建議，唔好自己改）：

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

