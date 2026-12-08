/* ============================================================
   手机端豆瓣书影音首页还原 · 交互脚本
   姓名：刘思媛 | 学号：24002120422 | 时间：2026-12-08 | 大模型：Kimi-K3
   ============================================================ */

// 频道Tab切换：点击顶部频道，显示对应内容面板
function lsy_initChannelTabs() {
  var channels = document.querySelectorAll('.lsy_channel');
  var panels = document.querySelectorAll('.lsy_panel');
  for (var i = 0; i < channels.length; i++) {
    channels[i].addEventListener('click', function () {
      var target = this.getAttribute('data-panel');
      for (var j = 0; j < channels.length; j++) {
        channels[j].classList.remove('lsy_active');
        panels[j].classList.remove('lsy_active');
      }
      this.classList.add('lsy_active');
      document.getElementById('lsy_panel_' + target).classList.add('lsy_active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// 区块二级Tab切换（影院热映/豆瓣热门、热播新剧/热播综艺）
function lsy_initSectionTabs() {
  var heads = document.querySelectorAll('.lsy_sectionHead');
  for (var i = 0; i < heads.length; i++) {
    var tabs = heads[i].querySelectorAll('.lsy_sectionTab');
    for (var j = 0; j < tabs.length; j++) {
      tabs[j].addEventListener('click', function () {
        var siblings = this.parentNode.querySelectorAll('.lsy_sectionTab');
        for (var k = 0; k < siblings.length; k++) siblings[k].classList.remove('lsy_active');
        this.classList.add('lsy_active');
      });
    }
  }
}

// 筛选chips单选（综合/国产剧…、全部/文学…）
function lsy_initChips() {
  var chipGroups = document.querySelectorAll('.lsy_chips, .lsy_subTabs');
  for (var g = 0; g < chipGroups.length; g++) {
    var items = chipGroups[g].querySelectorAll('.lsy_chip, .lsy_subTab');
    for (var i = 0; i < items.length; i++) {
      items[i].addEventListener('click', function () {
        var cls = this.classList.contains('lsy_chip') ? 'lsy_chipOn' : 'lsy_subOn';
        var sibs = this.parentNode.children;
        for (var j = 0; j < sibs.length; j++) sibs[j].classList.remove(cls);
        this.classList.add(cls);
      });
    }
  }
}

// 收藏心形按钮点击：♡+ 变 ♥+ 高亮
function lsy_initFav() {
  var favs = document.querySelectorAll('.lsy_fav');
  for (var i = 0; i < favs.length; i++) {
    favs[i].addEventListener('click', function (e) {
      e.stopPropagation();
      var on = this.classList.toggle('lsy_faved');
      this.textContent = on ? '♥+' : '♡+';
      this.style.background = on ? '#ff4757' : 'rgba(0,0,0,.35)';
    });
  }
}

// 底部Tabbar点击切换高亮
function lsy_initTabbar() {
  var tabs = document.querySelectorAll('.lsy_tabbar .lsy_tab');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener('click', function () {
      for (var j = 0; j < tabs.length; j++) tabs[j].classList.remove('lsy_tabOn');
      this.classList.add('lsy_tabOn');
    });
  }
}

// 页面可见区域注入作者信息条（若已存在则跳过，避免重复）
function lsy_injectAuthorBar() {
  if (document.querySelector('.lsy_authorBar')) return;
  var bar = document.createElement('div');
  bar.className = 'lsy_authorBar';
  bar.textContent = '姓名：刘思媛 | 学号：24002120422 | 时间：2026-12-08 | 大模型：Kimi-K3 | 功能名称：手机端豆瓣书影音首页一比一还原';
  document.querySelector('.lsy_phone').appendChild(bar);
}

// 页面初始化入口
function lsy_init() {
  lsy_initChannelTabs();
  lsy_initSectionTabs();
  lsy_initChips();
  lsy_initFav();
  lsy_initTabbar();
  // lsy_injectAuthorBar(); // 用户要求删除作者信息条
}

document.addEventListener('DOMContentLoaded', lsy_init);
