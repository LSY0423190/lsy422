/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：调用后端 /api/health 检测服务状态并渲染到页面
 */

const lsy_healthEl = document.getElementById('lsy-health-text');

async function lsy_checkHealth() {
  try {
    const lsy_resp = await fetch('http://127.0.0.1:8422/api/health');
    const lsy_json = await lsy_resp.json();
    console.log('健康检查响应：', lsy_json);

    if (lsy_json.code === 0) {
      lsy_healthEl.textContent = `服务正常（数据库连接：${lsy_json.data.dbConnected ? '已连通' : '未连通'}）`;
    } else {
      lsy_healthEl.textContent = `服务异常：${lsy_json.msg}`;
    }
  } catch (lsy_err) {
    console.error('健康检查失败：', lsy_err);
    lsy_healthEl.textContent = '后端服务未启动或无法连接';
  }
}

lsy_checkHealth();
