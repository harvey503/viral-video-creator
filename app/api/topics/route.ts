import { NextRequest, NextResponse } from 'next/server';

// 爆款选题数据（实际项目中应从数据库或AI获取）
const viralTopicsData: Record<string, Array<{
  id: number;
  title: string;
  category: string;
  views: string;
  likes: string;
  engagement: string;
  reason: string;
  keywords: string[];
}>> = {
  food: [
    {
      id: 1,
      title: '这家藏在巷子里的老店，20年来只卖一种面',
      category: 'food',
      views: '520万',
      likes: '38万',
      engagement: '12.5%',
      reason: '反差感强 + 悬念设置 + 真实探店',
      keywords: ['老店', '巷子', '招牌', '排队'],
    },
    {
      id: 2,
      title: '人均30块吃遍整个夜市！学生党必看攻略',
      category: 'food',
      views: '380万',
      likes: '28万',
      engagement: '15.2%',
      reason: '省钱攻略 + 学生党 + 实用价值',
      keywords: ['夜市', '便宜', '学生党', '攻略'],
    },
    {
      id: 3,
      title: '第一次尝试网红店，结果让我大失所望...',
      category: 'food',
      views: '290万',
      likes: '22万',
      engagement: '18.5%',
      reason: '反差预期 + 真实测评 + 争议话题',
      keywords: ['网红店', '测评', '失望', '踩雷'],
    },
  ],
  emotion: [
    {
      id: 4,
      title: '分手后我才知道，原来他一直都在骗我',
      category: 'emotion',
      views: '380万',
      likes: '28万',
      engagement: '15.2%',
      reason: '情感共鸣 + 悬念 + 真实故事',
      keywords: ['分手', '欺骗', '真相', '感情'],
    },
    {
      id: 5,
      title: '结婚3年，我终于决定放下了',
      category: 'emotion',
      views: '420万',
      likes: '35万',
      engagement: '16.8%',
      reason: '婚姻话题 + 情感释放 + 共鸣强',
      keywords: ['婚姻', '放下', '决定', '感情'],
    },
  ],
  tech: [
    {
      id: 6,
      title: '这个App让我月省2000块，打工人都应该知道',
      category: 'tech',
      views: '280万',
      likes: '22万',
      engagement: '18.5%',
      reason: '实用价值 + 数据支撑 + 亲身经历',
      keywords: ['App', '省钱', '打工人', '推荐'],
    },
    {
      id: 7,
      title: '花3000买的教训：这些电子产品千万别买',
      category: 'tech',
      views: '350万',
      likes: '29万',
      engagement: '14.2%',
      reason: '避坑指南 + 真实经历 + 实用价值',
      keywords: ['避坑', '电子产品', '教训', '推荐'],
    },
  ],
  travel: [
    {
      id: 8,
      title: '一个人旅行30天，只花了5000块',
      category: 'travel',
      views: '450万',
      likes: '38万',
      engagement: '17.5%',
      reason: '低成本 + 独自旅行 + 攻略价值',
      keywords: ['独自旅行', '省钱', '攻略', '背包客'],
    },
  ],
  finance: [
    {
      id: 9,
      title: '月薪5000，我是如何存下10万的',
      category: 'finance',
      views: '680万',
      likes: '52万',
      engagement: '19.2%',
      reason: '理财话题 + 数据真实 + 可复制',
      keywords: ['存钱', '理财', '月薪', '方法'],
    },
  ],
  fitness: [
    {
      id: 10,
      title: '坚持健身100天，我的身体发生了这些变化',
      category: 'fitness',
      views: '320万',
      likes: '26万',
      engagement: '13.8%',
      reason: '蜕变故事 + 对比强烈 + 可借鉴',
      keywords: ['健身', '变化', '坚持', '减肥'],
    },
  ],
  beauty: [
    {
      id: 11,
      title: '平价替代大揭秘！这些国货真的不输大牌',
      category: 'beauty',
      views: '410万',
      likes: '33万',
      engagement: '16.5%',
      reason: '性价比 + 国货支持 + 对比测评',
      keywords: ['平价', '国货', '替代', '测评'],
    },
  ],
  game: [
    {
      id: 12,
      title: '玩了这个游戏1000小时，我终于悟了',
      category: 'game',
      views: '290万',
      likes: '24万',
      engagement: '12.8%',
      reason: '游戏心得 + 技巧分享 + 垂直领域',
      keywords: ['游戏', '技巧', '心得', '攻略'],
    },
  ],
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  
  if (category && viralTopicsData[category]) {
    return NextResponse.json({
      success: true,
      data: viralTopicsData[category],
    });
  }
  
  // 返回所有选题
  const allTopics = Object.values(viralTopicsData).flat();
  return NextResponse.json({
    success: true,
    data: allTopics,
    categories: Object.keys(viralTopicsData),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { category, keywords, limit = 5 } = body;
    
    // 如果指定了分类，返回该分类的选题
    if (category && viralTopicsData[category]) {
      return NextResponse.json({
        success: true,
        data: viralTopicsData[category].slice(0, limit),
      });
    }
    
    // 如果提供了关键词，进行匹配（简化版）
    if (keywords && Array.isArray(keywords)) {
      const allTopics = Object.values(viralTopicsData).flat();
      const matched = allTopics.filter(topic => 
        keywords.some((kw: string) => 
          topic.keywords.some(tk => tk.includes(kw) || kw.includes(tk))
        )
      );
      return NextResponse.json({
        success: true,
        data: matched.slice(0, limit),
      });
    }
    
    // 返回热门选题
    const allTopics = Object.values(viralTopicsData).flat();
    const sortedByViews = allTopics.sort((a, b) => 
      parseFloat(b.views) - parseFloat(a.views)
    );
    
    return NextResponse.json({
      success: true,
      data: sortedByViews.slice(0, limit),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Invalid request' },
      { status: 400 }
    );
  }
}