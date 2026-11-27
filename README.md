# Valorant 道具查詢

在 DeepSeek Harness 頁面右下角加入一顆「道具查詢」按鈕，點開後可以快速查：

- **特務技能**：每位特務的 C / Q / E / X 技能名稱與效果說明，可用特務名、角色（先鋒、守衛、控場、決鬥）或技能文字搜尋。
- **地圖報點**：各地圖的區域（A / B / C / 中 / 攻擊方 / 防守方）與報點名稱，可用地圖名、區域或報點搜尋。
- **點位教學**：自己維護的道具點位，含文字步驟、投擲方式與影片片段；不開遊戲也能對照練習，影片只看你要的那一段，也能跳去看完整版。

## 資料來源與隱私

資料不是內建的：打開面板時才向公開服務 **valorant-api.com** 讀取（`/v1/agents`、`/v1/maps`），只在目前頁面的記憶體暫存 10 分鐘，**不寫入磁碟、不使用 localStorage**。因此需要連網；離線或 API 失敗時面板會顯示原因與「重試」按鈕。

## 點位資料（`data/lineups.json`）

點位不是寫死在程式裡，而是這個 repo 的 `data/lineups.json`。面板開啟「點位教學」分頁時，會依序嘗試：

1. `https://cdn.jsdelivr.net/gh/Tsukiiiiiovo/valo-lookup@main/data/lineups.json`（CDN，一般使用者較快）
2. `https://raw.githubusercontent.com/Tsukiiiiiovo/valo-lookup/main/data/lineups.json`（即時版本）

一筆點位的格式：

```json
{
  "id": "ascent-a-omen-smoke",
  "map": "義境空島",
  "site": "A",
  "agent": "歐門",
  "ability": "幽暗籠罩",
  "title": "A 大廳丟 A 點煙",
  "steps": ["站在 A 大廳木箱左後角、背貼牆", "準星對準右上方牆縫上緣", "往前走一步跑投"],
  "video": {
    "provider": "youtube",
    "id": "VIDEO_ID",
    "start": 74,
    "end": 96,
    "full": "https://www.youtube.com/watch?v=VIDEO_ID"
  },
  "demo": false
}
```

- `video.start` / `video.end`：片段起訖秒數。YouTube 會用 `start`/`end` 內嵌播放，等於幫你截好那一段；按「看完整影片」會帶時間點開原片。
- `provider`：`youtube`（有縮圖與內嵌）、`bilibili`（內嵌播放器，`end` 不支援）、或留空並把網址放 `video.full`（只顯示連結）。
- `demo: true` 會顯示「示範」標籤，正式資料請拿掉。

### 開發者即時檢查

1. 改 `data/lineups.json` 後 commit + push。
2. 面板「點位教學」分頁勾選 **自動更新**，每 5 秒抓一次，push 後幾秒內就看到新內容（走 raw 網址，CDN 版本會慢幾分鐘）。
3. 右上 `↻` 可手動立即重抓。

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
