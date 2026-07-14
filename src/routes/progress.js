const express = require('express');
const router = express.Router();
const store = require('../store');

function uid(req) {
  return req.query.userId || req.body.userId || req.headers['x-user-id'] || 'demo';
}

// GET /api/progress?userId=demo  学情看板（掌握率/趋势/薄弱点/激励）
router.get('/progress', (req, res) => {
  res.json({ code: 0, data: store.getProgress(uid(req)) });
});

// GET /api/profile?userId=demo  个人档案（含激励）
router.get('/profile', (req, res) => {
  const s = store.getOrCreate(uid(req));
  res.json({
    code: 0,
    data: {
      nickname: s.nickname, grade: s.grade, term: s.term, version: s.version,
      points: s.points, level: s.level, badges: s.badges,
      checkinStreak: s.checkinStreak, practiceCount: s.practiceCount, wrongMastered: s.wrongMastered,
    },
  });
});

// POST /api/checkin  打卡
router.post('/checkin', (req, res) => {
  const s = store.checkin(uid(req));
  res.json({ code: 0, data: { checkinStreak: s.checkinStreak, points: s.points, level: s.level } });
});

module.exports = router;
