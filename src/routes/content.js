const express = require('express');
const router = express.Router();
const content = require('../data/content');
const bank = require('../lib/bank');

// GET /api/subjects  科目列表
router.get('/subjects', (req, res) => {
  res.json({ code: 0, data: content.subjects });
});

// GET /api/versions  教材版本
router.get('/versions', (req, res) => {
  res.json({ code: 0, data: content.versions });
});

// GET /api/knowledge-points?subjectId=math  知识点
router.get('/knowledge-points', (req, res) => {
  const { subjectId } = req.query;
  const list = subjectId
    ? content.knowledgePoints.filter((k) => k.subjectId === subjectId)
    : content.knowledgePoints;
  res.json({ code: 0, data: list });
});

// GET /api/chapters?subjectId=math&grade=8&term=1&version=人教版  章节树
router.get('/chapters', (req, res) => {
  const { subjectId, grade, term, version } = req.query;
  if (!subjectId || !grade || !term || !version) {
    return res.status(400).json({ code: 400, message: 'subjectId/grade/term/version 均为必填' });
  }
  const list = content.getChapters({
    subjectId,
    grade: Number(grade),
    term: Number(term),
    version,
  }).map((c) => ({ ...c, knowledgePoints: c.kpIds.map((id) => content.kpMap[id]).filter(Boolean) }));
  res.json({ code: 0, data: list });
});

// GET /api/questions?subjectId=math&type=choice&difficulty=2  题目检索（读实时题库）
router.get('/questions', (req, res) => {
  const { subjectId, type, difficulty, kpIds } = req.query;
  const list = bank.getQuestions({
    subjectId,
    type,
    difficulty: difficulty ? Number(difficulty) : undefined,
    kpIds: kpIds ? String(kpIds).split(',') : undefined,
  });
  // 不向下游泄露 answer，列表查询只返回题干与选项
  const safe = list.map((q) => ({
    id: q.id, subjectId: q.subjectId, type: q.type, difficulty: q.difficulty,
    stem: q.stem, options: q.options, kpIds: q.kpIds,
  }));
  res.json({ code: 0, data: safe });
});

// GET /api/catalog  题库目录实时同步：科目(含题数)/知识点/章节/版本/统计
// App 启动、定时、下拉刷新均拉取此接口，实现题库自动更新（服务端为唯一数据源）
router.get('/catalog', (req, res) => {
  const all = bank.getAll();
  const perSubject = {};
  const perKp = {};
  for (const q of all) {
    perSubject[q.subjectId] = (perSubject[q.subjectId] || 0) + 1;
    for (const k of q.kpIds || []) perKp[k] = (perKp[k] || 0) + 1;
  }
  const subjectsLive = content.subjects.map((s) => ({
    ...s,
    questionCount: perSubject[s.id] || 0,
  }));
  res.json({
    code: 0,
    data: {
      subjects: subjectsLive,
      knowledgePoints: content.knowledgePoints,
      chapters: content.chapters,
      versions: content.versions,
      grades: content.grades,
      terms: content.terms,
      stats: { total: all.length, perSubject, perKp },
      serverTime: Date.now(),
    },
  });
});

module.exports = router;
