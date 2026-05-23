#!/bin/bash
# 爆款视频创作系统启动脚本

echo "🚀 启动爆款视频创作系统..."

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 请先安装 Node.js"
    exit 1
fi

# 进入项目目录
cd "$(dirname "$0")"

# 检查是否已安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
fi

# 启动开发服务器
echo "🌟 启动开发服务器..."
echo "📱 访问地址: http://localhost:3000"
npm run dev