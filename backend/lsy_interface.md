# 接口文档（追加写入，禁止覆盖）

> 每次创建或修改接口后，按格式追加：接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间

---

## GET /api/health

- **接口路径**：`/api/health`
- **HTTP 方法**：`GET`
- **请求参数**：无
- **响应格式**：统一 JSON `{ code, msg, data }`

```json
{
  "code": 0,
  "msg": "服务正常",
  "data": {
    "service": "lsy-sanji-backend",
    "port": 8422,
    "dbConnected": true
  }
}
```

- **修改时间**：2026-12-09

---

## POST /api/user/register

- **接口路径**：`/api/user/register`
- **HTTP 方法**：`POST`
- **请求参数**（JSON body）：

```json
{ "username": "lsy_liuyang2", "password": "123456", "phone": "13800000009", "nickname": "小阳" }
```

- **响应格式**：

```json
{
  "code": 0,
  "msg": "注册成功",
  "data": { "id": 9, "username": "lsy_liuyang2", "nickname": "小阳", "token": "a1b2c3..." }
}
```

- **修改时间**：2026-12-09

---

## POST /api/user/login

- **接口路径**：`/api/user/login`
- **HTTP 方法**：`POST`
- **请求参数**（JSON body）：

```json
{ "username": "lsy_zhangwei", "password": "123456" }
```

- **响应格式**：

```json
{
  "code": 0,
  "msg": "登录成功",
  "data": { "id": 2, "username": "lsy_zhangwei", "nickname": "张伟", "phone": "13800000002", "token": "a1b2c3..." }
}
```

- **修改时间**：2026-12-09

---

## POST /api/user/wechatLogin

- **接口路径**：`/api/user/wechatLogin`
- **HTTP 方法**：`POST`
- **请求参数**（JSON body）：

```json
{ "openid": "wx_mock_1733720000000", "phone": "13800000099" }
```

- **响应格式**（新手机号自动注册）：

```json
{
  "code": 0,
  "msg": "新手机号自动注册成功",
  "data": { "id": 10, "username": "wx_13800000099", "nickname": "豆瓣用户0099", "phone": "13800000099", "token": "a1b2c3...", "autoRegistered": true }
}
```

- **修改时间**：2026-12-09

---

## POST /api/ai/chat

- **接口路径**：`/api/ai/chat`
- **HTTP 方法**：`POST`
- **请求参数**（JSON body）：

```json
{ "message": "怎么改昵称？", "history": [{ "role": "user", "content": "..." }] }
```

- **响应格式**（统一 JSON `{ code, msg, data }`，data.reply 为大模型回答）：

```json
{
  "code": 0,
  "msg": "ok",
  "data": { "reply": "你可以在「我的-设置」里修改昵称……" }
}
```

- **说明**：后端用 Node 原生 fetch 调用 OpenAI 兼容接口（默认 DeepSeek `https://api.deepseek.com/v1/chat/completions`），密钥从 `backend/.env` 的 `LLM_API_KEY` 读取，前端不可见；未配置 key 时返回占位友好回答，不报错。
- **修改时间**：2026-12-09

---

## 2026-12-16 新增书影音内容接口

| 接口路径 | 方法 | 请求参数 | 响应格式示例 | 修改时间 |
|---------|------|---------|-------------|---------|
| /api/movies | GET | 无 | {"code":0,"msg":"成功","data":[{"lsy_title":"肖申克的救赎","lsy_rating":9.7,...}]} | 2026-12-16 |
| /api/books | GET | 无 | {"code":0,"msg":"成功","data":[{"lsy_title":"红楼梦","lsy_rating":9.6,...}]} | 2026-12-16 |
| /api/musics | GET | 无 | {"code":0,"msg":"成功","data":[{"lsy_album":"德彪西：月光","lsy_rating":9.4,...}]} | 2026-12-16 |

| /api/search | GET | ?keyword=肖申克 | {"code":0,"msg":"成功","data":{"movies":[...],"books":[...],"musics":[...]}} | 2026-12-16 |
