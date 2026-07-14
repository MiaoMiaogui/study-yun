const express = require('express');
const router = express.Router();
const engine = require('../lib/engine');
const bank = require('../lib/bank');
const store = require('../store');

function uid(req) {
  return req.query.userId || req.body.userId || req.headers['x-user-id'] || 'demo';
}

// POST /api/practice/generate  自动组卷
// body: { subjectId, kpIds?, difficulty?, count, mode: 'auto'|'weak'|'wrong', wrongIds? }
// 返回完整题目（含 answer/analysis），服务端为唯一数据源，题库更新即时生效。
router.post('/practice/generate', (req, res) => {
  const cfg = req.body || {};
  const pool = engine.generatePractice(cfg);
  if (!pool.length) return res.status(404).json({ code: 404, message: '没有可用题目，请调整筛选条件' });
  const paper = pool.map((q) => ({
    id: q.id, subjectId: q.subjectId, type: q.type, difficulty: q.difficulty,
    stem: q.stem, options: q.options, kpIds: q.kpIds, errorProne: q.errorProne,
    answer: q.answer, analysis: q.analysis,
  }));
  res.json({ code: 0, data: { count: paper.length, questions: paper } });
});

// POST /api/practice/score  单题判分
// body: { questionId, userAnswer }
router.post('/practice/score', (req, res) => {
  const { questionId, userAnswer } = req.body || {};
  const q = bank.getById(questionId);
  if (!q) return res.status(404).json({ code: 404, message: '题目不存在' });
  const r = engine.scoreAnswer(q, userAnswer || '');
  res.json({ code: 0, data: { questionId, correct: r.correct, detail: r.detail } });
});

// POST /api/practice/submit  提交整次练习，更新掌握度/错题/积分
// body: { subjectId, results: [{ qid, subjectId, kpIds, correct }] }
router.post('/practice/submit', (req, res) => {
  const { subjectId, results } = req.body || {};
  if (!subjectId || !Array.isArray(results) || !results.length) {
    return res.status(400).json({ code: 400, message: 'subjectId 与 results[] 必填' });
  }
  const s = store.applyPractice(uid(req), subjectId, results);
  res.json({
    code: 0,
    data: {
      points: s.points, level: s.level, badges: s.badges,
      practiceCount: s.practiceCount, newWrong: s.wrong.length,
    },
  });
});

module.exports = router;
