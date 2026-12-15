/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-10 | 大模型：Claude
 * 作用：汉堡按钮触发侧边栏抽屉的开关逻辑（DOM 已物理放在 .lsy_phone 内）
 * 说明：所有页面统一使用 .lsy_hamburger 类（无 id），故用 querySelectorAll 批量绑定
 */

const lsyDrawer = document.getElementById('lsy-drawer');
const lsyDrawerMask = document.getElementById('lsy-drawerMask');
const lsyDrawerClose = document.getElementById('lsy-drawerClose');
const lsyDrawerName = document.getElementById('lsy-drawerName');

// 读取登录用户昵称（未登录则用默认"豆友"）
(function lsy_initDrawerName() {
  try {
    const lsy_raw = localStorage.getItem('lsy_user');
    if (lsy_raw) {
      const lsy_user = JSON.parse(lsy_raw);
      lsyDrawerName.textContent = lsy_user.nickname || ('豆友' + (lsy_user.id || '298610192'));
      return;
    }
  } catch (e) { /* ignore */ }
  lsyDrawerName.textContent = '豆友298610192';
})();

function lsy_openDrawer() {
  lsyDrawer.classList.add('lsy-drawerOn');
  lsyDrawerMask.classList.add('lsy-drawerMaskOn');
  // 不再锁 body 滚动：抽屉与外面页面是两个独立滚动容器，各自滚各自的互不干扰
  console.log('侧边栏打开');
}
function lsy_closeDrawer() {
  lsyDrawer.classList.remove('lsy-drawerOn');
  lsyDrawerMask.classList.remove('lsy-drawerMaskOn');
  console.log('侧边栏关闭');
}

// 页面加载时强制确保 drawer 是隐藏状态（防止刷新后停留在展开位置）
(function lsy_initDrawerHidden() {
  lsyDrawer.classList.remove('lsy-drawerOn');
  lsyDrawerMask.classList.remove('lsy-drawerMaskOn');
})();

// 批量绑定所有汉堡按钮（douban/mine/index/groups 等页面均使用 .lsy_hamburger）
// 单击 = 打开侧边栏；双击 = 跳转后台管理 admin.html（用延迟单击避免冲突）
const lsyHamburgers = document.querySelectorAll('.lsy_hamburger');
for (let lsy_i = 0; lsy_i < lsyHamburgers.length; lsy_i++) {
  const lsy_btn = lsyHamburgers[lsy_i];
  let lsy_clickTimer = null;
  lsy_btn.addEventListener('click', function () {
    // 单击：延迟 250ms 等第二次点击；如果 250ms 内没有第二次，再真正打开抽屉
    if (lsy_clickTimer) {
      clearTimeout(lsy_clickTimer);
      lsy_clickTimer = null;
      // 双击：清掉之前的单击定时器，直接跳后台管理页
      console.log('双击汉堡按钮 → 跳转后台管理 admin.html');
      location.href = 'admin.html';
      return;
    }
    lsy_clickTimer = setTimeout(function () {
      lsy_clickTimer = null;
      lsy_openDrawer();
    }, 250);
  });
}
lsyDrawerClose.addEventListener('click', lsy_closeDrawer);
lsyDrawerMask.addEventListener('click', lsy_closeDrawer);
