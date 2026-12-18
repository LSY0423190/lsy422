// ============================================================
// AI 智能客服聊天页脚本
// 姓名：刘思媛 | 学号：24002120422 | 2026-12-08 | Kimi-K3
// 功能：消息渲染 / fetch 调后端 / 多轮会话 / 加载态 / 快捷问题
// ============================================================

// 生成会话 ID（按浏览器会话保留，后端据此做多轮上下文）
var lsy_sessionId = 'lsy_' + Date.now();

// DOM 引用
var lsy_chatBody = document.getElementById('lsy_chatBody');
var lsy_input = document.getElementById('lsy_input');
var lsy_sendBtn = document.getElementById('lsy_sendBtn');
var lsy_clearBtn = document.getElementById('lsy_clearBtn');
var lsy_healthLine = document.getElementById('lsy_healthLine');
var lsy_quickQs = document.getElementById('lsy_quickQs');
var lsy_sending = false; // 发送中锁，防连点

// 底部滚动到最新一条消息
function lsy_scrollBottom() {
  lsy_chatBody.scrollTop = lsy_chatBody.scrollHeight;
}

// 渲染一条消息气泡：role 为 user / bot，sources 为引用分类数组
function lsy_renderMsg(role, text, sources) {
  var row = document.createElement('div');
  row.className = 'lsy_msg ' + (role === 'user' ? 'lsy_msgUser' : 'lsy_msgBot');

  var avatar = document.createElement('div');
  avatar.className = 'lsy_avatar';
  avatar.textContent = role === 'user' ? '我' : '豆';

  var bubble = document.createElement('div');
  bubble.className = 'lsy_bubble';
  bubble.textContent = text;

  // 引用来源（RAG 检索命中的知识库分类）
  if (sources && sources.length) {
    var src = document.createElement('div');
    src.className = 'lsy_sources';
    src.textContent = '依据知识库：';
    sources.forEach(function (s) {
      var tag = document.createElement('span');
      tag.textContent = s;
      src.appendChild(tag);
    });
    bubble.appendChild(src);
  }

  row.appendChild(avatar);
  row.appendChild(bubble);
  lsy_chatBody.insertBefore(row, lsy_quickQs);
  lsy_scrollBottom();
  return row;
}

// 显示「正在输入」三点动画，返回动画节点用于移除
function lsy_showTyping() {
  var row = document.createElement('div');
  row.className = 'lsy_msg lsy_msgBot';
  row.id = 'lsy_typingRow';
  row.innerHTML = '<div class="lsy_avatar">豆</div>' +
    '<div class="lsy_bubble"><span class="lsy_typing"><i></i><i></i><i></i></span></div>';
  lsy_chatBody.insertBefore(row, lsy_quickQs);
  lsy_scrollBottom();
}

// 移除「正在输入」动画
function lsy_hideTyping() {
  var row = document.getElementById('lsy_typingRow');
  if (row) row.remove();
}

// 调用后端 /api/ai/chat 并渲染回复
function lsy_sendMessage(text) {
  text = (text || '').trim();
  if (!text || lsy_sending) return;

  lsy_sending = true;
  lsy_sendBtn.disabled = true;
  lsy_renderMsg('user', text);
  lsy_showTyping();

  // 控制台留证：本次发送内容（实验要求）
  console.log('[发送给后端]', { sessionId: lsy_sessionId, message: text });

  fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId: lsy_sessionId, message: text })
  })
    .then(function (r) { return r.json(); })
    .then(function (json) {
      console.log('[后端返回]', json);
      lsy_hideTyping();
      if (json.code === 0) {
        lsy_renderMsg('bot', json.data.reply, json.data.sources);
      } else {
        lsy_renderMsg('bot', '抱歉，出错了：' + json.msg);
      }
    })
    .catch(function (e) {
      console.error('[网络错误]', e);
      lsy_hideTyping();
      lsy_renderMsg('bot', '网络异常，请确认本地服务已启动（node backend/server.js）后重试。');
    })
    .finally(function () {
      lsy_sending = false;
      lsy_sendBtn.disabled = false;
      lsy_input.value = '';
      lsy_input.style.height = 'auto';
    });
}

// 发送按钮点击
lsy_sendBtn.addEventListener('click', function () {
  lsy_sendMessage(lsy_input.value);
});

// 键盘事件：Enter 发送、Shift+Enter 换行，输入框随内容增高
lsy_input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    lsy_sendMessage(lsy_input.value);
  }
});
lsy_input.addEventListener('input', function () {
  lsy_input.style.height = 'auto';
  lsy_input.style.height = Math.min(lsy_input.scrollHeight, 100) + 'px';
});

// 快捷问题点击：自动填入并发送
lsy_quickQs.addEventListener('click', function (e) {
  if (e.target.classList.contains('lsy_quickQ')) {
    lsy_sendMessage(e.target.textContent);
  }
});

// 清空对话：新会话 ID，重置消息区
lsy_clearBtn.addEventListener('click', function () {
  lsy_sessionId = 'lsy_' + Date.now();
  var rows = lsy_chatBody.querySelectorAll('.lsy_msg');
  rows.forEach(function (r) { r.remove(); });
  lsy_renderMsg('bot', '已开始新的对话，请问有什么可以帮您？');
});

// 启动时检查后端健康状态，回显是否已配置 API Key
fetch('/api/ai/health')
  .then(function (r) { return r.json(); })
  .then(function (json) {
    console.log('[健康检查]', json);
    if (json.code === 0) {
      lsy_healthLine.textContent = json.data.keyConfigured
        ? '在线 · 大模型已连接（' + json.data.model + '）'
        : '在线 · 本地演示模式（未配置 API Key）';
    }
  })
  .catch(function () {
    lsy_healthLine.textContent = '离线 · 请先启动后端服务';
  });
