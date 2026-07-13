# 初中学科学习 App · 最小后端

Node + Express 实现，与 RN 前端（`../`）共用同一套题目 / 知识点数据。演示用内存存储，生产替换为 MySQL + Redis。

## 运行

```bash
cd app/backend
npm install
cp .env.example .env   # 可选：配置 AI / OCR 密钥
npm start              # 默认 http://localhost:3000
```

启动后访问：
- API 文档（Swagger UI）： http://localhost:3000/api-docs
- OpenAPI 契约（JSON）：  http://localhost:3000/openapi.json

## 接口一览

| 分组 | 方法 + 路径 | 说明 |
|---|---|---|
| content | GET /api/subjects | 科目列表 |
| content | GET /api/versions | 教材版本 |
| content | GET /api/knowledge-points?subjectId= | 知识点 |
| content | GET /api/chapters?subjectId=&grade=&term=&version= | 章节树（按年级/学期/版本） |
| content | GET /api/questions?subjectId=&type=&difficulty= | 题目检索（不含答案） |
| practice | POST /api/practice/generate | 自动组卷（mode: auto/weak/wrong） |
| practice | POST /api/practice/score | 单题判分 |
| practice | POST /api/practice/submit | 提交练习（更新掌握度/错题/积分） |
| wrongbook | GET /api/wrong-book | 错题本 |
| wrongbook | POST /api/wrong-book/relabel | 重标错因 |
| wrongbook | POST /api/wrong-book/master | 标记已掌握 |
| progress | GET /api/progress | 学情看板（掌握率/趋势/薄弱点/激励） |
| progress | GET /api/profile | 个人档案 |
| progress | POST /api/checkin | 打卡 |
| ai | POST /api/ai/tutor | AI 辅导（给思路不给答案） |
| ai | POST /api/ai/ocr | 题目 OCR（骨架，未配密钥返回 mock） |

> 演示数据用统一 `userId=demo`（也可在 query / body / `x-user-id` 头传入）。

## 目录结构

```
app/backend
├── server.js              # 入口：挂载路由 + Swagger UI
├── openapi.json           # OpenAPI 3 契约（机器可读）
├── .env.example           # 配置样例（AI/OCR 密钥）
└── src
    ├── data/content.js    # 内容数据（与 RN 端 content.ts 一致）
    ├── lib/engine.js      # 组卷/判分/掌握度/激励
    ├── store.js           # 用户状态（内存；生产换 Redis+MySQL）
    ├── routes/            # content / practice / wrongbook / progress / ai
    └── ai/                # ai-service 模块骨架
        ├── index.js       # tutor() / ocr() 统一出口（带 mock 回退）
        ├── llm.js         # LLM（OpenAI 兼容，无密钥走本地规则）
        ├── ocr.js         # OCR（腾讯云/百度占位 + mock）
        └── prompts.js     # 提示词与“不给答案”硬约束
```

## AI 能力接入

- **辅导 LLM**：配置 `OPENAI_API_KEY`（及 `OPENAI_BASE_URL`/`OPENAI_MODEL`）后，`/api/ai/tutor` 调用真实模型；
  系统提示词强制「只给思路/步骤/易错，不直接给最终答案」并以 JSON 返回。未配置时回退本地规则 `mock`。
- **题目 OCR**：配置 `OCR_PROVIDER=tencent|baidu` 及对应密钥后调用云服务；`ai/ocr.js` 已留好 SDK 接入点，未配置返回示例文本。

## 生产化建议

- 存储：`store.js` 的内存 Map → Redis（掌握度/错题/积分热数据）+ MySQL（题目/作答历史落盘）。
- 鉴权：加 JWT 中间件，`userId` 从 token 解析。
- 组卷：引入推荐算法（基于薄弱点 + 间隔重复）替换当前随机抽题。
- 合规：未成年人内容安全审核、防沉迷时长限制、家长/教师端隔离。
