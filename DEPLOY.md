# 后端云端部署指南

把 Node 后端部署到云平台后，App 只需填一个**固定的公网地址**（如 `https://zhixue-api.up.railway.app`），
任何电脑、手机、网络都能连，彻底摆脱「绑死某台电脑 + 手动填 IP」的问题。

> 前提：本目录（`backend/`）整体独立部署，和 React Native App 的 git 仓库无关。
> 部署时直接上传本文件夹即可，不需要 App 的仓库。

---

## 方式一：Railway（推荐，最简单，不用 GitHub）

Railway 支持**直接从本地文件夹上传部署**，不需要建 Git 仓库，对不太熟悉命令行的用户最友好。
免费额度 $5/月，足够一个小后端长期运行。

### 步骤
1. 注册 Railway：https://railway.app （用 GitHub 登录最快）
2. 在电脑上安装 Railway CLI（打开 PowerShell 或终端）：
   ```bash
   npm i -g @railway/cli
   ```
   > 若提示 `npm` 不是命令，说明 Node 没在 PATH，改用完整路径：
   > `C:\Users\yaoyh\.workbuddy\binaries\node\versions\22.22.2\npm.cmd i -g @railway/cli`
3. 登录（会自动打开浏览器授权）：
   ```bash
   railway login
   ```
4. 进入本 backend 目录：
   ```bash
   cd "C:\Users\yaoyh\WorkBuddy\2026-07-08-16-34-25\app\backend"
   ```
5. 初始化并部署（一路回车用默认即可）：
   ```bash
   railway init
   railway up
   ```
6. 部署完成后，在 Railway 控制台点你的服务 → **Settings → Domains**（或 Deployments），
   复制给你的公网地址，形如 `https://zhixue-api.up.railway.app`
7. 设置环境变量（控制台 Variables）：
   - `ADMIN_TOKEN` = 一个你自己设的强口令（**务必改掉默认值**）
   - `PORT` 不用设，Railway 自动注入
8. 验证：浏览器打开 `https://你的地址/api-docs` 能看到 Swagger 页面即成功。

---

## 方式二：Render（纯网页操作，不用敲命令）

Render 通过 GitHub 部署，需要先把 backend 推到一个 GitHub 仓库。

### 步骤
1. 在 GitHub 新建一个空仓库（如 `zhixue-backend`）。
2. 把本 backend 目录初始化为独立 git 仓库并推送：
   ```bash
   cd "C:\Users\yaoyh\WorkBuddy\2026-07-08-16-34-25\app\backend"
   git init
   git add -A
   git commit -m "init backend"
   git remote add origin https://github.com/你的用户名/zhixue-backend.git
   git push -u origin main
   ```
   > 注意：本目录在 App 仓库里被 `.gitignore` 忽略了，这里是在 backend 内部新建独立仓库，互不影响。
3. 打开 https://render.com 注册并登录。
4. **New → Web Service → Connect GitHub → 选择 `zhixue-backend`**。
5. 配置：
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - 在 Advanced → Environment 添加 `ADMIN_TOKEN`（强口令）
6. 创建后等待部署，Render 会分配一个 `https://zhixue-api.onrender.com` 公网地址。
7. 浏览器打开 `https://你的地址/api-docs` 验证。

> Render 免费版在闲置约 15 分钟后会休眠，下次访问有 30 秒左右的冷启动延迟，属正常现象。

---

## 部署完成后

把拿到的公网地址（如 `https://zhixue-api.up.railway.app`）发给开发同学，
由他在 App 里把它设为**默认服务器地址**并重新打包 APK。
这样以后任何设备装上新包都自动连云端，无需手动填 IP。

## 注意事项

- **题库持久化**：云端文件系统多为临时盘，通过 `/admin` 管理页新增/修改的题目，
  在「重新部署」后会被重置回内置的 90 题种子。如需永久保留改动，请把题目加进
  `src/data/content.js` 再重新部署。
- **AI 辅导**：不配置 `OPENAI_API_KEY` 时使用本地规则 mock，不影响练习/同步等核心功能。
- **安全**：`ADMIN_TOKEN` 务必设置强口令，否则任何人都能通过 `/api/admin/*` 改题库。
