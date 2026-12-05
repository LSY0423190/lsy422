// 姓名：刘思媛 | 学号：24002120422 | 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：图文列表页逻辑，fetch 调用 /api/gallery，渲染“上图下文”网格卡片；
//       图片加载失败时移除图片，显示渐变占位色块，避免出现破图图标。

(function () {
  'use strict';

  var lsyGrid = document.getElementById('lsyGalleryGrid');
  var lsyStateNode = document.getElementById('lsyGalleryState');
  var lsyCountNode = document.getElementById('lsyGalleryCount');

  // 占位色块配色，按卡片序号循环使用
  var lsyPalette = [
    'linear-gradient(135deg, #1e3a8a, #7c3aed)',
    'linear-gradient(135deg, #0f766e, #0ea5e9)',
    'linear-gradient(135deg, #7c2d12, #be123c)',
    'linear-gradient(135deg, #312e81, #0e7490)',
    'linear-gradient(135deg, #14532d, #65a30d)',
    'linear-gradient(135deg, #581c87, #db2777)'
  ];

  if (!lsyGrid) {
    return;
  }

  function lsyShowState(lsyState, lsyMessage) {
    lsyStateNode.dataset.state = lsyState;
    lsyStateNode.textContent = lsyMessage;
    lsyStateNode.hidden = false;
  }

  // 图片加载失败时隐藏图片，露出底层的占位色块
  function lsyCreateThumb(lsyItem, lsyIndex) {
    var lsyThumb = document.createElement('div');
    lsyThumb.className = 'lsy_gallery_thumb';
    lsyThumb.style.background = lsyPalette[lsyIndex % lsyPalette.length];

    var lsyFallback = document.createElement('div');
    lsyFallback.className = 'lsy_gallery_fallback';
    lsyFallback.appendChild(document.createTextNode(lsyItem.category || '图片加载失败'));

    var lsyImg = document.createElement('img');
    lsyImg.className = 'lsy_gallery_img';
    lsyImg.alt = lsyItem.title || '图文图片';
    lsyImg.loading = 'lazy';
    lsyImg.decoding = 'async';

    lsyImg.addEventListener('error', function () {
      lsyImg.remove();
    });

    lsyImg.src = lsyItem.img_url || '';

    // 图片覆盖在占位色块之上，正常情况下展示图片
    lsyThumb.appendChild(lsyFallback);
    lsyThumb.appendChild(lsyImg);

    if (lsyItem.category) {
      var lsyTag = document.createElement('span');
      lsyTag.className = 'lsy_gallery_tag';
      lsyTag.textContent = lsyItem.category;
      lsyThumb.appendChild(lsyTag);
    }

    return lsyThumb;
  }

  function lsyCreateCard(lsyItem, lsyIndex) {
    var lsyCard = document.createElement('article');
    lsyCard.className = 'lsy_gallery_card';
    lsyCard.style.animationDelay = Math.min(lsyIndex * 0.05, 0.5) + 's';

    var lsyBody = document.createElement('div');
    lsyBody.className = 'lsy_gallery_body';

    var lsyTitle = document.createElement('h3');
    lsyTitle.className = 'lsy_gallery_title';
    lsyTitle.textContent = lsyItem.title || '无标题';

    var lsyDesc = document.createElement('p');
    lsyDesc.className = 'lsy_gallery_desc';
    lsyDesc.textContent = lsyItem.description || '暂无描述';

    lsyBody.appendChild(lsyTitle);
    lsyBody.appendChild(lsyDesc);

    lsyCard.appendChild(lsyCreateThumb(lsyItem, lsyIndex));
    lsyCard.appendChild(lsyBody);

    return lsyCard;
  }

  function lsyRenderList(lsyList) {
    lsyGrid.innerHTML = '';

    if (!lsyList.length) {
      lsyShowState('empty', '暂无图文数据，请先向 lsy_gallery 表插入数据');
      lsyCountNode.textContent = '共 0 张';
      return;
    }

    lsyStateNode.hidden = true;

    var lsyFragment = document.createDocumentFragment();

    for (var lsyI = 0; lsyI < lsyList.length; lsyI += 1) {
      lsyFragment.appendChild(lsyCreateCard(lsyList[lsyI], lsyI));
    }

    lsyGrid.appendChild(lsyFragment);
    lsyCountNode.textContent = '共 ' + lsyList.length + ' 张';
  }

  // 请求接口并渲染
  function lsyLoadGallery() {
    window.fetch('/api/gallery', { cache: 'no-store' })
      .then(function (lsyResponse) {
        return lsyResponse.json();
      })
      .then(function (lsyResult) {
        console.log('[lsy] /api/gallery 返回数据：', lsyResult);

        if (lsyResult.code !== 0) {
          console.error('[lsy] 获取图文列表失败：', lsyResult);
          lsyShowState('error', lsyResult.msg || '获取图文列表失败');
          lsyCountNode.textContent = '加载失败';
          return;
        }

        lsyRenderList((lsyResult.data && lsyResult.data.lsyList) || []);
      })
      .catch(function (lsyError) {
        console.error('[lsy] 请求 /api/gallery 失败：', lsyError);
        lsyShowState('error', '请求失败，请确认后端服务已启动（http://localhost:8422）');
        lsyCountNode.textContent = '加载失败';
      });
  }

  lsyLoadGallery();
})();
