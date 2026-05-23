# 爆款视频创作系统 MVP

一键生成爆款短视频的 AI 工具，从选题到成片全流程自动化。

## 功能特性

### ✅ MVP 核心功能

| 功能 | 描述 | 状态 |
|------|------|------|
| 爆款选题库 | 基于数据分析推荐爆款选题 | ✅ 已实现 |
| 一键视频生成 | 输入选题→AI生成完整视频脚本 | ✅ 已实现 |
| 爆款模板库 | 热门视频模板一键套用 | ✅ 已实现 |
| 智能字幕 | AI自动生成字幕+配音选项 | ✅ 已实现 |

## 技术栈

- **前端**: Next.js 14 + React 18 + Tailwind CSS
- **后端**: Next.js API Routes
- **UI**: Framer Motion + Lucide Icons
- **部署**: Vercel (推荐)

## 项目结构

```
viral-video-creator/
├── app/
│   ├── page.tsx          # 主页面
│   ├── layout.tsx        # 布局
│   ├── globals.css       # 全局样式
│   └── api/
│       ├── topics/       # 爆款选题 API
│       ├── generate/     # 视频生成 API
│       ├── templates/    # 模板库 API
│       └── subtitle/     # 字幕生成 API
├── components/           # 可复用组件
├── lib/                  # 工具函数
├── package.json
├── tailwind.config.ts
└── README.md
```

## 快速开始

### 1. 安装依赖

```bash
cd viral-video-creator
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

### 3. 访问应用

打开浏览器访问 http://localhost:3000

## 使用流程

1. **选择选题方向** - 选择美食探店、情感故事等分类
2. **选择爆款选题** - AI推荐热门选题
3. **选择视频模板** - 选择适合的视频模板
4. **生成视频** - AI自动生成视频脚本、分镜、字幕
5. **预览下载** - 预览效果并下载

## API 文档

### 选题 API

```
GET  /api/topics?category=food  # 获取指定分类的选题
POST /api/topics                # 搜索选题
```

### 视频生成 API

```
POST /api/generate
Body: { topic, category, template }
```

### 模板 API

```
GET  /api/templates              # 获取所有模板
GET  /api/templates?category=food # 按分类获取
POST /api/templates              # 获取推荐模板
```

### 字幕 API

```
GET  /api/subtitle?action=voices # 获取配音选项
POST /api/subtitle               # 生成字幕
```

## 扩展开发

### 接入真实 AI 能力

1. **视频生成**: 接入可灵AI / Runway API
2. **脚本生成**: 接入 Claude / GPT-4 API
3. **语音合成**: 接入阿里云语音 / Azure TTS API
4. **数据分析**: 接入数据平台获取真实爆款数据

### 环境变量配置

创建 `.env.local` 文件：

```env
# AI 模型 API
ANTHROPIC_API_KEY=your_claude_key
OPENAI_API_KEY=your_openai_key

# 视频生成 API
KLING_API_KEY=your_kling_key
RUNWAY_API_KEY=your_runway_key

# 语音合成 API
ALIBABA_TTS_APPKEY=your_appkey
ALIBABA_ACCESS_KEY_ID=your_key_id
ALIBABA_ACCESS_KEY_SECRET=your_key_secret
```

## 部署

### Vercel 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

## 许可证

MIT License