/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：注册/登录页交互：协议勾选、微信登录、账号密码登录弹层、表单校验
 */

const lsy_apiBase = 'http://127.0.0.1:8422/api';

const lsyAgreeCheck = document.getElementById('lsy-agreeCheck');
const lsyMask = document.getElementById('lsy-mask');
const lsyPanelTitle = document.getElementById('lsy-panelTitle');
const lsyUsername = document.getElementById('lsy-username');
const lsyPassword = document.getElementById('lsy-password');
const lsyErrorText = document.getElementById('lsy-errorText');
const lsySubmitBtn = document.getElementById('lsy-submitBtn');

let lsyAgreed = true; // 截图默认勾选
let lsyPanelMode = 'login'; // login | phone

// 协议勾选切换
lsyAgreeCheck.addEventListener('click', () => {
  lsyAgreed = !lsyAgreed;
  lsyAgreeCheck.classList.toggle('lsy-checkboxOn', lsyAgreed);
  console.log('协议勾选状态：', lsyAgreed);
});

// 打开弹层
function lsyOpenPanel(mode, title) {
  lsyPanelMode = mode;
  lsyPanelTitle.textContent = title;
  lsyErrorText.textContent = '';
  lsyMask.classList.add('lsy-maskOn');
  lsyUsername.value = '';
  lsyPassword.value = '';
}
document.getElementById('lsy-panelClose').addEventListener('click', () => {
  lsyMask.classList.remove('lsy-maskOn');
});

// 账号密码登录
document.getElementById('lsy-accountBtn').addEventListener('click', () => {
  lsyOpenPanel('login', '账号密码登录');
});

// 手机号登录（对应"新手机号自动注册"）
document.getElementById('lsy-phoneLink').addEventListener('click', () => {
  lsyOpenPanel('phone', '手机号登录 / 自动注册');
});

// 关闭按钮
document.getElementById('lsy-close').addEventListener('click', () => {
  console.log('关闭注册页，返回上一页');
  if (history.length > 1) history.back();
});

// 微信登录（模拟 code 换取 openid；未提供手机号时提示需授权手机号）
document.getElementById('lsy-wechatBtn').addEventListener('click', async () => {
  if (!lsyAgreed) { lsyErrorText.textContent = ''; alert('请先勾选同意豆瓣使用协议'); return; }
  // 课程作业模拟 openid（真实环境由微信 OAuth 回调提供）
  const lsy_fakeOpenid = 'wx_mock_' + Date.now();
  const lsy_phone = prompt('微信登录：请输入手机号（新手机号将自动注册）', '13800000099');
  if (!lsy_phone) return;

  try {
    const lsy_resp = await fetch(`${lsy_apiBase}/user/wechatLogin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ openid: lsy_fakeOpenid, phone: lsy_phone })
    });
    const lsy_json = await lsy_resp.json();
    console.log('微信登录响应：', lsy_json);
    if (lsy_json.code === 0) {
      localStorage.setItem('lsy_token', lsy_json.data.token);
      localStorage.setItem('lsy_user', JSON.stringify(lsy_json.data));
      alert(lsy_json.msg);
    } else {
      alert(lsy_json.msg);
    }
  } catch (lsy_err) {
    console.error('微信登录失败：', lsy_err);
    alert('后端服务未启动');
  }
});

// 微博登录占位
document.getElementById('lsy-weiboBtn').addEventListener('click', () => {
  alert('微博登录（占位，课程作业暂未接入）');
});

// 弹层提交
lsySubmitBtn.addEventListener('click', async () => {
  const lsy_u = lsyUsername.value.trim();
  const lsy_p = lsyPassword.value.trim();
  lsyErrorText.textContent = '';

  if (!lsy_u || !lsy_p) { lsyErrorText.textContent = '请输入用户名和密码'; return; }
  if (lsy_p.length < 6) { lsyErrorText.textContent = '密码至少 6 位'; return; }

  try {
    const lsy_url = lsyPanelMode === 'phone'
      ? `${lsy_apiBase}/user/register`
      : `${lsy_apiBase}/user/login`;
    const lsy_resp = await fetch(lsy_url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: lsy_u, password: lsy_p, phone: lsyPanelMode === 'phone' ? lsy_u : undefined, nickname: lsyPanelMode === 'phone' ? '豆瓣用户' + lsy_u.slice(-4) : undefined })
    });
    const lsy_json = await lsy_resp.json();
    console.log(lsyPanelMode === 'phone' ? '注册响应：' : '登录响应：', lsy_json);

    if (lsy_json.code === 0) {
      localStorage.setItem('lsy_token', lsy_json.data.token);
      localStorage.setItem('lsy_user', JSON.stringify(lsy_json.data));
      alert(lsy_json.msg);
      lsyMask.classList.remove('lsy-maskOn');
    } else {
      lsyErrorText.textContent = lsy_json.msg;
    }
  } catch (lsy_err) {
    console.error('提交失败：', lsy_err);
    lsyErrorText.textContent = '后端服务未启动';
  }
});
