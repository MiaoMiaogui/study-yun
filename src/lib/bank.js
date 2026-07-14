// 题库服务：运行时内存题库，支持 CRUD + 持久化到 questions.json + 从文件热重载。
// 这是「实时更新题库」的核心：服务端为唯一数据源，新增/修改题目后下一次组卷立即生效，无需重打包 App。
const fs = require('fs');
const path = require('path');
const { kpMap } = require('../data/content');

const FILE = path.join(__dirname, '..', 'data', 'questions.json');

let questions = [];
let qMap = {};

function seedFromContent() {
  // 首次运行：以 content.js 内置题库为种子，写入 questions.json
  const seed = require('../data/content').questions.map((q) => ({ ...q }));
  return seed;
}

function load() {
  try {
    const raw = fs.readFileSync(FILE, 'utf8');
    questions = JSON.parse(raw);
  } catch (e) {
    questions = seedFromContent();
    persist(); // 落盘，后续以文件为准
  }
  qMap = {};
  for (const q of questions) qMap[q.id] = q;
}

function persist() {
  fs.writeFileSync(FILE, JSON.stringify(questions, null, 2), 'utf8');
}

function getAll() {
  return questions;
}
function getById(id) {
  return qMap[id];
}
function getByIds(ids) {
  return (ids || []).map((id) => qMap[id]).filter(Boolean);
}

function getQuestions(opts = {}) {
  return questions.filter((q) => {
    if (opts.subjectId && q.subjectId !== opts.subjectId) return false;
    if (opts.kpIds && opts.kpIds.length && !q.kpIds.some((k) => opts.kpIds.includes(k))) return false;
    if (opts.type && q.type !== opts.type) return false;
    if (opts.difficulty && q.difficulty !== opts.difficulty) return false;
    return true;
  });
}

function nextId(subjectId) {
  const prefix = (subjectId || 'q') + '_';
  const nums = questions
    .filter((q) => q.id.startsWith(prefix))
    .map((q) => parseInt(String(q.id).slice(prefix.length), 10))
    .filter((n) => !isNaN(n));
  const max = nums.length ? Math.max(...nums) : 0;
  return prefix + (max + 1);
}

function validate(q) {
  const errs = [];
  if (!q.subjectId) errs.push('subjectId 必填');
  if (!['choice', 'fill', 'short'].includes(q.type)) errs.push('type 非法（应为 choice/fill/short）');
  if (!q.stem || !String(q.stem).trim()) errs.push('题干 stem 必填');
  if (q.type === 'choice') {
    if (!Array.isArray(q.options) || q.options.length < 2) errs.push('选择题至少需要 2 个选项');
    const keys = (q.options || []).map((o) => o.key);
    if (!q.answer || !keys.includes(q.answer)) errs.push('选择题答案必须是选项之一（A/B/C/D…）');
  }
  if (q.type !== 'choice' && (!q.answer || !String(q.answer).trim())) errs.push('非选择题必须填写答案');
  if (!Array.isArray(q.kpIds) || !q.kpIds.length) errs.push('kpIds（关联知识点）必填');
  for (const k of q.kpIds || []) if (!kpMap[k]) errs.push('未知知识点 id：' + k);
  return errs;
}

function addQuestion(q) {
  const errs = validate(q);
  if (errs.length) return { error: errs.join('；') };
  const id = q.id || nextId(q.subjectId);
  if (qMap[id]) return { error: 'id 已存在：' + id };
  const full = {
    id,
    subjectId: q.subjectId,
    type: q.type,
    difficulty: q.difficulty || 3,
    stem: q.stem,
    options: q.options || undefined,
    answer: q.answer,
    analysis: q.analysis || '',
    errorProne: q.errorProne || '',
    kpIds: q.kpIds || [],
  };
  questions.push(full);
  qMap[id] = full;
  persist();
  return { question: full };
}

function updateQuestion(id, patch) {
  const q = qMap[id];
  if (!q) return { error: '题目不存在：' + id };
  const merged = { ...q, ...patch, id }; // id 不可变
  const errs = validate(merged);
  if (errs.length) return { error: errs.join('；') };
  Object.assign(q, merged);
  persist();
  return { question: q };
}

function deleteQuestion(id) {
  if (!qMap[id]) return { error: '题目不存在：' + id };
  questions = questions.filter((x) => x.id !== id);
  delete qMap[id];
  persist();
  return { ok: true };
}

function reloadFromFile() {
  load();
  return { count: questions.length };
}

load();

// —— 文件监听：questions.json 变动后自动热重载（实现「自动更新题库」）——
// 防抖 300ms，避免编辑器多次写入触发重载风暴；自身 persist() 写入也会触发，
// 但 reload 与落盘内容一致，幂等无副作用。
let watchTimer = null;
let watching = false;
function onFileChange() {
  if (watchTimer) clearTimeout(watchTimer);
  watchTimer = setTimeout(() => {
    try {
      load();
      console.log(`🔄 题库文件已变动，自动重载完成（当前 ${questions.length} 题）`);
    } catch (e) {
      console.error('题库自动重载失败:', e.message);
    }
  }, 300);
}
function startWatcher() {
  if (watching) return;
  try {
    fs.watch(FILE, { persistent: false }, onFileChange);
    watching = true;
    console.log('👀 已开启题库文件监听（questions.json 改动将自动生效，无需调用 reload）');
  } catch (e) {
    console.warn('⚠️ 题库文件监听不可用，将仅依赖接口 reload:', e.message);
  }
}
startWatcher();

module.exports = {
  getAll,
  getById,
  getByIds,
  getQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion,
  reloadFromFile,
  persist,
  nextId,
};
