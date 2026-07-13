require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');

const contentRoutes = require('./src/routes/content');
const practiceRoutes = require('./src/routes/practice');
const wrongbookRoutes = require('./src/routes/wrongbook');
const progressRoutes = require('./src/routes/progress');
const aiRoutes = require('./src/routes/ai');
const adminRoutes = require('./src/routes/admin');
const spec = require('./openapi.json');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// 静态托管：题库管理网页等
app.use(express.static(path.join(__dirname, 'public')));

// 路由挂载
app.use('/api', contentRoutes);
app.use('/api', practiceRoutes);
app.use('/api', wrongbookRoutes);
app.use('/api', progressRoutes);
app.use('/api', aiRoutes);
app.use('/api', adminRoutes);

// OpenAPI 契约 & Swagger UI
app.get('/openapi.json', (req, res) => res.json(spec));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec, { customSiteTitle: '初中学习 App API' }));

app.get('/', (req, res) => res.redirect('/api-docs'));
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'public', 'admin.html')));

// 兜底
app.use((req, res) => res.status(404).json({ code: 404, message: 'Not Found' }));

const PORT = process.env.PORT || 3000;
// 显式绑定 0.0.0.0，确保云平台（Railway/Fly/Render）能访问容器外网端口
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ 初中学科学习后端已启动`);
  console.log(`   API 文档:  http://localhost:${PORT}/api-docs`);
  console.log(`   OpenAPI:   http://localhost:${PORT}/openapi.json`);
  console.log(`   AI 模式:   ${process.env.OPENAI_API_KEY ? 'LLM(真实)' : 'mock(本地规则)'}`);
});

module.exports = app;
