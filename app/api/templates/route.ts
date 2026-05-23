import { NextRequest, NextResponse } from 'next/server';

// 视频模板数据
const videoTemplates = [
  {
    id: 1,
    name: '爆款探店模板',
    thumbnail: '🏪',
    category: 'food',
    style: '快节奏剪辑 + 字幕强调',
    description: '适合美食探店类视频，突出店铺特色和美食诱惑',
    features: ['快速转场', '美食特写', '情绪渲染', '引导互动'],
    duration: '30-60秒',
    scenes: [
      { type: 'hook', duration: 3, description: '开场悬念' },
      { type: 'exterior', duration: 5, description: '店铺外景' },
      { type: 'process', duration: 8, description: '制作过程' },
      { type: 'food', duration: 6, description: '美食特写' },
      { type: 'reaction', duration: 5, description: '试吃反应' },
      { type: 'cta', duration: 3, description: '引导互动' },
    ],
    music: '节奏感强、欢快的背景音乐',
    popular: true,
  },
  {
    id: 2,
    name: '情感故事模板',
    thumbnail: '🎬',
    category: 'emotion',
    style: '慢镜头 + 配乐渲染',
    description: '适合情感类视频，渲染情绪引发共鸣',
    features: ['慢镜头', '情绪渲染', '故事叙述', '互动引导'],
    duration: '45-90秒',
    scenes: [
      { type: 'hook', duration: 4, description: '情绪开场' },
      { type: 'context', duration: 8, description: '故事背景' },
      { type: 'conflict', duration: 10, description: '矛盾冲突' },
      { type: 'emotion', duration: 8, description: '情绪高潮' },
      { type: 'resolve', duration: 6, description: '转折思考' },
      { type: 'cta', duration: 4, description: '互动引导' },
    ],
    music: '情感渲染、慢节奏配乐',
    popular: true,
  },
  {
    id: 3,
    name: '知识科普模板',
    thumbnail: '📚',
    category: 'tech',
    style: '动画演示 + 重点标注',
    description: '适合科普类视频，清晰传递知识点',
    features: ['动画演示', '重点标注', '案例展示', '总结归纳'],
    duration: '60-120秒',
    scenes: [
      { type: 'hook', duration: 3, description: '提问开场' },
      { type: 'intro', duration: 6, description: '现象引入' },
      { type: 'explain', duration: 10, description: '原理解释' },
      { type: 'example', duration: 8, description: '案例展示' },
      { type: 'summary', duration: 5, description: '总结要点' },
      { type: 'cta', duration: 3, description: '关注引导' },
    ],
    music: '轻松明快、知识感配乐',
    popular: true,
  },
  {
    id: 4,
    name: '产品测评模板',
    thumbnail: '⭐',
    category: 'tech',
    style: '对比展示 + 优缺点分析',
    description: '适合产品测评类视频，客观公正呈现',
    features: ['产品展示', '功能实测', '优缺点分析', '购买建议'],
    duration: '60-180秒',
    scenes: [
      { type: 'hook', duration: 3, description: '开场提问' },
      { type: 'unboxing', duration: 6, description: '外观展示' },
      { type: 'test', duration: 12, description: '功能实测' },
      { type: 'analysis', duration: 8, description: '优缺点分析' },
      { type: 'recommend', duration: 5, description: '购买建议' },
      { type: 'cta', duration: 3, description: '互动引导' },
    ],
    music: '科技感、专业配乐',
    popular: false,
  },
  {
    id: 5,
    name: '旅行vlog模板',
    thumbnail: '✈️',
    category: 'travel',
    style: '风景展示 + 体验分享',
    description: '适合旅行类视频，展现旅途精彩',
    features: ['风景展示', '体验分享', '攻略干货', '互动引导'],
    duration: '60-180秒',
    scenes: [
      { type: 'hook', duration: 3, description: '目的地开场' },
      { type: 'journey', duration: 8, description: '旅途过程' },
      { type: 'highlight', duration: 10, description: '精彩瞬间' },
      { type: 'tips', duration: 6, description: '实用攻略' },
      { type: 'summary', duration: 5, description: '总结推荐' },
      { type: 'cta', duration: 3, description: '互动引导' },
    ],
    music: '轻快、旅行感配乐',
    popular: true,
  },
  {
    id: 6,
    name: '健身打卡模板',
    thumbnail: '💪',
    category: 'fitness',
    style: '动作展示 + 数据记录',
    description: '适合健身类视频，记录进步激励他人',
    features: ['动作演示', '数据记录', '前后对比', '鼓励激励'],
    duration: '30-60秒',
    scenes: [
      { type: 'hook', duration: 3, description: '目标开场' },
      { type: 'warmup', duration: 5, description: '热身准备' },
      { type: 'workout', duration: 10, description: '训练展示' },
      { type: 'result', duration: 6, description: '成果展示' },
      { type: 'cta', duration: 3, description: '打卡互动' },
    ],
    music: '动感、激励配乐',
    popular: false,
  },
];

// GET 获取模板列表
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const popular = searchParams.get('popular');
  
  let filteredTemplates = [...videoTemplates];
  
  // 按分类过滤
  if (category) {
    filteredTemplates = filteredTemplates.filter(t => t.category === category);
  }
  
  // 只返回热门模板
  if (popular === 'true') {
    filteredTemplates = filteredTemplates.filter(t => t.popular);
  }
  
  return NextResponse.json({
    success: true,
    data: filteredTemplates,
    total: filteredTemplates.length,
  });
}

// POST 根据选题推荐模板
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { category, topic } = body;
    
    // 根据分类推荐最合适的模板
    let recommendedTemplates = videoTemplates.filter(t => t.category === category);
    
    // 如果该分类没有模板，返回热门模板
    if (recommendedTemplates.length === 0) {
      recommendedTemplates = videoTemplates.filter(t => t.popular);
    }
    
    return NextResponse.json({
      success: true,
      data: recommendedTemplates,
      recommendation: recommendedTemplates[0] || videoTemplates[0],
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: '模板推荐失败' },
      { status: 500 }
    );
  }
}