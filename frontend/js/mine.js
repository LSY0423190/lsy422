/* ============================================================
   豆瓣「我的」页 · 推荐流 ↔ 内嵌后台视图切换
   姓名：刘思媛 | 学号：24002120422 | 时间：2026-12-08 | 大模型：Kimi-K3
   ============================================================ */

// 切换到内嵌后台视图
function lsy_openAdmin() {
  document.getElementById('lsy_recommendView').style.display = 'none';
  document.getElementById('lsy_adminView').style.display = 'flex';
  window.scrollTo(0, 0);
}

// 切回推荐流
function lsy_closeAdmin() {
  document.getElementById('lsy_adminView').style.display = 'none';
  document.getElementById('lsy_recommendView').style.display = 'block';
  window.scrollTo(0, 0);
}

// 页面初始化：绑定「进入后台管理」链接、返回推荐流按钮
function lsy_mineInit() {
  var enter = document.getElementById('lsy_enterAdmin');
  if (enter) {
    enter.addEventListener('click', function (e) {
      e.preventDefault();
      lsy_openAdmin();
    });
  }
  var back = document.getElementById('lsy_backToFeed');
  if (back) {
    back.addEventListener('click', function (e) {
      e.preventDefault();
      lsy_closeAdmin();
    });
  }
}

document.addEventListener('DOMContentLoaded', lsy_mineInit);
