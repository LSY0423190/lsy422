// 姓名：刘思媛 | 学号：24002120422 | 时间：2026-11-20 | 大模型：DeepSeek-V4.1-Flash
// 说明：数据库连接页逻辑。默认使用服务端 .env 中的账号连接（密码不下发浏览器），
//       取消勾选后可手动输入用户名与密码。

(function () {
  'use strict';

  var lsyForm = document.getElementById('lsyDbForm');
  var lsyUseDefaultInput = document.getElementById('lsyDbUseDefault');
  var lsyUserInput = document.getElementById('lsyDbUser');
  var lsyPasswordInput = document.getElementById('lsyDbPassword');
  var lsySubmitButton = document.getElementById('lsyDbSubmit');
  var lsyResetButton = document.getElementById('lsyDbReset');
  var lsyStatusBox = document.getElementById('lsyDbStatus');
  var lsyResultBox = document.getElementById('lsyDbResult');

  var lsyValueNodes = {
    lsyHost: document.getElementById('lsyDbHostValue'),
    lsyPort: document.getElementById('lsyDbPortValue'),
    lsyUser: document.getElementById('lsyDbUserValue'),
    lsyVersion: document.getElementById('lsyDbVersionValue'),
    lsyCost: document.getElementById('lsyDbCostValue')
  };

  // 服务端 .env 中的默认用户名
  var lsyDefaultUser = '';
  var lsyHasDefaultPassword = false;

  if (!lsyForm) {
    return;
  }

  function lsySetStatus(lsyState, lsyMessage) {
    lsyStatusBox.dataset.state = lsyState;
    lsyStatusBox.textContent = lsyMessage;
  }

  function lsySetLoading(lsyLoading) {
    lsySubmitButton.disabled = lsyLoading;
    lsySubmitButton.textContent = lsyLoading ? '连接中…' : '连接数据库';
  }

  function lsyHideResult() {
    lsyResultBox.hidden = true;
  }

  function lsyShowResult(lsyData) {
    lsyValueNodes.lsyHost.textContent = lsyData.lsyHost || '-';
    lsyValueNodes.lsyPort.textContent = lsyData.lsyPort || '-';
    lsyValueNodes.lsyUser.textContent = lsyData.lsyUser || '-';
    lsyValueNodes.lsyVersion.textContent = lsyData.lsyVersion || '-';
    lsyValueNodes.lsyCost.textContent = (lsyData.lsyCost || 0) + ' ms';
    lsyResultBox.hidden = false;
  }

  // 根据“使用默认账号”开关切换输入框状态
  function lsyApplyDefaultMode() {
    var lsyUseDefault = lsyUseDefaultInput.checked;

    if (lsyUseDefault) {
      lsyUserInput.value = lsyDefaultUser;
      lsyPasswordInput.value = '';
      lsyUserInput.disabled = true;
      lsyPasswordInput.disabled = true;
      lsyPasswordInput.placeholder = '已使用服务端 .env 中的默认密码';
      return;
    }

    lsyUserInput.disabled = false;
    lsyPasswordInput.disabled = false;
    lsyPasswordInput.placeholder = '请输入 MySQL 密码';

    if (lsyUserInput.value === lsyDefaultUser) {
      lsyUserInput.value = '';
    }
    lsyUserInput.focus();
  }

  // 读取服务端默认用户名（不含密码）
  function lsyLoadDefaultConfig() {
    window.fetch('/api/lsy/database/config', { cache: 'no-store' })
      .then(function (lsyResponse) {
        return lsyResponse.json();
      })
      .then(function (lsyResult) {
        console.log('[lsy] 默认连接参数：', lsyResult);

        if (lsyResult.code !== 0 || !lsyResult.data) {
          lsySetStatus('error', lsyResult.msg || '获取默认连接参数失败');
          return;
        }

        lsyDefaultUser = lsyResult.data.lsyDbUser || '';
        lsyHasDefaultPassword = lsyResult.data.lsyHasDefaultPassword === true;

        if (!lsyHasDefaultPassword) {
          lsyUseDefaultInput.checked = false;
          lsySetStatus('error', '服务端未配置默认密码，请取消勾选后手动输入');
        }

        lsyApplyDefaultMode();
      })
      .catch(function (lsyError) {
        console.error('[lsy] 获取默认连接参数失败：', lsyError);
        lsySetStatus('error', '获取默认连接参数失败，请确认后端服务已启动');
      });
  }

  lsyUseDefaultInput.addEventListener('change', function () {
    lsyHideResult();
    lsyApplyDefaultMode();
    lsySetStatus('idle', '等待连接，点击“连接数据库”开始测试。');
  });

  // 提交：勾选默认账号时只传 lsyUseDefault，由服务端读取 .env 连接
  lsyForm.addEventListener('submit', function (lsyEvent) {
    lsyEvent.preventDefault();

    var lsyUseDefault = lsyUseDefaultInput.checked;
    var lsyDbUser = lsyUserInput.value.trim();
    var lsyDbPassword = lsyPasswordInput.value;

    lsyHideResult();

    if (!lsyUseDefault) {
      if (!lsyDbUser) {
        lsySetStatus('error', '请输入数据库用户名');
        lsyUserInput.focus();
        return;
      }

      if (!lsyDbPassword) {
        lsySetStatus('error', '请输入数据库密码');
        lsyPasswordInput.focus();
        return;
      }
    }

    lsySetLoading(true);
    lsySetStatus('loading', '正在连接数据库，请稍候…');

    window.fetch('/api/lsy/database/connect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(
        lsyUseDefault
          ? { lsyUseDefault: true }
          : { lsyUseDefault: false, lsyDbUser: lsyDbUser, lsyDbPassword: lsyDbPassword }
      )
    })
      .then(function (lsyResponse) {
        return lsyResponse.json();
      })
      .then(function (lsyResult) {
        console.log('[lsy] 数据库连接结果：', lsyResult);

        if (lsyResult.code === 0) {
          lsySetStatus('success', lsyResult.msg);
          lsyShowResult(lsyResult.data || {});
        } else {
          lsySetStatus('error', lsyResult.msg || '数据库连接失败');
          console.error('[lsy] 数据库连接失败：', lsyResult);
        }
      })
      .catch(function (lsyError) {
        console.error('[lsy] 请求数据库连接接口失败：', lsyError);
        lsySetStatus('error', '请求失败，请确认后端服务已启动（http://localhost:8422）');
      })
      .then(function () {
        lsySetLoading(false);
      });
  });

  // 重置：恢复为默认账号模式
  lsyResetButton.addEventListener('click', function () {
    lsyUseDefaultInput.checked = true;
    lsyApplyDefaultMode();
    lsyHideResult();
    lsySetStatus('idle', '已恢复默认账号，点击“连接数据库”开始测试。');
  });

  lsyLoadDefaultConfig();
})();
