/* 設定檔:之後接上 Google Apps Script 時只需要改這裡 */
window.CARD_CONFIG = {
  // Apps Script 網頁應用程式網址。留空 = 示範模式(用下方假資料,圈圈可點擊預覽)
  API_URL: "",

  // 線上菜單網址。留空 = 點 QR 圖案不會跳轉
  MENU_URL: "",

  // 示範模式使用的假資料
  DEMO: {
    displayNo: "001",      // 顧客看到的虛擬卡號
    stamps: 5,             // 已蓋章數(0 到 21)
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
