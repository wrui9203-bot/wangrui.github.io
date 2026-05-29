# wangrui.github.io

王瑞的个人电子简历 / 作品集站点，面向 AI 产品经理岗位。

## 结构

```
wangrui.github.io/
├── index.html              # 主页（Tailwind + Three.js + GSAP）
├── README.md
├── images/
│   ├── avatar.jpg          # 个人头像（需自行添加）
│   └── wechat-qr.png       # 微信二维码（需自行添加）
└── showcases/
    ├── rina-fm.html                    # Rina FM 项目说明
    ├── renewal-assistant.html          # 续费助手项目说明
    └── renewal-assistant-demo.html     # 续费助手可交互 Demo
```

## 本地预览

直接用浏览器打开 `index.html`，或：

```bash
cd wangrui.github.io
python -m http.server 8080
```

访问 http://localhost:8080

## 部署到 GitHub Pages

1. 在 GitHub 创建仓库 `wangrui.github.io`（用户名需与仓库名一致）
2. 将本文件夹内容 push 到 `main` 分支
3. Settings → Pages → Deploy from branch → `main` / root
4. 访问 https://wangrui.github.io

## 待补充

- `index.html` 底部脚本中的 `CONTACT_EMAIL`（邮箱）
- `images/avatar.jpg` 和 `images/wechat-qr.png`
