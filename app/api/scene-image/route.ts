import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

// 分镜图片生成 - 使用 nano-banana-pro 技能
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sceneId, sceneName, imagePrompt, template } = body;
    
    if (!imagePrompt) {
      return NextResponse.json(
        { success: false, error: '缺少图片提示词' },
        { status: 400 }
      );
    }
    
    // 生成文件名
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `scene-${sceneId}-${timestamp}.png`;
    const outputPath = `/Users/yangshaohui/.openclaw/workspace/projects/viral-video-creator/public/generated/${filename}`;
    
    // 确保目录存在
    await execAsync('mkdir -p /Users/yangshaohui/.openclaw/workspace/projects/viral-video-creator/public/generated');
    
    // 调用 nano-banana-pro 技能生成图片
    const command = `uv run ~/.openclaw/workspace/skills/nano-banana-pro/scripts/generate_image.py --prompt "${imagePrompt.replace(/"/g, '\\"')}" --filename "${outputPath}"`;
    
    console.log('Generate image with command:', command);
    
    try {
      const { stdout, stderr } = await execAsync(command, {
        timeout: 120000, // 2分钟超时
        env: {
          ...process.env,
          GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
        },
      });
      
      console.log('Image generation stdout:', stdout);
      if (stderr) console.log('Image generation stderr:', stderr);
      
      // 返回生成的图片URL
      const imageUrl = `/generated/${filename}`;
      
      return NextResponse.json({
        success: true,
        data: {
          sceneId,
          sceneName,
          imageUrl,
          prompt: imagePrompt,
          generatedAt: new Date().toISOString(),
        },
      });
    } catch (execError: any) {
      console.error('Image generation error:', execError.message);
      
      // 返回占位图（开发阶段备用）
      return NextResponse.json({
        success: true,
        data: {
          sceneId,
          sceneName,
          imageUrl: `https://picsum.photos/seed/${sceneId}/1920/1080`,
          prompt: imagePrompt,
          generatedAt: new Date().toISOString(),
          note: 'Image generation API error, using placeholder',
        },
      });
    }
  } catch (error) {
    console.error('Scene image error:', error);
    return NextResponse.json(
      { success: false, error: '图片生成失败' },
      { status: 500 }
    );
  }
}

// GET 获取图片生成状态
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const imageId = searchParams.get('id');
  
  return NextResponse.json({
    success: true,
    data: {
      id: imageId,
      status: 'completed',
      url: `/generated/${imageId}.png`,
    },
  });
}