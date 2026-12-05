// 姓名：刘思媛 | 学号：24002120422 | 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：科技新闻列表页逻辑，fetch 调用 /api/news 并渲染新闻列表

(function () {
  'use strict';

  var lsyListBox = document.getElementById('lsyNewsList');
  var lsyStateNode = document.getElementById('lsyNewsState');
  var lsyCountNode = document.getElementById('lsyNewsCount');

  if (!lsyListBox) {
    return;
  }

  // 序号补零，如 1 -> 01
  function lsyFormatIndex(lsyIndex) {
    return lsyIndex < 10 ? '0' + lsyIndex : String(lsyIndex);
  }

  function lsyShowState(lsyState, lsyMessage) {
    lsyStateNode.dataset.state = lsyState;
    lsyStateNode.textContent = lsyMessage;
    lsyStateNode.hidden = false;
  }

  // 创建单条新闻节点，统一使用 textContent 防止 XSS
  function lsyCreateItem(lsyNews, lsyIndex) {
    var lsyItem = document.createElement('article');
    lsyItem.className = 'lsy_news_item';
    lsyItem.style.animationDelay = Math.min(lsyIndex * 0.05, 0.5) + 's';

    var lsyHead = document.createElement('div');
    lsyHead.className = 'lsy_news_item_head';

    var lsyIndexNode = document.createElement('span');
    lsyIndexNode.className = 'lsy_news_index';
    lsyIndexNode.textContent = lsyFormatIndex(lsyIndex + 1);

    var lsyTitle = document.createElement('h3');
    lsyTitle.className = 'lsy_news_item_title';
    lsyTitle.textContent = lsyNews.title || '无标题';

    lsyHead.appendChild(lsyIndexNode);
    lsyHead.appendChild(lsyTitle);

    var lsySummary = document.createElement('p');
    lsySummary.className = 'lsy_news_item_summary';
    lsySummary.textContent = lsyNews.summary || '暂无摘要';

    var lsyMeta = document.createElement('div');
    lsyMeta.className = 'lsy_news_item_meta';

    var lsySource = document.createElement('span');
    lsySource.className = 'lsy_news_source';
    lsySource.textContent = lsyNews.source || '未知来源';

    var lsyTime = document.createElement('span');
    lsyTime.className = 'lsy_news_time';
    lsyTime.textContent = lsyNews.publish_time || '-';

    lsyMeta.appendChild(lsySource);
    lsyMeta.appendChild(lsyTime);

    lsyItem.appendChild(lsyHead);
    lsyItem.appendChild(lsySummary);
    lsyItem.appendChild(lsyMeta);

    return lsyItem;
  }

  function lsyRenderList(lsyList) {
    lsyListBox.innerHTML = '';

    if (!lsyList.length) {
      lsyShowState('empty', '暂无新闻数据，请先向 lsy_news 表插入数据');
      lsyCountNode.textContent = '共 0 条';
      return;
    }

    lsyStateNode.hidden = true;

    var lsyFragment = document.createDocumentFragment();

    for (var lsyI = 0; lsyI < lsyList.length; lsyI += 1) {
      lsyFragment.appendChild(lsyCreateItem(lsyList[lsyI], lsyI));
    }

    lsyListBox.appendChild(lsyFragment);
    lsyCountNode.textContent = '共 ' + lsyList.length + ' 条';
  }

  // 请求接口并渲染
  function lsyLoadNews() {
    window.fetch('/api/news', { cache: 'no-store' })
      .then(function (lsyResponse) {
        return lsyResponse.json();
      })
      .then(function (lsyResult) {
        console.log('[lsy] /api/news 返回数据：', lsyResult);

        if (lsyResult.code !== 0) {
          console.error('[lsy] 获取新闻列表失败：', lsyResult);
          lsyShowState('error', lsyResult.msg || '获取新闻列表失败');
          lsyCountNode.textContent = '加载失败';
          return;
        }

        lsyRenderList((lsyResult.data && lsyResult.data.lsyList) || []);
      })
      .catch(function (lsyError) {
        console.error('[lsy] 请求 /api/news 失败：', lsyError);
        lsyShowState('error', '请求失败，请确认后端服务已启动（http://localhost:8422）');
        lsyCountNode.textContent = '加载失败';
      });
  }

  lsyLoadNews();
})();
