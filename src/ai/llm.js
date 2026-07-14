// LLM 接入骨架（OpenAI 兼容接口）
// 配置：OPENAI_API_KEY + OPENAI_BASE_URL（不配置时走本地规则 mock）
const { TUTOR_SYSTEM, buildTutorPrompt } = require('./prompts');

let axios;
try { axios = require('axios'); } catch { axios = null; }

/**
 * 调用 LLM 完成对话（JSON 模式）。
 * @param {string} userPrompt
 * @param {string} system
 * @returns {Promise<string>} 模型原文
 */
async function complete(userPrompt, system = TUTOR_SYSTEM) {
  const apiKey = process.env.OPENAI_API_KEY;
  const baseURL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
  if (!apiKey || !axios) {
    // —— mock 回退：本地规则引擎 ——
    return mockJson(userPrompt);
  }
  const resp = await axios.post(
    `${baseURL}/chat/completions`,
    {
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: userPrompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.4,
    },
    { headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, timeout: 20000 }
  );
  return resp.data.choices[0].message.content;
}

// 本地规则 mock：与 RN 端 engine.aiTutor 同策略，保证无密钥也能演示
function mockJson(text) {
  const hasMath = /[0-9+\-×÷=()√]/.test(text) || /方程|函数|计算|速度|比例/.test(text);
  const hasEng = /[a-zA-Z]{3,}/.test(text) || /时态|动词|句型|单词/.test(text);
  let idea, steps, warn;
  if (hasMath) {
    idea = '这是一道偏计算的题，建议先明确“已知量”和“要求的量”，再选公式。';
    steps = ['① 圈出已知数据与单位，统一单位；', '② 判断考查知识点（公式/等量关系）；', '③ 列关系式或方程逐步代入；', '④ 算完后代回检验。'];
    warn = '易错点：单位未统一、符号写错、只求一步就停。';
  } else if (hasEng) {
    idea = '英语题先看“时态/句型标志词”，再决定词形变化。';
    steps = ['① 找时间状语或语境标志；', '② 确定时态/句型；', '③ 检查主谓一致与词形；', '④ 通读确认通顺。'];
    warn = '易错点：规则/不规则变化混淆、介词后接动名词。';
  } else {
    idea = '文科类题目关键是“审题—定位知识点—组织要点”。';
    steps = ['① 划出题干关键词；', '② 回忆核心概念与答题模板；', '③ 分点作答“观点+材料”；', '④ 检查情感/主旨层面。'];
    warn = '易错点：只写手法不答情感、要点不全。';
  }
  if (!text || !text.trim()) {
    idea = '把题目发给我（文字输入即可），我会先给你思路和步骤，不直接给答案哦～';
    steps = ['① 粘贴或输入题目；', '② 我来拆解知识点与解题路径；', '③ 你先尝试作答，再让我帮你批改。'];
    warn = '提示：描述越具体，引导越精准。';
  }
  return JSON.stringify({ idea, steps, warn });
}

module.exports = { complete };
