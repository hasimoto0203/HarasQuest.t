/* ===== script.js ===== */

// 1. URLパラメータを取得
const params = new URLSearchParams(window.location.search);
const type = params.get('type');   // 'pawahara', 'aluhara', 'sekuhara'
const level = params.get('level'); // 'easy', 'normal', 'hard'

// 2. 背景画像を種類ごとに切り替え
switch(type) {
  case 'pawahara':
    document.body.style.backgroundImage = "url('images/pawahara_office.png')";
    break;
  case 'aluhara':
    document.body.style.backgroundImage = "url('images/aluhara_office.png')";
    break;
  case 'sekuhara':
    document.body.style.backgroundImage = "url('images/sekuhara_office.png')";
    break;
  default:
    document.body.style.backgroundImage = "url('images/モダンなオフィス空間.png')";
}

// 3. 難易度ごとにコンテナのボーダー色を変更
const container = document.querySelector('.container');
switch(level) {
  case 'easy':
    container.style.border = "3px solid #00ff00";  // 緑
    break;
  case 'normal':
    container.style.border = "3px solid #ffff00";  // 黄
    break;
  case 'hard':
    container.style.border = "3px solid #ff0000";  // 赤
    break;
  default:
    container.style.border = "3px solid #fff";     // デフォルト白
}

// 4. チャット形式を種類ごとに切り替え
const chatFace = document.getElementById('chat-window');
const chatLine = document.getElementById('chat-window-line');
const chatGchat = document.getElementById('chat-window-gchat');

// 初期非表示
chatFace.style.display = 'none';
chatLine.style.display = 'none';
chatGchat.style.display = 'none';

// パワハラ種類ごとに表示する形式を変える例
if(type === 'pawahara') {
  chatFace.style.display = 'block';       // 対面形式
} else if(type === 'aluhara') {
  chatLine.style.display = 'block';       // LINE風
} else if(type === 'sekuhara') {
  chatGchat.style.display = 'block';      // Google Chat風
}


function showChatMessages() {
  let chatArea;
  if(type === 'pawahara') chatArea = chatFace;
  else if(type === 'aluhara') chatArea = chatLine;
  else if(type === 'sekuhara') chatArea = chatGchat;

  chatArea.innerHTML = ""; // 初期化
  initialMessages[type].forEach(msg => {
    const p = document.createElement('p');
    p.textContent = msg;
    chatArea.appendChild(p);
  });
}

// 6. ページ読み込み時にチャット表示
window.addEventListener('DOMContentLoaded', showChatMessages);
