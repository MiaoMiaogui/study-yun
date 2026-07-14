const express = require('express');
const router = express.Router();
const ai = require('../ai');

// POST /api/ai/tutor  { text }  —— 给思路不给答案
router.post('/ai/tutor', async (req, res) => {
  try {
    const result = await ai.tutor((req.body && req.body.text) || '');
    res.json({ code: 0, data: result });
  } catch (e) {
    res.status(500).json({ code: 500, message: 'AI 辅导服务异常：' + e.message });
  }
});

// POST /api/ai/ocr  { imageBase64 }  —— 题目识别（骨架，未配密钥时返回 mock）
router.post('/ai/ocr', async (req, res) => {
  try {
    const { imageBase64 } = req.body || {};
    if (!imageBase64) return res.status(400).json({ code: 400, message: 'imageBase64 必填' });
    const result = await ai.ocr(imageBase64);
    res.json({ code: 0, data: result });
  } catch (e) {
    res.status(500).json({ code: 500, message: 'OCR 服务异常：' + e.message });
  }
});

module.exports = router;
