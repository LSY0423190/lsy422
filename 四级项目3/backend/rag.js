// ============================================================
// RAG 知识库检索模块（三层优化：停用词过滤 → 同义映射 → 命中率打分）
// 姓名：刘思媛 | 学号：24002120422 | 2026-12-08 | Kimi-K3
// ============================================================
const LSY_KB = require('./knowledge');

// 中文停用词：无检索价值的虚词/礼貌语
const LSY_STOPWORDS = ['我', '你', '他', '她', '它', '的', '了', '吗', '呢', '啊', '吧', '是', '在', '有', '和', '怎么', '怎样', '如何', '什么', '为啥', '为什么', '请问', '一下', '麻烦', '想', '要', '可以', '能不能', '不', '都', '也', '还', '就', '这', '那', '这个', '那个', '知道', '告诉'];

// 口语 → 标准词同义映射（如「打分」=「评分」）
const LSY_SYNONYMS = {
  '打分': '评分', '星': '评分', '星级': '评分', '五星': '评分',
  '注销': '注销', '封号': '封禁', '解封': '封禁', '申诉': '封禁',
  '买票': '购票', '买票': '购票', '门票': '购票', '演唱会': '演出', '演出': '演出', '展览': '演出',
  '登记': '记录', '标记': '记录', '收藏': '记录',
  '排行榜': '榜单', 'top': '榜单', '热门榜': '榜单',
  '侵权': '投诉', '盗版': '版权',
  '充值': '会员', '开通会员': '会员', '退订': '会员', '取消订阅': '会员',
  '注册': '注册', '登陆': '登录', '登入': '登录', '密码': '密码'
};

// 把用户问句切成带权候选词：先去停用词，再做同义扩展
function lsy_buildTokens(question) {
  const lowered = question.toLowerCase();
  const tokens = [];
  // 1) 先匹配多字词（2字及以上短语），避免被单字切碎
  LSY_KB.forEach(chunk => {
    chunk.keywords.forEach(kw => {
      if (lowered.indexOf(kw.toLowerCase()) !== -1) tokens.push(kw);
    });
  });
  // 2) 单字粗切（2 字符滑窗），过滤停用词后作为补充
  for (let i = 0; i < question.length - 1; i++) {
    const bigram = question.slice(i, i + 2);
    if (!LSY_STOPWORDS.some(sw => bigram.indexOf(sw) !== -1)) tokens.push(bigram);
  }
  // 3) 同义映射归一化
  return tokens.map(t => LSY_SYNONYMS[t] || t);
}

// 对每个知识库 chunk 打分：命中 keyword 权重高，正文 bigram 命中权重低
function lsy_scoreChunk(chunk, tokens) {
  let score = 0;
  tokens.forEach(t => {
    const kwHit = chunk.keywords.some(k => k === t);
    if (kwHit) score += 3;
    if (chunk.text.indexOf(t) !== -1) score += 1;
  });
  return score;
}

// 对外主入口：返回 Top-K 片段（默认 3 条）
function lsy_retrieve(question, topK) {
  const k = topK || 3;
  const tokens = lsy_buildTokens(question);
  const scored = LSY_KB
    .map(chunk => ({ chunk, score: lsy_scoreChunk(chunk, tokens) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
  console.log('[RAG] 问句：', question, '｜命中片段：', scored.map(s => s.chunk.id + '(分' + s.score + ')').join(', ') || '无');
  return scored.map(s => s.chunk);
}

module.exports = { lsy_retrieve };
