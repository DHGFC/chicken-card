/* 設定檔:之後接上 Google Apps Script 時只需要改這裡 */
window.CARD_CONFIG = {
  // Apps Script 網頁應用程式網址。留空 = 示範模式(用下方假資料;點圈圈會從第 1 格開始依序蓋章預覽)
  API_URL: "",

  // 線上菜單網址(集點卡背面的 QR 圖案會前往這裡)。可填同網站的相對路徑或完整網址;留空 = 點了不會跳轉
  MENU_URL: "menu.html",

  // 集點卡網址(菜單最下方的「回到集點卡」會前往這裡)
  CARD_URL: "index.html",

  // 示範模式使用的假資料
  DEMO: {
    displayNo: "001",      // 顧客看到的虛擬卡號
    stamps: 0,             // 已蓋章數(0 到 21);一律從第 1 格開始依序計算。想預覽已蓋幾格,改這個數字
    expires: ""            // 例如 "2027-01-13",留空會顯示空白底線
  }
};

/*
  正式模式(API_URL 有填)時,線上卡網址格式為:
    index.html?t=<後台隨機碼>
  後端要回傳的 JSON 格式:
    { "ok": true, "displayNo": "001", "stamps": 5, "expires": "2027-01-13", "menuUrl": "https://..." }
  找不到卡時回傳:
    { "ok": false }
  注意:網頁畫面只會顯示 displayNo,不會顯示後台隨機碼。
*/
