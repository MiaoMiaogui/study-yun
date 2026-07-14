// 用户学习状态存储（演示：内存 Map；生产用 Redis + MySQL）
// 字段与 RN 端 store.ts 对应：mastery / wrong / history / points / level / badges 等
const { knowledgePoints } = require('./data/content');
const { recomputeBadges, levelFromPoints } = require('./lib/engine');

/** @type {Map<string, any>} 生产环境替换为 Redis Hash + MySQL */
const users = new Map();

function defaultUser(userId) {
  return {
    userId,
    nickname: '同学',
    grade: 8,
    term: 1,
    version: '人教版',
    mastery: {},        // kpId -> 0..1
    wrong: [],          // {qid, subjectId, kpIds, reason, addedAt, mastered}
    history: [],        // {id, date, subjectId, total, correct, accuracy}
    points: 0,
    level: 1,
    badges: [],
    checkinStreak: 0,
    lastCheckin: null,
    practiceCount: 0,
    wrongMastered: 0,
  };
}

function getOrCreate(userId) {
  if (!users.has(userId)) users.set(userId, defaultUser(userId));
  return users.get(userId);
}

// 应用一次练习结果，返回更新后的状态
function applyPractice(userId, subjectId, results) {
  const s = getOrCreate(userId);
  const mastery = { ...s.mastery };
  const wrong = [...s.wrong];
  let gained = 0;
  for (const r of results) {
    for (const kp of r.kpIds) mastery[kp] = require('./lib/engine').updateMastery(mastery[kp] ?? 0.5, r.correct);
    gained += r.correct ? 8 : 3;
    if (!r.correct && !wrong.find((w) => w.qid === r.qid)) {
      wrong.push({
        qid: r.qid, subjectId: r.subjectId, kpIds: r.kpIds,
        reason: '待标注', addedAt: new Date().toISOString().slice(0, 10), mastered: false,
      });
    }
  }
  const total = results.length;
  const correct = results.filter((r) => r.correct).length;
  const accuracy = total ? Math.round((correct / total) * 100) : 0;
  const record = { id: `p_${Date.now()}`, date: new Date().toISOString().slice(0, 10), subjectId, total, correct, accuracy };
  const practiceCount = s.practiceCount + 1;
  const points = s.points + gained;
  Object.assign(s, {
    mastery, wrong, history: [record, ...s.history].slice(0, 50),
    points, level: levelFromPoints(points), practiceCount,
    badges: recomputeBadges({ practiceCount, wrongMastered: s.wrongMastered, checkinStreak: s.checkinStreak, mastery }),
  });
  return s;
}

function relabelWrong(userId, qid, reason) {
  const s = getOrCreate(userId);
  s.wrong = s.wrong.map((w) => (w.qid === qid ? { ...w, reason } : w));
  return s;
}

function markWrongMastered(userId, qid) {
  const s = getOrCreate(userId);
  s.wrong = s.wrong.map((w) => (w.qid === qid ? { ...w, mastered: true } : w));
  s.wrongMastered = s.wrong.filter((w) => w.mastered).length;
  s.badges = recomputeBadges({ practiceCount: s.practiceCount, wrongMastered: s.wrongMastered, checkinStreak: s.checkinStreak, mastery: s.mastery });
  return s;
}

function checkin(userId) {
  const s = getOrCreate(userId);
  const t = new Date().toISOString().slice(0, 10);
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const streak = s.lastCheckin === t ? s.checkinStreak : (s.lastCheckin === y ? s.checkinStreak + 1 : 1);
  s.checkinStreak = streak; s.lastCheckin = t;
  s.points += 5; s.level = levelFromPoints(s.points);
  s.badges = recomputeBadges({ practiceCount: s.practiceCount, wrongMastered: s.wrongMastered, checkinStreak: streak, mastery: s.mastery });
  return s;
}

function getProgress(userId) {
  const s = getOrCreate(userId);
  const { subjects } = require('./data/content');
  const subjectMastery = subjects.map((sub) => {
    const arr = knowledgePoints.filter((k) => k.subjectId === sub.id).map((k) => s.mastery[k.id] ?? 0.5);
    const rate = arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0.5;
    return { subjectId: sub.id, name: sub.name, color: sub.color, rate: Number(rate.toFixed(2)) };
  });
  const accuracyTrend = s.history.slice(0, 14).map((h) => ({ date: h.date, accuracy: h.accuracy, subjectId: h.subjectId }));
  const weakPoints = knowledgePoints
    .map((k) => ({ kpId: k.id, title: k.title, subjectId: k.subjectId, mastery: s.mastery[k.id] ?? 0.5 }))
    .filter((k) => k.mastery < 0.6)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, 6);
  return {
    nickname: s.nickname, grade: s.grade, term: s.term, version: s.version,
    points: s.points, level: s.level, badges: s.badges,
    checkinStreak: s.checkinStreak, practiceCount: s.practiceCount, wrongMastered: s.wrongMastered,
    mastery: s.mastery,
    subjectMastery, accuracyTrend, weakPoints,
  };
}

module.exports = { getOrCreate, applyPractice, relabelWrong, markWrongMastered, checkin, getProgress, users };
