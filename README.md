# 多國炸雞點卡(第八版)

## 用 VS Code 開啟
1. VS Code 選「檔案 → 開啟資料夾」,選 `chicken-card`。
2. 安裝擴充功能 Live Server,對 `index.html` 按右鍵選「Open with Live Server」。
   (也可以直接雙擊 `index.html` 用瀏覽器開啟。)
3. 手機預覽:電腦和手機連同一個 Wi-Fi,用手機開 Live Server 顯示的網址。

## 檔案
- `index.html`:卡片結構(正面、背面)
- `style.css`:配色與版面(紅、金、綠、米白、炭黑;集點圈為台灣國旗配色)
- `script.js`:集點圈、左右滑動翻面、讀取後台資料
- `config.js`:設定檔(後台網址、線上菜單網址、示範資料)

## 第八版更新
- 手機(螢幕寬 600px 以下,或手機橫拿)不論怎麼轉都強制顯示直式卡片(3:5),橫拿時縮到剛好塞進畫面高度:正面集點圈改為 3 欄 × 7 列,
  背面改為吉祥物在上、QR 菜單在下。平板與電腦維持橫式卡片。
- 相關設定在 `style.css` 最底部的 `@media` 區塊。

## 部署到 GitHub Pages
1. 在 GitHub 建立新的 repository(例如 `chicken-card`),不要勾選自動建立 README。
2. 在這個資料夾執行:
   ```
   git init -b main
   git add .
   git commit -m "第八版"
   git remote add origin https://github.com/<你的帳號>/chicken-card.git
   git push -u origin main
   ```
3. 到 repository 的 Settings → Pages,Source 選「GitHub Actions」。
4. 之後每次 push 到 `main` 會自動部署(`.github/workflows/pages.yml`),網址為
   `https://<你的帳號>.github.io/chicken-card/`。
5. 正式模式的卡片網址:`https://<你的帳號>.github.io/chicken-card/?t=<後台隨機碼>`。

## 目前的狀態
- 示範模式:`config.js` 的 `API_URL` 留空,畫面用假資料(001 號、已蓋 5 格),圈圈可點擊預覽。
- 正式模式:填入 Google Apps Script 網址後,卡片網址改成 `index.html?t=<後台隨機碼>`,
  畫面只顯示虛擬卡號(001、002…),不會顯示後台隨機碼。圈圈不可點擊,蓋章只能由後台操作。

## 還沒做的
- 吉祥物圖案(背面左側預留框)
- 線上菜單網址(`config.js` 的 `MENU_URL`)
- Google 試算表與 Apps Script 後台
