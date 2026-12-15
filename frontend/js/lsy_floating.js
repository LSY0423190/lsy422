/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：AI 客服悬浮球：可拖拽、跨页面保持位置、点击弹出聊天窗
 */
(function lsy_initFloating() {
  const lsy_apiBase = 'http://127.0.0.1:8422/api';

  // 找到手机容器（豆瓣首页 .lsy_phone / 注册页 .lsy-phone / 聊天页 .lsy_phone）
  const lsy_container = document.querySelector('.lsy_phone') || document.querySelector('.lsy-phone') || document.body;
  lsy_container.style.position = lsy_container.style.position || 'relative';
  lsy_container.style.overflow = lsy_container.style.overflow || 'hidden';

  // 1) 注入悬浮球 + 聊天窗 DOM（直接挂进手机容器）
  const lsy_fab = document.createElement('div');
  lsy_fab.className = 'lsy-fab';
  lsy_fab.id = 'lsy-fab';
  // 图二：白耳机图标（黑色圆形底）
  lsy_fab.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3a7 7 0 0 0-7 7v4a3 3 0 0 0 3 3h1v-6H7v-1a5 5 0 0 1 10 0v1h-1v6h1a3 3 0 0 0 3-3v-4a7 7 0 0 0-7-7z" fill="#fff"/></svg>';

  const lsy_panel = document.createElement('div');
  lsy_panel.className = 'lsy-fabPanel';
  lsy_panel.id = 'lsy-fabPanel';
  // 常见问题快捷标签（点击直接发送）
  const lsy_faq = [
    '如何修改昵称？',
    '忘记密码怎么办？',
    '怎么绑定手机号？',
    '如何删除我的评论？',
    '怎么开通豆瓣时间？'
  ];
  const lsy_faqHtml = lsy_faq.map(q => `<button class="lsy-faqChip" data-q="${q}">${q}</button>`).join('');
  lsy_panel.innerHTML = `
    <div class="lsy-fabPanelHead">
      <h3>豆小 · AI 客服</h3>
      <button id="lsy-fabClose" aria-label="关闭">×</button>
    </div>
    <div class="lsy-faqBar">${lsy_faqHtml}</div>
    <div class="lsy-fabPanelBody" id="lsy-fabBody">
      <div class="lsy-fabMsg lsy-bot">你好，我是豆小～ 可以点上面的常见问题，或直接输入。</div>
    </div>
    <div class="lsy-fabPanelInput">
      <input type="text" id="lsy-fabInput" placeholder="请输入问题…" autocomplete="off" />
      <button id="lsy-fabSend" aria-label="发送">➤</button>
    </div>`;

  lsy_container.appendChild(lsy_fab);
  lsy_container.appendChild(lsy_panel);

  // 2) 从 localStorage 恢复位置（clamp 到安全区域，避免越界到 topbar/tabbar）
  const FAB_SIZE_INIT = 52;
  const TOP_SAFE_INIT = 64;
  const BOTTOM_SAFE_INIT = 90;
  const lsy_pos = localStorage.getItem('lsy_fab_pos_v6');
  if (lsy_pos) {
    try {
      const p = JSON.parse(lsy_pos);
      const cw = lsy_container.clientWidth || window.innerWidth;
      const ch = lsy_container.clientHeight || window.innerHeight;
      const safeX = Math.max(2, Math.min(cw - FAB_SIZE_INIT - 2, p.x));
      const safeY = Math.max(TOP_SAFE_INIT + 2, Math.min(ch - BOTTOM_SAFE_INIT - FAB_SIZE_INIT - 2, p.y));
      lsy_fab.style.left = safeX + 'px';
      lsy_fab.style.top = safeY + 'px';
      lsy_fab.style.right = 'auto';
      lsy_fab.style.bottom = 'auto';
    } catch (e) {}
  }

  // 3) 拖拽逻辑（鼠标 + 触摸双支持；边界用容器视口大小）
  let isDragging = false, startX = 0, startY = 0, originLeft = 0, originTop = 0, moved = false;
  const FAB_SIZE = 52;

  function lsy_getPoint(e) {
    if (e.touches && e.touches[0]) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    return { x: e.clientX, y: e.clientY };
  }

  function lsy_onStart(e) {
    isDragging = true;
    moved = false;
    const rect = lsy_fab.getBoundingClientRect();
    const containerRect = lsy_container.getBoundingClientRect();
    originLeft = rect.left - containerRect.left;
    originTop = rect.top - containerRect.top;
    const pt = lsy_getPoint(e);
    startX = pt.x;
    startY = pt.y;
    lsy_fab.style.left = originLeft + 'px';
    lsy_fab.style.top = originTop + 'px';
    lsy_fab.style.right = 'auto';
    lsy_fab.style.bottom = 'auto';
    // 只对触摸 preventDefault（阻止页面滚动），鼠标不 preventDefault，否则 click 被吞
    if (e.type === 'touchstart') e.preventDefault();
  }

  function lsy_onMove(e) {
    if (!isDragging) return;
    const pt = lsy_getPoint(e);
    const dx = pt.x - startX;
    const dy = pt.y - startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
    let newLeft = originLeft + dx;
    let newTop = originTop + dy;
    // 边界：容器宽高，至少留 2px 在外；顶部避开 topbar（64px），底部避开 tabbar（90px）
    const cw = lsy_container.clientWidth || window.innerWidth;
    const ch = lsy_container.clientHeight || window.innerHeight;
    const TOP_SAFE = 64;   // 顶部 topbar 高度
    const BOTTOM_SAFE = 90; // 底部 tabbar 高度
    newLeft = Math.max(2, Math.min(cw - FAB_SIZE - 2, newLeft));
    newTop = Math.max(TOP_SAFE + 2, Math.min(ch - BOTTOM_SAFE - FAB_SIZE - 2, newTop));
    lsy_fab.style.left = newLeft + 'px';
    lsy_fab.style.top = newTop + 'px';
    if (e.type === 'touchmove') e.preventDefault();
  }

  function lsy_onEnd() {
    if (!isDragging) return;
    isDragging = false;
    localStorage.setItem('lsy_fab_pos_v6', JSON.stringify({
      x: parseFloat(lsy_fab.style.left) || 0,
      y: parseFloat(lsy_fab.style.top) || 0
    }));
  }

  // 鼠标事件
  lsy_fab.addEventListener('mousedown', lsy_onStart);
  document.addEventListener('mousemove', lsy_onMove);
  document.addEventListener('mouseup', lsy_onEnd);
  // 触摸事件（手机端）
  lsy_fab.addEventListener('touchstart', lsy_onStart, { passive: false });
  document.addEventListener('touchmove', lsy_onMove, { passive: false });
  document.addEventListener('touchend', lsy_onEnd);

  // 双击（非拖拽）跳转到独立聊天页
  let lsy_lastTap = 0;
  function lsy_openChatPage(e) {
    if (e) { e.stopPropagation(); e.preventDefault(); }
    if (moved) { moved = false; return; }
    location.href = 'ai_chat.html';
  }
  lsy_fab.addEventListener('dblclick', lsy_openChatPage);
  // 手机端：两次 touchend 间隔 <300ms 视为双击
  lsy_fab.addEventListener('touchend', () => {
    if (moved) { moved = false; return; }
    const now = Date.now();
    if (now - lsy_lastTap < 300) {
      lsy_openChatPage();
      lsy_lastTap = 0;
    } else {
      lsy_lastTap = now;
    }
  });
})();
