/* ============================================================
 * lsy_retry.js — 资源失败自动重试（刘思媛 24002120422）
 * 监听 img / link / script 资源加载失败事件，自动重新请求，
 * 最多重试 3 次，间隔 1 秒，解决 GitHub Pages 网络抖动导致的 ERR_ABORTED
 * ============================================================ */
(function () {
  'use strict';

  var LSY_MAX_RETRY = 3;      // 每个资源最多重试次数
  var LSY_RETRY_DELAY = 1000; // 重试间隔（毫秒）

  // 给 DOM 元素打标记，记录已重试次数
  function lsy_getRetryCount(el) {
    return parseInt(el.getAttribute('lsy_retry_count') || '0', 10);
  }
  function lsy_incRetryCount(el) {
    el.setAttribute('lsy_retry_count', String(lsy_getRetryCount(el) + 1));
  }

  // 判断一个元素是否为需要重试的资源
  function lsy_isResource(el) {
    return el && (el.tagName === 'IMG' || el.tagName === 'LINK' || el.tagName === 'SCRIPT');
  }

  // 重新加载该资源
  function lsy_reload(el) {
    if (el.tagName === 'IMG') {
      // 图片：重新设置 src（加时间戳绕开缓存）
      var src = el.getAttribute('src');
      if (!src) return;
      el.src = src + (src.indexOf('?') > -1 ? '&' : '?') + 'lsy_retry=' + Date.now();
    } else if (el.tagName === 'LINK' && el.href) {
      // 样式：新建 link 替换旧 link
      var link = document.createElement('link');
      link.rel = el.rel || 'stylesheet';
      link.href = el.href.split('?')[0] + '?lsy_retry=' + Date.now();
      el.parentNode.replaceChild(link, el);
    } else if (el.tagName === 'SCRIPT' && el.src) {
      // 脚本：重新插入 script
      var s = document.createElement('script');
      s.src = el.src.split('?')[0] + '?lsy_retry=' + Date.now();
      el.parentNode.replaceChild(s, el);
    }
  }

  // error 事件回调：捕获资源加载失败
  function lsy_onError(e) {
    var el = e.target;
    if (!lsy_isResource(el)) return;
    var count = lsy_getRetryCount(el);
    if (count >= LSY_MAX_RETRY) return; // 超过次数不再重试
    lsy_incRetryCount(el);
    setTimeout(function () {
      lsy_reload(el);
    }, LSY_RETRY_DELAY * (count + 1)); // 间隔递增，避免瞬间并发
  }

  // 事件委托：在 capture 阶段捕获所有资源的 error 事件
  document.addEventListener('error', lsy_onError, true);
})();
