// OCR 接入骨架
// 支持：腾讯云 OCR / 百度 OCR（配置环境变量后走真实调用，否则返回 mock）
// 真实调用为占位实现，需按各家 SDK 补全签名；此处提供结构与回退。

let axios;
try { axios = require('axios'); } catch { axios = null; }

/**
 * 识别题目图片（base64，不含 data: 前缀也可）。
 * @param {string} imageBase64
 * @returns {Promise<{text:string, provider:string}>}
 */
async function recognize(imageBase64) {
  const provider = process.env.OCR_PROVIDER; // 'tencent' | 'baidu' | undefined
  if (provider === 'tencent' && process.env.TENCENT_SECRET_ID && axios) {
    // 真实调用占位：应改用腾讯云官方 SDK（credential + ocrClient）并补齐签名
    // const OcrClient = require('tencentcloud-sdk-nodejs').ocr.v20181119.Client;
    // ...调用 GeneralAccurateOCR / QuestionOCR
    return { text: '[腾讯云 OCR 未接入 SDK，请按骨架补全]', provider: 'tencent' };
  }
  if (provider === 'baidu' && process.env.BAIDU_OCR_APIKEY && axios) {
    // 真实调用占位：需先拿 access_token，再调 https://aip.baidubce.com/rest/2.0/ocr/v1/... 
    return { text: '[百度 OCR 未接入，请按骨架补全]', provider: 'baidu' };
  }
  // —— mock 回退 ——
  return { text: '（示例）一辆汽车 2 秒通过 60 米，它的速度是（ ）。\nA.30m/s  B.120m/s  C.0.03m/s  D.20m/s', provider: 'mock' };
}

module.exports = { recognize };
