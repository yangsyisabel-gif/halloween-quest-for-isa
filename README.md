# 🎃 Halloween Quest for Isa

一个互动式万圣节生日祝福网页体验项目，为班班的 27 岁生日特别制作。

使用 Next.js + TypeScript + TailwindCSS + Framer Motion 构建。

## 🌐 在线访问

**线上网站**：https://yangsyisabel-gif.github.io/halloween-quest-for-isa/

## ✨ 功能特色

- 🎬 四个主要阶段的互动式体验
- 📝 打字机效果文字动画
- 🎵 自动切换背景音乐（万圣节 → 生日）
- 🎨 流畅的页面过渡动画
- 🖼️ 动态 GIF 背景
- 🎯 互动式答题系统
- 💌 温馨的生日祝福信件

## 🚀 快速开始（3 步）

```bash
# 1. 克隆项目
git clone https://github.com/yangsyisabel-gif/halloween-quest-for-isa.git
cd halloween-quest-for-isa

# 2. 安装依赖
npm install

# 3. 运行项目
npm run dev
```

然后在浏览器打开：http://localhost:3000

### 📖 详细本地运行指南

如果遇到任何问题，请查看：**[本地运行指南.md](./本地运行指南.md)**

包含：
- ✅ 前置要求检查
- ✅ 详细安装步骤
- ✅ 常见问题解决
- ✅ 不同操作系统的说明
- ✅ 故障排查指南

## 📖 项目阶段说明

### 第一阶段：开篇场景设定
- 万圣节主题背景
- 打字机动画展示开场文字
- START 按钮触发进入答题环节

### 第二阶段：答题逻辑阶段
- 5 道关于班班的选择题
- 答错显示红色提示，答对进入下一题
- 全部答对后触发过渡动画

### 第三阶段：生日信件阶段
- 切换到生日主题背景和音乐
- 以打字机效果显示生日祝福信件
- 温暖柔和的视觉效果

### 第四阶段：结尾动画
- 系统信息逐行显示
- 揭示真实发送人：Isa
- 粉色发光文字效果
- 最终祝福画面

## 🛠️ 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: TailwindCSS
- **动画**: Framer Motion
- **字体**: JetBrains Mono (Google Fonts)

## 📝 注意事项

1. 确保浏览器支持自动播放音频（某些浏览器可能需要用户交互才能播放）
2. 媒体文件路径必须正确放置在 `public` 目录
3. 建议使用现代浏览器以获得最佳体验（Chrome, Firefox, Safari, Edge）

## 🎨 自定义

你可以在 `app/page.tsx` 中修改：
- 题目内容和答案
- 生日信件文字
- 动画时长和效果
- 颜色主题

在 `app/globals.css` 和 `tailwind.config.js` 中可以自定义样式和动画效果。

## 📄 许可证

MIT

---

🎃 Happy Halloween & Happy Birthday! 🎂

