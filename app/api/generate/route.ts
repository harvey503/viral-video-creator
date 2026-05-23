import { NextRequest, NextResponse } from 'next/server';

// 视频脚本生成器
function generateScript(topic: string, category: string, template: string): {
  title: string;
  script: string;
  scenes: Array<{ duration: number; description: string; text: string }>;
  hooks: string[];
} {
  // 根据不同模板生成不同风格的脚本
  const templates: Record<string, () => ReturnType<typeof generateScript>> = {
    '爆款探店模板': () => ({
      title: topic,
      script: `【开场悬念 - 3秒】
想知道这家店为什么这么火吗？

【第一幕：店铺外景 - 5秒】
今天来到这家传说中的网红店，门口已经排起了长队...

【第二幕：制作过程 - 8秒】
老板说：我们坚持传统工艺，每一份都是用心制作。

【第三幕：美食特写 - 6秒】
看这个卖相，闻这个香味，我已经迫不及待了！

【第四幕：试吃反应 - 5秒】
第一口下去，哇！真的太惊艳了！

【结尾引导 - 3秒】
地址放评论区了，记得点赞收藏！`,
      scenes: [
        { duration: 3, description: '开场悬念画面', text: '想知道这家店为什么这么火吗？' },
        { duration: 5, description: '店铺外景', text: '传说中的网红店' },
        { duration: 8, description: '制作过程特写', text: '坚持传统工艺' },
        { duration: 6, description: '美食特写', text: '惊艳的美食' },
        { duration: 5, description: '试吃反应', text: '真实反应' },
        { duration: 3, description: '结尾引导', text: '点赞收藏' },
      ],
      hooks: [
        '想知道这家店为什么这么火吗？',
        '排队2小时值不值？',
        '今天带你们揭秘！',
      ],
    }),
    '情感故事模板': () => ({
      title: topic,
      script: `【开场画面 - 4秒】
有些话，我憋了很久想说...

【第一幕：铺垫背景 - 8秒】
故事要从三年前说起，那时候的我天真地以为...

【第二幕：矛盾冲突 - 10秒】
直到那一天，我发现了一切都不对劲...

【第三幕：情绪高潮 - 8秒】
我哭了整整一个晚上，想不通为什么会这样...

【第四幕：转折思考 - 6秒】
但现在回想起来，也许一切都是最好的安排。

【结尾升华 - 4秒】
评论区告诉我，你有过类似的经历吗？`,
      scenes: [
        { duration: 4, description: '情绪开场', text: '有些话想说' },
        { duration: 8, description: '故事背景', text: '三年前' },
        { duration: 10, description: '矛盾冲突', text: '发现真相' },
        { duration: 8, description: '情绪释放', text: '哭泣' },
        { duration: 6, description: '思考转折', text: '释然' },
        { duration: 4, description: '互动引导', text: '评论区见' },
      ],
      hooks: [
        '有些话，我憋了很久想说...',
        '你相信缘分吗？',
        '这个故事，送给每一个受过伤的你',
      ],
    }),
    '知识科普模板': () => ({
      title: topic,
      script: `【开场提问 - 3秒】
你知道吗？90%的人都不知道这个知识！

【第一幕：现象引入 - 6秒】
生活中我们经常遇到这种情况，但很少有人知道背后的原因...

【第二幕：原理解释 - 10秒】
其实原理很简单，让我用最通俗的话来解释...

【第三幕：案例展示 - 8秒】
举个例子你就明白了...

【第四幕：总结要点 - 5秒】
所以记住这几点，以后就不会踩坑了！

【结尾引导 - 3秒】
关注我，每天学一个新知识！`,
      scenes: [
        { duration: 3, description: '开场提问', text: '你知道吗？' },
        { duration: 6, description: '现象引入', text: '常见情况' },
        { duration: 10, description: '原理解释', text: '通俗解释' },
        { duration: 8, description: '案例展示', text: '举例说明' },
        { duration: 5, description: '总结要点', text: '记住这几点' },
        { duration: 3, description: '关注引导', text: '关注我' },
      ],
      hooks: [
        '你知道吗？90%的人都不知道...',
        '一个冷知识改变你的认知',
        '学会这个，受益终身',
      ],
    }),
    '产品测评模板': () => ({
      title: topic,
      script: `【开场 - 3秒】
这款产品到底值不值得买？

【第一幕：外观展示 - 6秒】
先来看看包装和外观，质感还不错...

【第二幕：功能实测 - 12秒】
重点来了，实际使用效果如何？让我们测试一下...

【第三幕：优缺点分析 - 8秒】
用了一周后，总结几个优点和缺点...

【第四幕：购买建议 - 5秒】
适合这几类人群购买...

【结尾 - 3秒】
评论区告诉我你的看法！`,
      scenes: [
        { duration: 3, description: '开场提问', text: '值不值得买？' },
        { duration: 6, description: '外观展示', text: '包装外观' },
        { duration: 12, description: '功能实测', text: '实际效果' },
        { duration: 8, description: '优缺点', text: '总结分析' },
        { duration: 5, description: '购买建议', text: '适合人群' },
        { duration: 3, description: '互动引导', text: '评论区' },
      ],
      hooks: [
        '这款产品到底值不值得买？',
        '用了一周，说说真实感受',
        '别急着下单，先看这个测评',
      ],
    }),
  };

  // 默认模板
  const defaultTemplate = () => ({
    title: topic,
    script: `【开场 - 3秒】
今天给大家分享一个重要的话题...

【主要内容 - 15秒】
关于"${topic}"，有几点我想和大家分享...

【结尾 - 5秒】
希望对大家有帮助，记得点赞收藏！`,
    scenes: [
      { duration: 3, description: '开场', text: '重要话题' },
      { duration: 15, description: '主要内容', text: topic },
      { duration: 5, description: '结尾', text: '点赞收藏' },
    ],
    hooks: [
      '今天给大家分享一个重要的话题',
      '这个话题值得一看',
    ],
  });

  return (templates[template] || defaultTemplate)();
}

// AI 视频生成接口
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic, category, template, style = 'default' } = body;
    
    if (!topic) {
      return NextResponse.json(
        { success: false, error: '缺少选题信息' },
        { status: 400 }
      );
    }
    
    // 生成脚本
    const scriptData = generateScript(topic, category || 'general', template || '爆款探店模板');
    
    // 模拟AI生成延迟
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // 返回生成的数据
    return NextResponse.json({
      success: true,
      data: {
        id: `video_${Date.now()}`,
        ...scriptData,
        metadata: {
          category,
          template,
          style,
          generatedAt: new Date().toISOString(),
          estimatedDuration: scriptData.scenes.reduce((acc, s) => acc + s.duration, 0),
        },
      },
    });
  } catch (error) {
    console.error('Video generation error:', error);
    return NextResponse.json(
      { success: false, error: '视频生成失败' },
      { status: 500 }
    );
  }
}

// 获取生成状态
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const videoId = searchParams.get('id');
  
  if (!videoId) {
    return NextResponse.json(
      { success: false, error: '缺少视频ID' },
      { status: 400 }
    );
  }
  
  // 模拟查询生成状态
  return NextResponse.json({
    success: true,
    data: {
      id: videoId,
      status: 'completed',
      progress: 100,
      downloadUrl: `/api/download?id=${videoId}`,
    },
  });
}