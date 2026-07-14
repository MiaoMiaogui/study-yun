// ai-service 统一出口：OCR 识别 + LLM 辅导（均带 mock 回退）
const { complete } = require('./llm');
const { recognize } = require('./ocr');
const { TUTOR_SYSTEM, buildTutorPrompt } = require('./prompts');

/**
 * AI 辅导：给思路不给答案。
 * @param {string} text 学生输入（题目/疑问）
 * @returns {Promise<{idea:string, steps:string[], warn:string, source:string}>}
 */
async function tutor(text) {
  const raw = await complete(buildTutorPrompt(text || ''), TUTOR_SYSTEM);
  let parsed;
  try { parsed = JSON.parse(raw); }
  catch { parsed = { idea: String(raw).slice(0, 200), steps: [], warn: '' }; }
  return {
    idea: parsed.idea || '',
    steps: Array.isArray(parsed.steps) ? parsed.steps : [],
    warn: parsed.warn || '',
    source: process.env.OPENAI_API_KEY ? 'llm' : 'mock',
  };
}

/**
 * 题目 OCR。
 * @param {string} imageBase64
 */
async function ocr(imageBase64) {
  return recognize(imageBase64);
}

module.exports = { tutor, ocr };
