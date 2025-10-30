#!/bin/bash

echo "🎃 Halloween Quest for Isa - 启动脚本"
echo "===================================="
echo ""

# 进入项目目录
cd "$(dirname "$0")"

echo "📂 当前目录: $(pwd)"
echo ""

# 检查 node_modules 是否存在
if [ ! -d "node_modules" ]; then
    echo "📦 正在安装依赖..."
    npm install
    echo ""
fi

# 检查媒体文件是否存在
echo "🔍 检查媒体文件..."
if [ ! -f "public/万圣节.gif" ] || [ ! -f "public/万圣节.mp3" ] || [ ! -f "public/过生日.gif" ] || [ ! -f "public/过生日.mp3" ]; then
    echo "❌ 错误：public 目录中缺少媒体文件"
    echo "请确保以下文件存在："
    echo "  - public/万圣节.gif"
    echo "  - public/万圣节.mp3"
    echo "  - public/过生日.gif"
    echo "  - public/过生日.mp3"
    exit 1
fi
echo "✅ 所有媒体文件已就位"
echo ""

# 清理旧的构建
echo "🧹 清理旧的构建文件..."
rm -rf .next
echo ""

# 启动开发服务器
echo "🚀 正在启动开发服务器..."
echo "⏳ 请等待编译完成，然后在浏览器中访问："
echo ""
echo "   👉 http://localhost:3000"
echo ""
echo "💡 提示：首次启动可能需要 10-20 秒"
echo "🎮 准备好体验万圣节生日祝福了吗？"
echo ""

npm run dev

