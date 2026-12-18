/* ============================================================
   豆瓣书影音后台管理页 · 交互脚本
   姓名：刘思媛 | 学号：24002120422 | 时间：2026-12-08 | 大模型：Kimi-K3
   ============================================================ */

// 通用 fetch 请求本地 mock 数据（失败时输出 console.error 方便定位）
// 兼容模式：fetch 失败（如 file:// 协议被 CORS 拦截）时自动降级使用内嵌静态数据
const lsy_mockData = {
  'lsy-stats.json': {
    stats: [
      { title: '今日浏览', value: '12,480', trend: '+12.5%' },
      { title: '新增用户', value: '326', trend: '+8.2%' },
      { title: '待审评论', value: '48', trend: '-5.1%' },
      { title: '内容总数', value: '2,315', trend: '+2.4%' }
    ]
  },
  'lsy-contents.json': {
    list: [
      { id: 1, title: '悲惨世界', type: '电影', rating: 8.3, status: '已上线', date: '2026-12-01' },
      { id: 2, title: '泥面人', type: '电影', rating: 7.6, status: '已上线', date: '2026-12-02' },
      { id: 3, title: '两京十五日', type: '电视剧', rating: 6.6, status: '已上线', date: '2026-12-03' },
      { id: 4, title: '我的有罪之人', type: '电视剧', rating: 8.4, status: '已上线', date: '2026-12-04' },
      { id: 5, title: '日瓦戈医生', type: '读书', rating: 9.1, status: '待审核', date: '2026-12-05' },
      { id: 6, title: '简筑｜聊听花絮', type: '播客', rating: 8.8, status: '已上线', date: '2026-12-06' },
      { id: 7, title: 'Intentions', type: '音乐', rating: 7.7, status: '待审核', date: '2026-12-07' },
      { id: 8, title: '新年圆舞曲之夜', type: '同城活动', rating: 0, status: '已上线', date: '2026-12-08' }
    ]
  },
  'lsy-comments.json': {
    list: [
      { id: 1, user: '豆友298243790', content: '家人们别被骗了，这两个软件是专门拿来骗人的', time: '2026-12-08 18:30', status: '已通过' },
      { id: 2, user: '裸辞群众', content: '大家注意识别，提醒：大家注意避雷', time: '2026-12-08 17:12', status: '待审核' },
      { id: 3, user: 'Wasian', content: '这部电影的镜头语言太绝了，二刷依然震撼', time: '2026-12-08 15:40', status: '待审核' },
      { id: 4, user: 'Leo', content: '我看你这个名字好眼熟哦，是经常在豆瓣上面评论的', time: '2026-12-08 14:05', status: '已通过' },
      { id: 5, user: '泥巴烂了', content: '赶快来啊，人呢，怎么样了啊', time: '2026-12-08 11:22', status: '已通过' }
    ]
  },
  'lsy-users.json': {
    list: [
      { id: 1, name: '豆友298243790', phone: '138****2431', region: '北京', joined: '2026-01-15', level: 'Lv.5' },
      { id: 2, name: '裸辞群众', phone: '159****8820', region: '上海', joined: '2026-02-20', level: 'Lv.3' },
      { id: 3, name: 'Wasian', phone: '186****0913', region: '广州', joined: '2026-03-08', level: 'Lv.4' },
      { id: 4, name: 'Leo', phone: '137****5521', region: '深圳', joined: '2026-04-19', level: 'Lv.2' },
      { id: 5, name: '泥巴烂了', phone: '150****7788', region: '成都', joined: '2026-05-30', level: 'Lv.1' }
    ]
  }
};

async function lsy_fetchJSON(url) {
  try {
    var resp = await fetch(url);
    if (!resp.ok) {
      console.error('[admin] fetch 失败', url, 'HTTP', resp.status);
      return lsy_getMockData(url);
    }
    var json = await resp.json();
    console.log('[admin] fetch 成功', url, json);
    return json.data;
  } catch (e) {
    console.error('[admin] fetch 异常（使用内嵌数据）', url, e);
    return lsy_getMockData(url);
  }
}

// 根据 URL 文件名返回内嵌 mock 数据
function lsy_getMockData(url) {
  var filename = url.split('/').pop();
  console.log('[admin] 使用内嵌数据:', filename);
  return lsy_mockData[filename] || null;
}

// 侧边栏视图切换：点击菜单切换右侧面板与标题（同时适配侧边栏和手机菜单）
function lsy_initMenu() {
  var items = document.querySelectorAll('.lsy_sidebarItem[data-view], .lsy_menuItem[data-view]');
  var titles = { dashboard: '数据看板', content: '内容管理', comment: '评论审核', user: '用户管理' };
  for (var i = 0; i < items.length; i++) {
    items[i].addEventListener('click', function (e) {
      e.preventDefault();
      var view = this.getAttribute('data-view');
      // 清空所有菜单的高亮（侧边栏 + 手机菜单）
      var allMenu = document.querySelectorAll('.lsy_sidebarItem[data-view], .lsy_menuItem[data-view]');
      for (var j = 0; j < allMenu.length; j++) allMenu[j].classList.remove('lsy_menuOn');
      this.classList.add('lsy_menuOn');
      var views = document.querySelectorAll('.lsy_view');
      for (var k = 0; k < views.length; k++) views[k].classList.remove('lsy_viewOn');
      document.getElementById('lsy_view_' + view).classList.add('lsy_viewOn');
      document.getElementById('lsy_pageTitle').textContent = titles[view];
    });
  }
}

// 渲染数据看板统计卡片
async function lsy_renderStats() {
  var data = await lsy_fetchJSON('data/lsy-stats.json');
  if (!data) return;
  var wrap = document.getElementById('lsy_statGrid');
  var html = '';
  for (var i = 0; i < data.stats.length; i++) {
    var s = data.stats[i];
    var down = s.trend.indexOf('-') === 0 ? ' lsy_down' : '';
    html += '<div class="lsy_statCard"><h3>' + s.title + '</h3>'
      + '<div class="lsy_statValue">' + s.value + '</div>'
      + '<div class="lsy_statTrend' + down + '">较昨日 ' + s.trend + '</div></div>';
  }
  wrap.innerHTML = html;

  // 动态列表用内容数据生成
  var cdata = await lsy_fetchJSON('data/lsy-contents.json');
  if (cdata) {
    var alist = document.getElementById('lsy_activityList');
    var ah = '';
    for (var j = 0; j < cdata.list.length; j++) {
      var c = cdata.list[j];
      ah += '<p>「<b>' + c.title + '</b>」（' + c.type + '）' + (c.status === '待审核' ? '正在等待审核' : '已发布上线') + '</p>';
    }
    alist.innerHTML = ah;
  }
}

// 渲染内容管理表格
async function lsy_renderContents() {
  var data = await lsy_fetchJSON('data/lsy-contents.json');
  if (!data) return;
  window.lsy_contents = data.list;
  lsy_drawContents(data.list);
}

// 根据过滤后的列表绘制内容表格
function lsy_drawContents(list) {
  var tbody = document.getElementById('lsy_contentTbody');
  if (!list.length) { tbody.innerHTML = '<tr><td colspan="7" class="lsy_loading">暂无匹配数据</td></tr>'; return; }
  var html = '';
  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    var badge = c.status === '待审核'
      ? '<span class="lsy_badge lsy_badgeOrange">待审核</span>'
      : '<span class="lsy_badge lsy_badgeGreen">已上线</span>';
    html += '<tr><td>' + c.id + '</td><td>' + c.title + '</td><td>' + c.type + '</td>'
      + '<td>' + (c.rating ? c.rating.toFixed(1) : '—') + '</td><td>' + badge + '</td><td>' + c.date + '</td>'
      + '<td><button class="lsy_opBtn lsy_opGreen" onclick="lsy_toggleStatus(' + c.id + ')">审核</button>'
      + '<button class="lsy_opBtn lsy_opRed" onclick="lsy_deleteContent(' + c.id + ')">删除</button></td></tr>';
  }
  tbody.innerHTML = html;
}

// 内容：审核切换状态
function lsy_toggleStatus(id) {
  for (var i = 0; i < window.lsy_contents.length; i++) {
    if (window.lsy_contents[i].id === id) {
      window.lsy_contents[i].status = window.lsy_contents[i].status === '待审核' ? '已上线' : '待审核';
    }
  }
  lsy_drawContents(window.lsy_contents);
}

// 内容：删除
function lsy_deleteContent(id) {
  window.lsy_contents = window.lsy_contents.filter(function (c) { return c.id !== id; });
  lsy_drawContents(window.lsy_contents);
}

// 内容：搜索过滤
function lsy_initContentSearch() {
  var input = document.getElementById('lsy_contentSearch');
  input.addEventListener('input', function () {
    var kw = this.value.trim();
    var filtered = window.lsy_contents.filter(function (c) {
      return c.title.indexOf(kw) !== -1;
    });
    lsy_drawContents(filtered);
  });
  // 新增按钮：弹出简易录入
  document.getElementById('lsy_contentAdd').addEventListener('click', function () {
    var title = prompt('请输入新增内容标题：');
    if (!title) return;
    var newId = window.lsy_contents.length
      ? Math.max.apply(null, window.lsy_contents.map(function (c) { return c.id; })) + 1
      : 1;
    window.lsy_contents.push({
      id: newId, title: title, type: '未分类', rating: 0,
      status: '待审核', date: new Date().toISOString().slice(0, 10)
    });
    lsy_drawContents(window.lsy_contents);
  });
}

// 渲染评论审核表格
async function lsy_renderComments() {
  var data = await lsy_fetchJSON('data/lsy-comments.json');
  if (!data) return;
  // 待审核优先置顶
  window.lsy_comments = data.list.slice().sort(function (a, b) {
    return (a.status === '待审核' ? 0 : 1) - (b.status === '待审核' ? 0 : 1);
  });
  lsy_drawComments(window.lsy_comments);
}

// 绘制评论表格
function lsy_drawComments(list) {
  var tbody = document.getElementById('lsy_commentTbody');
  var html = '';
  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    var badge = c.status === '待审核'
      ? '<span class="lsy_badge lsy_badgeOrange">待审核</span>'
      : '<span class="lsy_badge lsy_badgeGreen">已通过</span>';
    html += '<tr><td>' + c.id + '</td><td>' + c.user + '</td><td>' + c.content + '</td>'
      + '<td>' + c.time + '</td><td>' + badge + '</td>'
      + '<td><button class="lsy_opBtn lsy_opGreen" onclick="lsy_approveComment(' + c.id + ')">通过</button>'
      + '<button class="lsy_opBtn lsy_opRed" onclick="lsy_deleteComment(' + c.id + ')">删除</button></td></tr>';
  }
  tbody.innerHTML = html;
}

// 评论：通过审核
function lsy_approveComment(id) {
  for (var i = 0; i < window.lsy_comments.length; i++) {
    if (window.lsy_comments[i].id === id) window.lsy_comments[i].status = '已通过';
  }
  window.lsy_comments = window.lsy_comments.sort(function (a, b) {
    return (a.status === '待审核' ? 0 : 1) - (b.status === '待审核' ? 0 : 1);
  });
  lsy_drawComments(window.lsy_comments);
}

// 评论：删除
function lsy_deleteComment(id) {
  window.lsy_comments = window.lsy_comments.filter(function (c) { return c.id !== id; });
  lsy_drawComments(window.lsy_comments);
}

// 渲染用户管理表格
async function lsy_renderUsers() {
  var data = await lsy_fetchJSON('data/lsy-users.json');
  if (!data) return;
  var tbody = document.getElementById('lsy_userTbody');
  var html = '';
  for (var i = 0; i < data.list.length; i++) {
    var u = data.list[i];
    html += '<tr><td>' + u.id + '</td><td>' + u.name + '</td><td>' + u.phone + '</td>'
      + '<td>' + u.region + '</td><td>' + u.level + '</td><td>' + u.joined + '</td>'
      + '<td><button class="lsy_opBtn lsy_opGray" onclick="lsy_banUser(this)">封禁</button></td></tr>';
  }
  tbody.innerHTML = html;
}

// 用户：封禁（演示行内状态切换）
function lsy_banUser(btn) {
  var row = btn.parentNode.parentNode;
  var name = row.children[1].textContent;
  btn.textContent = '已封禁';
  btn.classList.remove('lsy_opGray');
  btn.classList.add('lsy_opRed');
  alert('用户「' + name + '」已被封禁');
}

// 页面初始化入口
function lsy_adminInit() {
  lsy_initMenu();
  lsy_renderStats();
  lsy_renderContents();
  lsy_initContentSearch();
  lsy_renderComments();
  lsy_renderUsers();
}

document.addEventListener('DOMContentLoaded', lsy_adminInit);
