// ============================================================
// 首页/聊天视图切换（浮球展开聊天，返回箭头回到首页）
// 姓名：刘思媛 | 学号：24002120422 | 2026-12-08 | Kimi-K3
// ============================================================

// 切换视图：home 或 chat
function lsy_switchView(name) {
  var home = document.getElementById('lsy_view_home');
  var chat = document.getElementById('lsy_view_chat');
  home.classList.remove('lsy_viewOn');
  chat.classList.remove('lsy_viewOn');
  if (name === 'chat') {
    chat.classList.add('lsy_viewOn');
  } else {
    home.classList.add('lsy_viewOn');
  }
}

// 绑定浮球与返回按钮
function lsy_initHome() {
  var fab = document.getElementById('lsy_aiFab');
  var back = document.getElementById('lsy_backHome');
  if (fab) fab.addEventListener('click', function () { lsy_switchView('chat'); });
  if (back) back.addEventListener('click', function () { lsy_switchView('home'); });
}

document.addEventListener('DOMContentLoaded', lsy_initHome);
