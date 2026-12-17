# wangrui.github.io

王瑞的个人电子简历 / 作品集站点，面向 AI 产品经理岗位。

**在线访问：** https://wrui9203-bot.github.io/wangrui.github.io/

## 目录结构

```
wangrui.github.io/
├── index.html          # 站点入口
├── assets/             # 构建后的 JS / CSS
├── images/             # 图片资源
├── showcases/          # 项目介绍页与可交互 Demo
└── README.md
```

> 当前仓库保存的是**构建后的静态站点**。如需修改页面内容，请在源码工程中修改并重新构建，再将产物同步到本目录。

## 本地预览

```bash
cd wangrui.github.io
python -m http.server 8080
```

访问 http://localhost:8080

## 部署到 GitHub Pages

1. 将改动提交（Commit）并推送到 `main` 分支
2. GitHub 仓库的 **Settings → Pages**：Source 选择 **Deploy from a branch**，Branch 选择 `main`，目录选择 `/(root)`
3. 等待 1～2 分钟，访问 https://wrui9203-bot.github.io/wangrui.github.io/

## 日常更新

```bash
git pull
# 修改文件...
git add .
git commit -m "Update portfolio content"
git push
```
