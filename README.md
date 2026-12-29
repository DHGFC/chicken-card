# 多國炸雞點卡 + 菜單

## 開啟方式
- 最簡單:直接雙擊 `index.html`(網址會是 `file://…`,集點卡與菜單互相跳轉都可以用)。
- 建議開發時用 VS Code:「檔案 → 開啟資料夾」選 `chicken-card`,安裝 Live Server,對 `index.html` 按右鍵選「Open with Live Server」。
- 手機預覽:電腦和手機連同一個 Wi-Fi,用手機開 Live Server 顯示的網址;或用 Chrome 按 F12 再按 Ctrl+Shift+M 切換手機模式。

## 檔案
集點卡
- `index.html`、`style.css`、`script.js`:集點卡(正面集點格、背面吉祥物與 QR 菜單入口,左右滑動翻面)
菜單
- `menu.html`、`menu.css`、`menu.js`:菜單頁(清單、介紹頁、語言切換、回到集點卡)
- `menu-data.js`:菜單的所有文字(菜名、標籤、過敏原、介紹;中文、English、越南文、印尼文、菲律賓文)
共用
- `config.js`:設定檔(後台網址、菜單網址、集點卡網址、示範資料)

## 兩頁怎麼串接(同一個分頁切換,不開新分頁)
- 集點卡背面的 QR 圖案是一個正常的連結 → `menu.html`(網址在 `config.js` 的 `MENU_URL`)。
- 菜單最下方的「回到集點卡」同樣是正常連結 → `index.html`(`CARD_URL`)。
- 正式模式下,集點卡會把後台隨機碼暫存在這個分頁,菜單的「回到集點卡」再帶回同一張卡;
  菜單網址上不會出現隨機碼。直接開菜單、沒經過集點卡時,回到的集點卡會提示「請從店家提供的連結開啟這張卡」。
- 網址只接受 http / https 或同網站的相對路徑;頁面本身是 `file://`(雙擊開啟)時,同資料夾的頁面也可以。
  `javascript:`、`data:` 等一律擋掉。

## 菜單
- 路由:`menu.html` 是清單;`menu.html#vn`、`#id`、`#ph`、`#th` 是四款的介紹頁。
- 語言:目前開放中文、English、越南文、印尼文、菲律賓文(按鈕在頂端)。
  選過的語言會記住;也可用 `menu.html?lang=en` 直接指定(語言代碼:zh、en、vi、id、tl)。
- 紅色標題列(「菜單」與「馥載難逢 / 袋袋相香」)固定為中文,不隨語言變動。
- 開放新語言或調整文字:在 `menu-data.js` 的 `langs` 設定 `live`,並在 `text` 補上同樣結構的翻譯。
- 各語言翻譯與過敏原那一行,請在正式上線前依實際配方與母語人士再確認一次。

## 集點卡
- 手機、平板、電腦一律是橫式卡片,集點格 7 欄 × 3 列;手機上只等比縮小。
- 看不見的那一面不能被鍵盤或滑鼠點到(避免在正面時按到背面的 QR)。
- 集點一律從第 1 格開始、依序往後(蓋了 N 章就是第 1 到第 N 格有顏色)。
- 示範模式:`config.js` 的 `API_URL` 留空,畫面用假資料(001 號、預設 0 章)。點圈圈會從第 1 格依序蓋章預覽,
  只有「下一格」能蓋,點最後一個已蓋的格子可取消;想預覽已蓋幾格,改 `DEMO.stamps`。
- 正式模式:填入 Google Apps Script 網址後,卡片網址為 `index.html?t=<後台隨機碼>`,
  畫面只顯示虛擬卡號(001、002…),圈圈不可點擊,蓋章只能由後台操作。

## 還沒做的
- 吉祥物圖案(集點卡背面的預留框)
- 越南文、印尼文、菲律賓文翻譯請母語人士校對
- Google 試算表與 Apps Script 後台

## 部署到 GitHub Pages
1. 在 GitHub 按「New repository」,名稱例如 `chicken-card`(免費方案要選 Public)。
2. 在新倉庫按「uploading an existing file」,把本資料夾「裡面的所有檔案」拖進去,再按「Commit changes」。
   `index.html` 必須在倉庫最外層,不要多包一層資料夾。
3. 到 Settings → Pages,Source 選「Deploy from a branch」,Branch 選 `main`、資料夾選 `/ (root)`,按 Save。
4. 等幾分鐘,網址會是 `https://你的帳號.github.io/chicken-card/`。
5. 之後更新:用「Add file → Upload files」上傳修改過的檔案並 Commit,網站會自動更新。

注意
- 倉庫和網站都是公開的,不要放密碼、金鑰、顧客資料或任何一張卡的隨機碼。
- `config.js` 的 `API_URL` 填入後,任何人都看得到,後端必須自己檢查隨機碼,且不能提供未驗證的蓋章功能。
- `.nojekyll` 是選用的空白檔案,上傳時沒有它也可以。
