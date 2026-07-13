// 题库管理 API（需 ADMIN_TOKEN，默认 zhixue-admin-dev，生产请设环境变量）
// 挂载于 /api，完整路径如 /api/admin/questions
const express = require('express');
const router = express.Router();
const bank = require('../lib/bank');
const { subjects, knowledgePoints } = require('../data/content');

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'zhixue-admin-dev';

function requireToken(req, res, next) {
  const t = req.query.token || req.headers['x-admin-token'] || (req.body && req.body.token);
  if (t !== ADMIN_TOKEN) return res.status(401).json({ code: 401, message: '未授权：token 错误' });
  next();
}
router.use(requireToken);

function toForm(q) {
  return {
    id: q.id,
    subjectId: q.subjectId,
    type: q.type,
    difficulty: q.difficulty,
    stem: q.stem,
    options: q.options || [],
    answer: q.answer,
    analysis: q.analysis || '',
    errorProne: q.errorProne || '',
    kpIds: q.kpIds || [],
  };
}

// 元数据：科目 + 知识点，供管理页下拉
router.get('/admin/meta', (req, res) => {
  res.json({ code: 0, data: { subjects, knowledgePoints } });
});

// 列表（可按 subjectId 过滤）
router.get('/admin/questions', (req, res) => {
  let list = bank.getAll();
  if (req.query.subjectId) list = list.filter((q) => q.subjectId === req.query.subjectId);
  res.json({ code: 0, data: { total: list.length, questions: list.map(toForm) } });
});

// 新增
router.post('/admin/questions', (req, res) => {
  const r = bank.addQuestion(req.body || {});
  if (r.error) return res.status(400).json({ code: 400, message: r.error });
  res.json({ code: 0, data: { question: toForm(r.question) } });
});

// 修改
router.put('/admin/questions/:id', (req, res) => {
  const r = bank.updateQuestion(req.params.id, req.body || {});
  if (r.error) return res.status(400).json({ code: 400, message: r.error });
  res.json({ code: 0, data: { question: toForm(r.question) } });
});

// 删除
router.delete('/admin/questions/:id', (req, res) => {
  const r = bank.deleteQuestion(req.params.id);
  if (r.error) return res.status(400).json({ code: 400, message: r.error });
  res.json({ code: 0, data: { ok: true } });
});

// 从 questions.json 热重载（用于直接在文件里改完之后立即生效）
router.post('/admin/questions/reload', (req, res) => {
  const r = bank.reloadFromFile();
  res.json({ code: 0, data: r });
});

module.exports = router;
