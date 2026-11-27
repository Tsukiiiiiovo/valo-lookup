# Valorant 道具查詢

在 DeepSeek Harness 頁面右下角加入一顆「道具查詢」按鈕，點開後可以快速查：

- **特務技能**：每位特務的 C / Q / E / X 技能名稱與效果說明，可用特務名、角色（先鋒、守衛、控場、決鬥）或技能文字搜尋。
- **地圖報點**：各地圖的區域（A / B / C / 中 / 攻擊方 / 防守方）與報點名稱，可用地圖名、區域或報點搜尋。

## 資料來源與隱私

資料不是內建的：打開面板時才向公開服務 **valorant-api.com** 讀取（`/v1/agents`、`/v1/maps`），只在目前頁面的記憶體暫存 10 分鐘，**不寫入磁碟、不使用 localStorage**。因此需要連網；離線或 API 失敗時面板會顯示原因與「重試」按鈕。

## 使用方式

1. 打開 Harness 頁面，右下角會出現「道具查詢」按鈕。
2. 點一下展開面板，輸入關鍵字即可搜尋；點結果列展開技能或報點。
3. `Esc` 或右上角 `✕` 關閉；`↻` 立即重新抓取最新資料。

## 顯示位置說明

插件本身跑在 Harness 的網頁介面裡，無法覆蓋全螢幕遊戲（Riot Vanguard 也會阻擋注入式 overlay）。實務上把 Harness 放在第二螢幕，或把遊戲改成「無邊框視窗」再把 Harness 小窗置頂。

## 開發

- `index.js`：Host 半，無行為。
- `client.js`：Client 半，向 `shell.overlay` 註冊浮動面板。
- `locale/*.json`：插件管理頁的標題與說明。

介面語言跟隨 Harness 語系：英文語系讀 `en-US` 資料，其餘讀 `zh-TW`。要改語言直接調整 `client.js` 的 `resolveLanguage`。

用 `plugin_manager install_bundle` 安裝此資料夾，或在 **Plugins** → **Add plugin** 選擇這個目錄。

## 檢查

每次 push 到 `main`（或開 PR）時，GitHub Actions 會執行 `.github/workflows/check.yml`：`node --check` 檢查兩支 JS、驗證 locale/package JSON、確認 `package.json` 宣告的檔案都存在。

## 授權

MIT，見 [LICENSE](LICENSE)。
