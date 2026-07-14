// 核心引擎（端口自 RN 端 src/lib/engine.ts）：自动组卷、判分、掌握度、激励
const { knowledgePoints } = require('../data/content');
const bank = require('./bank'); // 运行时题库（支持实时更新）

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function keywordsOf(s) {
  return s.replace(/[，。、？！；：（）()""''\s]/g, ' ').split(' ').map((w) => w.trim()).filter((w) => w.length >= 2);
}

// 自动组卷（数据源为运行时 bank，支持实时更新）
function generatePractice(cfg) {
  let pool;
  if (cfg.mode === 'wrong' && cfg.wrongIds && cfg.wrongIds.length) {
    pool = bank.getByIds(cfg.wrongIds);
  } else {
    pool = bank.getQuestions({
      subjectId: cfg.subjectId, kpIds: cfg.kpIds, difficulty: cfg.difficulty,
    });
  }
  if (pool.length === 0) pool = bank.getQuestions({ subjectId: cfg.subjectId });
  return shuffle(pool).slice(0, Math.max(1, Math.min(cfg.count || 5, pool.length)));
}

// 判分：客观题精确比对，简答题关键词宽松判分
function scoreAnswer(q, userAnswer) {
  const ua = (userAnswer || '').trim();
  if (q.type === 'choice') {
    const ok = ua.toUpperCase() === q.answer.toUpperCase();
    return { correct: ok, detail: ok ? '回答正确' : `正确答案是 ${q.answer}` };
  }
  if (q.type === 'fill') {
    const accepted = q.answer.split('/').map((s) => s.trim().toLowerCase());
    const ok = accepted.includes(ua.toLowerCase());
    return { correct: ok, detail: ok ? '回答正确' : `参考答案：${q.answer}` };
  }
  const kws = keywordsOf(q.answer);
  const hit = kws.filter((k) => ua.includes(k)).length;
  const ok = ua.length > 0 && (kws.length === 0 ? ua.length > 0 : hit >= Math.ceil(kws.length / 2));
  return { correct: ok, detail: ok ? '要点基本命中' : `参考要点：${q.answer}` };
}

// 掌握度指数滑动更新
function updateMastery(prev, correct) {
  const next = prev + (correct ? 0.08 : -0.12);
  return Math.min(0.99, Math.max(0.05, Number(next.toFixed(2))));
}

// 激励体系
const BADGES = [
  { id: 'first_practice', name: '初出茅庐', desc: '完成第一次练习', icon: '🎯' },
  { id: 'ten_practice', name: '小有成效', desc: '累计完成 10 次练习', icon: '🔥' },
  { id: 'wrong_master', name: '错题克星', desc: '重练掌握 10 道错题', icon: '🛡️' },
  { id: 'streak7', name: '七日不辍', desc: '连续打卡 7 天', icon: '📅' },
  { id: 'subject_master', name: '单科达人', desc: '任一科目掌握率≥90%', icon: '🏆' },
];

const levelFromPoints = (p) => Math.floor(p / 100) + 1;

function recomputeBadges(s) {
  const earned = new Set();
  if (s.practiceCount >= 1) earned.add('first_practice');
  if (s.practiceCount >= 10) earned.add('ten_practice');
  if (s.wrongMastered >= 10) earned.add('wrong_master');
  if (s.checkinStreak >= 7) earned.add('streak7');
  const bySubject = {};
  for (const kp of knowledgePoints) {
    const m = s.mastery[kp.id] ?? 0.5;
    (bySubject[kp.subjectId] = bySubject[kp.subjectId] || []).push(m);
  }
  for (const sid in bySubject) {
    const arr = bySubject[sid];
    const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    if (avg >= 0.9) earned.add('subject_master');
  }
  return BADGES.filter((b) => earned.has(b.id)).map((b) => b.id);
}

module.exports = {
  generatePractice, scoreAnswer, updateMastery,
  BADGES, levelFromPoints, recomputeBadges, shuffle,
};
