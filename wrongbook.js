const express = require('express');
const router = express.Router();
const content = require('../data/content');
const store = require('../store');

function uid(req) {
  return req.query.userId || req.body.userId || req.headers['x-user-id'] || 'demo';
}

// GET /api/wrong-book?userId=&subjectId=&onlyUnmastered=
router.get('/wrong-book', (req, res) => {
  const s = store.getOrCreate(uid(req));
  let list = [...s.wrong];
  if (req.query.subjectId) list = list.filter((w) => w.subjectId === req.query.subjectId);
  if (req.query.onlyUnmastered === 'true') list = list.filter((w) => !w.mastered);
  const enriched = list.map((w) => {
    const q = content.questions.find((x) => x.id === w.qid);
    return { ...w, stem: q ? q.stem : '(题目已下架)', type: q ? q.type : 'unknown', analysis: q ? q.analysis : '' };
  });
  res.json({ code: 0, data: enriched });
});

// POST /api/wrong-book/relabel  { qid, reason }
router.post('/wrong-book/relabel', (req, res) => {
  const { qid, reason } = req.body || {};
  if (!qid) return res.status(400).json({ code: 400, message: 'qid 必填' });
  const s = store.relabelWrong(uid(req), qid, reason || '待标注');
  res.json({ code: 0, data: { qid, reason: s.wrong.find((w) => w.qid === qid)?.reason } });
});

// POST /api/wrong-book/master  { qid }
router.post('/wrong-book/master', (req, res) => {
  const { qid } = req.body || {};
  if (!qid) return res.status(400).json({ code: 400, message: 'qid 必填' });
  const s = store.markWrongMastered(uid(req), qid);
  res.json({ code: 0, data: { wrongMastered: s.wrongMastered, badges: s.badges } });
});

module.exports = router;
