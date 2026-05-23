import { NextRequest, NextResponse } from 'next/server';

// 智能字幕生成器
interface SubtitleSegment {
  id: number;
  startTime: number;
  endTime: number;
  text: string;
  emphasis?: boolean;
}

// 根据脚本生成字幕
function generateSubtitles(script: string): {
  segments: SubtitleSegment[];
  fullText: string;
  wordCount: number;
  estimatedDuration: number;
} {
  // 按段落分割
  const paragraphs = script
    .split('\n')
    .filter(p => p.trim() && !p.startsWith('【'))
    .map(p => p.trim());
  
  const segments: SubtitleSegment[] = [];
  let currentTime = 0;
  let segmentId = 1;
  
  paragraphs.forEach(paragraph => {
    // 按句子分割
    const sentences = paragraph.split(/[。！？，、]/).filter(s => s.trim());
    
    sentences.forEach(sentence => {
      const text = sentence.trim();
      if (!text) return;
      
      // 根据字数估算时长（平均每秒3-4字）
      const charCount = text.length;
      const duration = Math.max(1.5, charCount / 3.5);
      
      segments.push({
        id: segmentId++,
        startTime: Math.round(currentTime * 10) / 10,
        endTime: Math.round((currentTime + duration) * 10) / 10,
        text,
        emphasis: text.includes('！') || text.includes('？') || text.length < 10,
      });
      
      currentTime += duration + 0.3; // 添加停顿
    });
  });
  
  const fullText = segments.map(s => s.text).join('');
  
  return {
    segments,
    fullText,
    wordCount: fullText.length,
    estimatedDuration: Math.round(currentTime),
  };
}

// 配音选项
const voiceOptions = [
  { id: 'xiaoyun', name: '小云', gender: 'female', style: '甜美自然', language: 'zh-CN' },
  { id: 'xiaogang', name: '小刚', gender: 'male', style: '稳重磁性', language: 'zh-CN' },
  { id: 'ruoxi', name: '若希', gender: 'female', style: '温柔亲切', language: 'zh-CN' },
  { id: 'siqi', name: '思琪', gender: 'female', style: '活泼可爱', language: 'zh-CN' },
  { id: 'zhenzhen', name: '甄甄', gender: 'female', style: '知性优雅', language: 'zh-CN' },
  { id: 'xiaobei', name: '小贝', gender: 'male', style: '阳光活力', language: 'zh-CN' },
];

// GET 获取配音选项
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  
  if (action === 'voices') {
    return NextResponse.json({
      success: true,
      data: voiceOptions,
    });
  }
  
  return NextResponse.json({
    success: true,
    message: '字幕生成API',
    endpoints: {
      'GET ?action=voices': '获取配音选项',
      'POST': '生成字幕',
    },
  });
}

// POST 生成字幕
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { script, videoId, voiceId = 'xiaoyun' } = body;
    
    if (!script) {
      return NextResponse.json(
        { success: false, error: '缺少脚本内容' },
        { status: 400 }
      );
    }
    
    // 生成字幕
    const subtitleData = generateSubtitles(script);
    
    // 查找配音选项
    const voice = voiceOptions.find(v => v.id === voiceId) || voiceOptions[0];
    
    // 生成SRT格式字幕
    const srtContent = subtitleData.segments.map((seg, index) => {
      const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = Math.floor(seconds % 60);
        const ms = Math.round((seconds % 1) * 1000);
        return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
      };
      
      return `${index + 1}
${formatTime(seg.startTime)} --> ${formatTime(seg.endTime)}
${seg.text}`;
    }).join('\n\n');
    
    return NextResponse.json({
      success: true,
      data: {
        id: `subtitle_${Date.now()}`,
        videoId,
        ...subtitleData,
        voice,
        formats: {
          srt: srtContent,
          json: subtitleData.segments,
          vtt: `WEBVTT\n\n${srtContent}`,
        },
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Subtitle generation error:', error);
    return NextResponse.json(
      { success: false, error: '字幕生成失败' },
      { status: 500 }
    );
  }
}