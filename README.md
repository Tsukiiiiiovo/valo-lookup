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

### 社群投稿（面板內）

「點位教學」分頁上方有 **登入**、**投稿點位**、**我的投稿** 三個入口：

1. **登入 / 註冊**：Email + 密碼（至少 8 碼）。同一個 IP 只能註冊一次；之後同一 IP 請直接登入。
2. **投稿點位**：填標題、地圖、區域、特務、技能、步驟（一行一步）、影片 ID 與起訖秒數。送出後狀態是 **待審核**。
3. **我的投稿**：看自己的投稿與狀態（待審核／已通過／已退回）。
4. 通過審核的投稿會出現在列表，標籤顯示 **社群**；`data/lineups.json` 的內容標籤顯示地圖或 **示範**。

登入狀態只在記憶體，**重新整理頁面就要重新登入**。

### 審核

面板內建審核：**點位教學** 分頁 → **審核** → 貼上 `server/.admin-token` 的內容 → **載入待審**，就能直接按 **通過** 或 **退回**（金鑰只存在記憶體，重新整理就清除）。

也可以用 API：

```powershell
$admin = (Get-Content server\.admin-token -Raw).Trim()
$api = 'https://valorant-lookup-api.tsukiiiiiovo.workers.dev'
# 看待審
Invoke-RestMethod "$api/api/admin/pending" -Headers @{ 'x-admin-token' = $admin }
# 通過
Invoke-RestMethod "$api/api/admin/review" -Method Post -ContentType 'application/json' `
  -Headers @{ 'x-admin-token' = $admin } -Body '{"id":"<id>","action":"approve"}'
```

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

## 後端 API（社群投稿）

面板的投稿功能接的是自己部署的 Cloudflare Worker：

- **API**：`https://valorant-lookup-api.tsukiiiiiovo.workers.dev`
- **資料庫**：Cloudflare D1 `valorant-lookup`（表：`users`、`sessions`、`lineups`）
- **程式**：`server/worker.js`、`server/schema.sql`、`server/wrangler.toml`

### 端點

| 方法 | 路徑 | 說明 |
|---|---|---|
| `POST` | `/api/register` | `{ email, password }` → `{ token }`；同一個 IP 只能註冊一次 |
| `POST` | `/api/login` | `{ email, password }` → `{ token }` |
| `POST` | `/api/logout` | 需 `Authorization: Bearer <token>` |
| `GET` | `/api/me` | 需 token |
| `GET` | `/api/lineups` | 公開；只回傳審核通過的點位 |
| `POST` | `/api/lineups` | 需 token；送出的點位狀態為 `pending` |
| `GET` | `/api/my/lineups` | 需 token；自己的投稿與狀態 |
| `GET` | `/api/admin/pending` | 需 `x-admin-token` |
| `POST` | `/api/admin/review` | 需 `x-admin-token`；`{ id, action: 'approve'｜'reject' }` |

### 安全設計

- 密碼用 PBKDF2-SHA256（100000 次迭代，Workers 上限）加隨機 salt。
- session 是隨機 bearer token，資料庫只存它的 SHA-256。
- 註冊時記錄 `CF-Connecting-IP`，`users.created_ip` 是唯一索引，因此**一個 IP 只能有一個帳號**。
- 每個帳號最多 5 筆待審核投稿；新投稿一律 `pending`，要管理員用 `ADMIN_TOKEN` 放行才會出現在公開列表。
- 沒有 cookie，CORS 為 `*`，所以 DSH 每次啟動換 port 也能用。

### 部署指令（在 `server/`）

```powershell
npm install                     # 安裝 wrangler
npx wrangler login              # 或設定 CLOUDFLARE_API_TOKEN
npx wrangler d1 create valorant-lookup      # 記下 database_id 填進 wrangler.toml
npx wrangler d1 execute valorant-lookup --remote --file=./schema.sql
npx wrangler secret put ADMIN_TOKEN         # 貼上你自訂的管理金鑰
npx wrangler deploy
```

`.admin-token`、`.dev.vars` 都在 `.gitignore` 裡，不會被推送。

### 已知限制

- **`.workers.dev` 在中國大陸多數網路連不上**。要給中國大陸使用者用，得綁自己的網域（Cloudflare 自訂網域仍可能不穩）；目前以香港／有代理的網路為主。
- 目前**沒有寄信驗證**：Email 只當帳號識別，沒有驗證信。要加驗證需要接 Resend/Brevo 之類服務並設定寄件網域。
- 點位列表讀取的 GitHub raw 網址在中國大陸也不通，會退到 jsDelivr；兩者都失敗時「點位教學」只能顯示社群 API 的內容或錯誤提示。

## 授權

MIT，見 [LICENSE](LICENSE)。
