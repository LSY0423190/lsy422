// 姓名：刘思媛 | 学号：24002120422 | 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：首页 Canvas 背景动画（粒子星网 + 鼠标连线）

(function () {
  'use strict';

  var lsyCanvas = document.getElementById('lsyBgCanvas');
  if (!lsyCanvas || !lsyCanvas.getContext) {
    return;
  }

  var lsyCtx = lsyCanvas.getContext('2d');
  var lsyWidth = 0;
  var lsyHeight = 0;
  var lsyDpr = 1;
  var lsyParticles = [];
  var lsyFrameId = null;

  var lsyMouse = { x: -9999, y: -9999 };
  var lsyReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 参数配置：密度、速度、连线距离
  var lsyConfig = {
    density: 16000,
    maxCount: 110,
    minRadius: 0.9,
    maxRadius: 2.2,
    speed: 0.22,
    linkDistance: 132,
    mouseDistance: 168
  };

  // 按画布尺寸计算粒子数量并初始化
  function lsyCreateParticles() {
    var lsyTarget = Math.min(lsyConfig.maxCount, Math.floor((lsyWidth * lsyHeight) / lsyConfig.density));
    lsyParticles = [];

    for (var lsyI = 0; lsyI < lsyTarget; lsyI += 1) {
      var lsyAngle = Math.random() * Math.PI * 2;
      var lsySpeed = lsyConfig.speed * (0.4 + Math.random() * 0.9);

      lsyParticles.push({
        x: Math.random() * lsyWidth,
        y: Math.random() * lsyHeight,
        vx: Math.cos(lsyAngle) * lsySpeed,
        vy: Math.sin(lsyAngle) * lsySpeed,
        r: lsyConfig.minRadius + Math.random() * (lsyConfig.maxRadius - lsyConfig.minRadius),
        hue: Math.random() > 0.5 ? 194 : 258
      });
    }
  }

  // 适配设备像素比，避免高分屏模糊
  function lsyResize() {
    lsyDpr = Math.min(window.devicePixelRatio || 1, 2);
    lsyWidth = window.innerWidth;
    lsyHeight = window.innerHeight;

    lsyCanvas.width = Math.floor(lsyWidth * lsyDpr);
    lsyCanvas.height = Math.floor(lsyHeight * lsyDpr);
    lsyCtx.setTransform(lsyDpr, 0, 0, lsyDpr, 0, 0);

    lsyCreateParticles();

    if (lsyReduceMotion) {
      lsyDraw();
    }
  }

  // 绘制一帧
  function lsyDraw() {
    lsyCtx.clearRect(0, 0, lsyWidth, lsyHeight);

    var lsyI;
    var lsyJ;
    var lsyP;
    var lsyQ;
    var lsyDx;
    var lsyDy;
    var lsyDistance;

    // 粒子间连线
    for (lsyI = 0; lsyI < lsyParticles.length; lsyI += 1) {
      lsyP = lsyParticles[lsyI];

      for (lsyJ = lsyI + 1; lsyJ < lsyParticles.length; lsyJ += 1) {
        lsyQ = lsyParticles[lsyJ];
        lsyDx = lsyP.x - lsyQ.x;
        lsyDy = lsyP.y - lsyQ.y;
        lsyDistance = Math.sqrt(lsyDx * lsyDx + lsyDy * lsyDy);

        if (lsyDistance < lsyConfig.linkDistance) {
          lsyCtx.beginPath();
          lsyCtx.strokeStyle = 'rgba(120, 180, 255, ' + (0.16 * (1 - lsyDistance / lsyConfig.linkDistance)).toFixed(3) + ')';
          lsyCtx.lineWidth = 1;
          lsyCtx.moveTo(lsyP.x, lsyP.y);
          lsyCtx.lineTo(lsyQ.x, lsyQ.y);
          lsyCtx.stroke();
        }
      }
    }

    // 粒子与鼠标连线
    for (lsyI = 0; lsyI < lsyParticles.length; lsyI += 1) {
      lsyP = lsyParticles[lsyI];
      lsyDx = lsyP.x - lsyMouse.x;
      lsyDy = lsyP.y - lsyMouse.y;
      lsyDistance = Math.sqrt(lsyDx * lsyDx + lsyDy * lsyDy);

      if (lsyDistance < lsyConfig.mouseDistance) {
        lsyCtx.beginPath();
        lsyCtx.strokeStyle = 'rgba(167, 139, 250, ' + (0.3 * (1 - lsyDistance / lsyConfig.mouseDistance)).toFixed(3) + ')';
        lsyCtx.lineWidth = 1;
        lsyCtx.moveTo(lsyP.x, lsyP.y);
        lsyCtx.lineTo(lsyMouse.x, lsyMouse.y);
        lsyCtx.stroke();
      }
    }

    // 粒子本身
    for (lsyI = 0; lsyI < lsyParticles.length; lsyI += 1) {
      lsyP = lsyParticles[lsyI];

      lsyCtx.beginPath();
      lsyCtx.fillStyle = 'hsla(' + lsyP.hue + ', 92%, 72%, 0.85)';
      lsyCtx.shadowColor = 'hsla(' + lsyP.hue + ', 92%, 66%, 0.9)';
      lsyCtx.shadowBlur = 8;
      lsyCtx.arc(lsyP.x, lsyP.y, lsyP.r, 0, Math.PI * 2);
      lsyCtx.fill();
      lsyCtx.shadowBlur = 0;
    }
  }

  // 更新粒子位置
  function lsyUpdate() {
    for (var lsyI = 0; lsyI < lsyParticles.length; lsyI += 1) {
      var lsyP = lsyParticles[lsyI];

      lsyP.x += lsyP.vx;
      lsyP.y += lsyP.vy;

      // 边界回弹
      if (lsyP.x < -20 || lsyP.x > lsyWidth + 20) {
        lsyP.vx = -lsyP.vx;
      }
      if (lsyP.y < -20 || lsyP.y > lsyHeight + 20) {
        lsyP.vy = -lsyP.vy;
      }
    }
  }

  // 主循环
  function lsyLoop() {
    lsyUpdate();
    lsyDraw();
    lsyFrameId = window.requestAnimationFrame(lsyLoop);
  }

  function lsyStart() {
    if (lsyReduceMotion) {
      return;
    }
    if (lsyFrameId === null) {
      lsyLoop();
    }
  }

  function lsyStop() {
    if (lsyFrameId !== null) {
      window.cancelAnimationFrame(lsyFrameId);
      lsyFrameId = null;
    }
  }

  window.addEventListener('resize', lsyResize);

  window.addEventListener('pointermove', function (lsyEvent) {
    lsyMouse.x = lsyEvent.clientX;
    lsyMouse.y = lsyEvent.clientY;
  });

  window.addEventListener('pointerleave', function () {
    lsyMouse.x = -9999;
    lsyMouse.y = -9999;
  });

  // 页面切到后台时暂停动画，节省性能
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      lsyStop();
    } else {
      lsyStart();
    }
  });

  lsyResize();
  lsyStart();

  // 调用后端健康检查接口，把服务端返回输出到控制台
  window.fetch('/api/lsy/health')
    .then(function (lsyResponse) {
      return lsyResponse.json();
    })
    .then(function (lsyData) {
      console.log('[lsy] 后端健康检查：', lsyData);
    })
    .catch(function (lsyError) {
      console.error('[lsy] 后端健康检查失败：', lsyError);
    });
})();
