/*
 * 姓名：【刘思媛】 | 学号：【24002120422】 | 时间：2026-12-09 | 大模型：Claude
 * 作用：AI 客服接口控制器——后端转发到大模型（OpenAI 兼容协议）
 * 说明：密钥只存在后端 .env，前端永远拿不到，符合课程作业"密钥不暴露"要求
 */

/**
 * POST /api/ai/chat
 * body: { message: "用户提问", history?: [{role, content}] }
 * 返回统一格式：{ code: 0, msg: "ok", data: { reply: "大模型回答" } }
 */
exports.lsy_chat = async (req, res) => {
  const { message, history } = req.body || {};

  if (!message || !message.trim()) {
    return res.json({ code: 1001, msg: "提问内容不能为空", data: null });
  }

  // 未配置 key 时返回友好提示（指导书允许"只做界面设计"）
  if (!process.env.LLM_API_KEY) {
    return res.json({
      code: 0,
      msg: "ok",
      data: {
        reply:
          "你好，我是豆小（AI 客服助手）。当前后端还未配置大模型 API Key，我先做个占位回答：「" +
          message.trim() +
          "」——请在 backend/.env 里填入 LLM_API_KEY 后即可获得真实智能回复。"
      }
    });
  }

  try {
    // 组装 messages：系统人设 + 历史 + 当前提问
    const lsy_messages = [
      { role: "system", content: "你是豆瓣书影音 App 的智能客服「豆小」，回答简洁、友好，不超过 200 字。" }
    ];
    if (Array.isArray(history)) lsy_messages.push(...history.slice(-6));
    lsy_messages.push({ role: "user", content: message.trim() });

    const lsy_resp = await fetch(`${process.env.LLM_BASE_URL}/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.LLM_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.LLM_MODEL || "deepseek-chat",
        messages: lsy_messages,
        temperature: 0.7,
        max_tokens: 400
      })
    });

    const lsy_json = await lsy_resp.json();
    console.log("[lsy] 大模型原始返回：", JSON.stringify(lsy_json).slice(0, 200));

    if (!lsy_resp.ok) {
      return res.json({
        code: 2001,
        msg: "大模型调用失败：" + (lsy_json.error?.message || lsy_resp.statusText),
        data: null
      });
    }

    const lsy_reply = lsy_json.choices?.[0]?.message?.content || "（无返回内容）";
    res.json({ code: 0, msg: "ok", data: { reply: lsy_reply } });
  } catch (lsy_err) {
    console.error("[lsy] AI 客服异常：", lsy_err);
    res.json({ code: 2002, msg: "后端请求大模型出错：" + lsy_err.message, data: null });
  }
};
