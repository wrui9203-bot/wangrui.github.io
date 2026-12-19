# wangrui.github.io

王瑞（Wang Rui）的个人网站与 AI 产品经理作品集。

**在线访问：** https://wrui9203-bot.github.io/wangrui.github.io/

## 目录结构

```
wangrui.github.io/
├── index.html                   # 首页（Bento 九宫格）
├── work.html                    # 工作经历与案例列表
├── projects.html                # 个人项目列表
├── notes.html                   # 研究与学习思考列表（动态读取 content/index.json）
├── essays.html                  # 随笔列表（动态读取 content/index.json）
├── article.html                 # 通用 Markdown 文章阅读页（支持 Mermaid 与目录）
├── case-nursing-archive.html    # CASE 01 · 护理人员技术档案重构与 AI 智能筛选
├── case-exam-flywheel.html      # CASE 02 · 护理教学 AI 出题模型升级与数据飞轮
├── case-oa-ticket.html          # CASE 03 · OA 工单 AI 辅助分类落地与效率重构
├── case-translation-qa.html     # CASE 04 · 跨境本地化 AI 审校工作流搭建
├── project-rina-fm.html         # 个人项目 · Rina FM 24 小时 AI 虚拟电台
├── styles.css                   # 全局设计系统与响应式样式
├── main.js                      # 内容自动加载、目录高亮与交互脚本
├── sunflower-light-study.png    # 主视觉纹理素材
├── content/                     # 已发布研究与随笔（Markdown + 配图 + 清单）
│   ├── index.json
│   ├── notes/
│   └── essays/
├── drafts/                      # 待润色 / 待发布草稿箱
├── .agents/                     # 本地发布工作流技能（publish-post）
├── .nojekyll                    # 禁用 Jekyll，确保 GitHub Pages 原样提供 Markdown
└── README.md
```

## 本地预览

建议使用任意本地静态 HTTP 服务器预览（避免 `file://` 限制 `fetch('./content/index.json')`）：

```bash
python -m http.server 8765
```

访问 http://localhost:8765/index.html

## 发布新研究或随笔

1. 将草稿或零散想法放入 `drafts/`
2. 在 Antigravity 中润色、确认定稿后归档至 `content/notes/<slug>/` 或 `content/essays/<slug>/`
3. 更新 `content/index.json`（支持 `pinned` 置顶与 `featuredOnHome` 首页精选），首页与栏目页将自动同步

## 部署到 GitHub Pages

1. 将改动提交（Commit）并推送到 `main` 分支
2. GitHub 仓库的 **Settings → Pages**：Source 选择 **Deploy from a branch**，Branch 选择 `main`，目录选择 `/(root)`
3. 等待 1～2 分钟，访问 https://wrui9203-bot.github.io/wangrui.github.io/
