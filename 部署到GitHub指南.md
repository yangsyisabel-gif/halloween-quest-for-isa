# 🚀 GitHub 推送和网页部署指南

## 第一步：在 GitHub 创建仓库

### 1.1 登录 GitHub
访问 [https://github.com](https://github.com) 并登录你的账号

### 1.2 创建新仓库
1. 点击右上角的 **"+"** 按钮
2. 选择 **"New repository"**
3. 填写仓库信息：
   - **Repository name**: `halloween-quest-for-isa` （或任何你喜欢的名字）
   - **Description**: `🎃 Interactive Halloween birthday experience for Isa`
   - **Visibility**: 选择 **Public**（公开）或 **Private**（私有）
   - ⚠️ **不要**勾选 "Add a README file"
   - ⚠️ **不要**添加 .gitignore
   - ⚠️ **不要**选择 License
4. 点击 **"Create repository"** 按钮

### 1.3 复制仓库地址
创建后，GitHub 会显示仓库地址，类似：
```
https://github.com/你的用户名/halloween-quest-for-isa.git
```

**请复制这个地址**，下一步会用到！

---

## 第二步：推送代码到 GitHub

### 2.1 在终端中执行以下命令

打开终端（Terminal），然后运行：

```bash
cd "/Users/yangsiyuan/Desktop/project birthday/halloween-quest"

# 添加远程仓库（请替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/halloween-quest-for-isa.git

# 推送代码
git push -u origin main
```

⚠️ **重要**：请把上面的 `https://github.com/你的用户名/halloween-quest-for-isa.git` 替换成你在第一步复制的实际地址！

### 2.2 可能需要的认证
如果提示需要认证：
- **GitHub Personal Access Token**：推荐使用（在 GitHub Settings → Developer settings → Personal access tokens 创建）
- 或使用 **GitHub CLI**

---

## 第三步：部署到网页（推荐 Vercel）

### 🌟 方法一：使用 Vercel（最简单，强烈推荐！）

Vercel 是 Next.js 的官方推荐部署平台，完全免费！

#### 3.1 访问 Vercel
前往 [https://vercel.com](https://vercel.com)

#### 3.2 注册/登录
- 使用 GitHub 账号登录（最方便）
- 点击 **"Continue with GitHub"**

#### 3.3 导入项目
1. 点击 **"Add New..."** → **"Project"**
2. 在列表中找到 `halloween-quest-for-isa` 仓库
3. 点击 **"Import"**

#### 3.4 配置项目
- **Framework Preset**: 自动检测为 Next.js ✅
- **Root Directory**: 保持默认 `./`
- **Build Command**: 保持默认 `npm run build`
- **Output Directory**: 保持默认 `.next`
- **Install Command**: 保持默认 `npm install`

⚠️ **重要环境变量**（暂时不需要设置）

#### 3.5 开始部署
点击 **"Deploy"** 按钮，等待 2-3 分钟

#### 3.6 完成！🎉
部署完成后，Vercel 会提供一个网址，类似：
```
https://halloween-quest-for-isa.vercel.app
```

这就是你的线上网站了！可以分享给任何人访问！

---

### 🎯 方法二：使用 Netlify（备选方案）

#### 3.1 访问 Netlify
前往 [https://netlify.com](https://netlify.com)

#### 3.2 登录
使用 GitHub 账号登录

#### 3.3 导入项目
1. 点击 **"Add new site"** → **"Import an existing project"**
2. 选择 **"GitHub"**
3. 找到并选择 `halloween-quest-for-isa` 仓库

#### 3.4 配置构建设置
- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Framework**: Next.js

#### 3.5 部署
点击 **"Deploy site"** 按钮

---

### 🔧 方法三：GitHub Pages（需要额外配置）

GitHub Pages 原生不支持 Next.js SSR，需要导出为静态网站。

⚠️ 由于我们的项目使用了动态路由和 API，**不推荐**使用 GitHub Pages。建议使用 Vercel。

---

## 📝 完整命令汇总

如果你想一次性执行所有 git 命令，可以复制下面的代码块（记得替换仓库地址）：

```bash
# 进入项目目录
cd "/Users/yangsiyuan/Desktop/project birthday/halloween-quest"

# 确认 git 状态
git status

# 添加远程仓库（⚠️ 替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/halloween-quest-for-isa.git

# 查看远程仓库
git remote -v

# 推送到 GitHub
git push -u origin main

# 完成！
echo "✅ 代码已推送到 GitHub！"
echo "🚀 现在可以去 Vercel 部署了！"
```

---

## 🎨 自定义域名（可选）

部署成功后，你可以在 Vercel 或 Netlify 设置自定义域名：

### Vercel：
1. 进入项目设置
2. 点击 **"Domains"**
3. 添加你的域名
4. 按照提示配置 DNS

### Netlify：
1. 进入 **Site settings** → **Domain management**
2. 点击 **"Add custom domain"**
3. 按照提示配置

---

## ⚡ 更新网站

以后如果你修改了代码，想要更新线上网站：

```bash
cd "/Users/yangsiyuan/Desktop/project birthday/halloween-quest"

# 查看修改
git status

# 添加所有修改
git add .

# 提交修改
git commit -m "更新描述"

# 推送到 GitHub
git push

# Vercel 会自动检测并重新部署！
```

---

## 🐛 常见问题

### Q1: git push 时提示 "Permission denied"
**解决方案**：使用 GitHub Personal Access Token
1. 访问 GitHub Settings → Developer settings → Personal access tokens
2. 创建新 token，勾选 `repo` 权限
3. 使用 token 作为密码

### Q2: 部署后页面空白或 404
**解决方案**：
- 检查 Vercel 的构建日志
- 确认 `package.json` 中的构建命令正确
- 确保使用的是 Next.js 14

### Q3: 音频文件太大，部署失败
**解决方案**：
- Vercel 免费版支持最大 100MB
- 如果文件太大，考虑使用 CDN 托管音频/图片文件

### Q4: 媒体文件在线上无法加载
**解决方案**：
- 检查文件是否在 `public` 目录
- 检查文件名是否包含中文（如果有问题可以重命名为英文）
- 清除浏览器缓存

---

## 📊 部署平台对比

| 平台 | 优点 | 缺点 | 推荐度 |
|------|------|------|--------|
| **Vercel** | Next.js 官方平台，自动部署，速度快，免费额度大 | 国内访问可能较慢 | ⭐⭐⭐⭐⭐ |
| **Netlify** | 操作简单，稳定性好 | Next.js 支持不如 Vercel | ⭐⭐⭐⭐ |
| **GitHub Pages** | 完全免费，无限流量 | 不支持 SSR，需要额外配置 | ⭐⭐ |

---

## 🎉 快速开始

**推荐最快流程**：

1. ✅ 创建 GitHub 仓库（5 分钟）
2. ✅ 推送代码（1 分钟）
3. ✅ Vercel 一键部署（2 分钟）

**总计：8 分钟即可上线！**

---

## 💡 下一步

- 📱 分享链接给朋友
- 🎨 自定义域名（可选）
- 📊 查看 Vercel Analytics（可选）
- 🔄 持续更新和改进

---

**祝部署顺利！🎃🚀**

如有问题，欢迎查看：
- [Vercel 文档](https://vercel.com/docs)
- [Next.js 部署文档](https://nextjs.org/docs/deployment)

