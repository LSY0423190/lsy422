# 接口清单（lsy_interface.md）
# 姓名：刘思媛 | 学号：24002120422 | 2026-12-08 | Kimi-K3
# 统一响应格式：{ "code": 0, "msg": "提示信息", "data": {...} }，code=0 成功，非 0 失败

---
## 接口 1：AI 客服对话
- 接口路径：`/api/ai/chat`
- HTTP 方法：POST
- 请求参数（JSON Body）：
  | 字段 | 类型 | 必填 | 示例 | 说明 |
  |---|---|---|---|---|
  | sessionId | string | 是 | `lsy_1733670000000` | 会话标识，后端据此维护多轮上下文 |
  | message | string | 是 | `怎么注册账号？` | 用户问题，≤500 字 |
- 请求示例：
```json
{ "sessionId": "lsy_1733670000000", "message": "怎么注册账号？" }
```
- 响应格式（成功）：
```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "reply": "注册很简单～用手机号接收验证码即可完成注册，一个手机号只能绑定一个账号…",
    "sources": ["账号"]
  }
}
```
- 响应格式（失败）：
```json
{ "code": 4001, "msg": "参数错误：需要 sessionId 与非空 message", "data": null }
```
- 错误码约定：4001 参数错误 / 4002 输入超长 / 4040 接口不存在 / 5001 大模型调用失败

---
## 接口 2：服务健康检查
- 接口路径：`/api/ai/health`
- HTTP 方法：GET
- 请求参数：无
- 响应示例：
```json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "model": "deepseek-ai/DeepSeek-V3",
    "baseUrl": "https://api.siliconflow.cn/v1",
    "keyConfigured": true,
    "sessions": 2
  }
}
```

---
修改时间：2026-12-08（首次创建）
