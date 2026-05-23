'use client';

import { useState } from 'react';
import { 
  Sparkles, 
  Video, 
  FileText, 
  Download, 
  Loader2, 
  CheckCircle2,
  PlayCircle,
  Copy,
  TrendingUp,
  Users,
  Edit3,
  Eye,
  RefreshCw,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

// 选题方向数据
const topicCategories = [
  { id: 'food', name: '美食探店', icon: '🍜' },
  { id: 'emotion', name: '情感故事', icon: '💔' },
  { id: 'tech', name: '科技数码', icon: '📱' },
  { id: 'travel', name: '旅行vlog', icon: '✈️' },
  { id: 'finance', name: '财经知识', icon: '💰' },
  { id: 'fitness', name: '健身运动', icon: '💪' },
  { id: 'beauty', name: '美妆护肤', icon: '💄' },
  { id: 'game', name: '游戏解说', icon: '🎮' },
];

// 爆款选题
const viralTopics = [
  { id: 1, title: '这家藏在巷子里的老店，20年来只卖一种面', category: 'food', views: '520万', likes: '38万', reason: '反差感强 + 悬念设置' },
  { id: 2, title: '分手后我才知道，原来他一直都在骗我', category: 'emotion', views: '380万', likes: '28万', reason: '情感共鸣 + 悬念' },
  { id: 3, title: '这个App让我月省2000块', category: 'tech', views: '280万', likes: '22万', reason: '实用价值 + 数据支撑' },
  { id: 4, title: '一个人旅行30天，只花了5000块', category: 'travel', views: '450万', likes: '38万', reason: '低成本攻略' },
  { id: 5, title: '月薪5000，我是如何存下10万的', category: 'finance', views: '680万', likes: '52万', reason: '理财话题' },
  { id: 6, title: '坚持健身100天的变化', category: 'fitness', views: '320万', likes: '26万', reason: '蜕变故事' },
  { id: 7, title: '这些国货真的不输大牌', category: 'beauty', views: '410万', likes: '33万', reason: '性价比测评' },
  { id: 8, title: '玩了这个游戏1000小时', category: 'game', views: '290万', likes: '24万', reason: '游戏心得' },
];

// 模板
const videoTemplates = [
  { id: 1, name: '爆款探店模板', icon: '🏪' },
  { id: 2, name: '情感故事模板', icon: '🎬' },
  { id: 3, name: '知识科普模板', icon: '📚' },
  { id: 4, name: '产品测评模板', icon: '⭐' },
];

// 分镜
interface Scene {
  id: number;
  name: string;
  duration: string;
  script: string;
  imagePrompt: string;
  videoPrompt: string;
  imageUrl?: string;
  videoUrl?: string;
  expanded?: boolean;
  generatingImage?: boolean;
  generatingVideo?: boolean;
}

// 生成分镜
const generateScenes = (topic: string, template: string): Scene[] => {
  const templates: Record<string, Scene[]> = {
    '爆款探店模板': [
      { id: 1, name: '开场悬念', duration: '3秒', script: '想知道这家店为什么这么火吗？', imagePrompt: 'Mysterious restaurant entrance in old alley, warm lighting, cinematic', videoPrompt: 'Slow zoom into restaurant entrance, dramatic lighting, cinematic motion', expanded: false },
      { id: 2, name: '店铺外景', duration: '5秒', script: '今天来到这家传说中的网红店...', imagePrompt: 'Traditional Chinese noodle shop exterior, people queuing, street photography', videoPrompt: 'Pan shot of restaurant exterior and queue, documentary style', expanded: false },
      { id: 3, name: '制作过程', duration: '8秒', script: '老板坚持传统工艺...', imagePrompt: 'Chef making handmade noodles, steam rising, kitchen action shot', videoPrompt: 'Close-up of noodle making process, slow motion steam', expanded: false },
      { id: 4, name: '美食特写', duration: '6秒', script: '看这个卖相，太惊艳了！', imagePrompt: 'Delicious noodle bowl, garnished beautifully, food photography, top view', videoPrompt: 'Food close-up with steam rising, slow push in', expanded: false },
      { id: 5, name: '试吃反应', duration: '5秒', script: '第一口下去，哇！', imagePrompt: 'Person enjoying food, satisfied expression, lifestyle photography', videoPrompt: 'Reaction shot, natural expression, handheld camera', expanded: false },
      { id: 6, name: '结尾引导', duration: '3秒', script: '地址在评论区，点赞收藏！', imagePrompt: 'Happy customer giving thumbs up, warm atmosphere, friendly', videoPrompt: 'Thumbs up gesture, text overlay space, friendly ending', expanded: false },
    ],
    '情感故事模板': [
      { id: 1, name: '情绪开场', duration: '4秒', script: '有些话，我憋了很久想说...', imagePrompt: 'Contemplative person, soft moody lighting, cinematic portrait', videoPrompt: 'Slow close-up, emotional atmosphere, soft movement', expanded: false },
      { id: 2, name: '故事背景', duration: '8秒', script: '故事要从三年前说起...', imagePrompt: 'Two people in coffee shop, warm ambient light, storytelling', videoPrompt: 'Memory flashback style, soft focus transitions', expanded: false },
      { id: 3, name: '矛盾冲突', duration: '10秒', script: '直到那一天，我发现...', imagePrompt: 'Dramatic scene, emotional tension, moody cinematic', videoPrompt: 'Dramatic reveal, tension building, cinematic storytelling', expanded: false },
      { id: 4, name: '情绪高潮', duration: '8秒', script: '我哭了整整一个晚上...', imagePrompt: 'Person in emotional moment, dramatic lighting, portrait', videoPrompt: 'Emotional peak, tears, soft dramatic motion', expanded: false },
      { id: 5, name: '转折思考', duration: '6秒', script: '现在回想起来...', imagePrompt: 'Person at sunset window, contemplative, golden hour', videoPrompt: 'Sunset reflection, peaceful transition, healing', expanded: false },
      { id: 6, name: '互动引导', duration: '4秒', script: '评论区告诉我你的故事', imagePrompt: 'Person looking at camera, inviting expression, warm', videoPrompt: 'Direct address to camera, invitation gesture', expanded: false },
    ],
    '知识科普模板': [
      { id: 1, name: '开场提问', duration: '3秒', script: '90%的人都不知道！', imagePrompt: 'Question marks floating, modern clean background, infographic', videoPrompt: 'Text animation, question marks, engaging intro', expanded: false },
      { id: 2, name: '现象引入', duration: '6秒', script: '生活中我们经常遇到...', imagePrompt: 'Everyday life scene, documentary style, natural lighting', videoPrompt: 'Documentary b-roll, natural movement', expanded: false },
      { id: 3, name: '原理解释', duration: '10秒', script: '其实原理很简单...', imagePrompt: 'Scientific diagram, clean infographic, educational design', videoPrompt: 'Animated infographic, clear explanation', expanded: false },
      { id: 4, name: '案例展示', duration: '8秒', script: '举个例子你就明白了', imagePrompt: 'Real-world example, professional photography, clear', videoPrompt: 'Example demonstration, step by step', expanded: false },
      { id: 5, name: '总结要点', duration: '5秒', script: '记住这几点...', imagePrompt: 'Checklist visualization, clean modern design, key points', videoPrompt: 'Key points animation, summary style', expanded: false },
      { id: 6, name: '关注引导', duration: '3秒', script: '关注我，每天学知识', imagePrompt: 'Friendly presenter pointing, professional studio, educator', videoPrompt: 'Subscribe call-to-action, friendly ending', expanded: false },
    ],
    '产品测评模板': [
      { id: 1, name: '开场提问', duration: '3秒', script: '这款产品值不值得买？', imagePrompt: 'Product mystery reveal, dramatic lighting, unboxing', videoPrompt: 'Product mystery reveal, dramatic zoom', expanded: false },
      { id: 2, name: '外观展示', duration: '6秒', script: '先看包装和外观...', imagePrompt: 'Product on white background, studio lighting, product photography', videoPrompt: '360 product rotation, professional showcase', expanded: false },
      { id: 3, name: '功能实测', duration: '12秒', script: '实际效果如何？', imagePrompt: 'Product in use, lifestyle photography, authentic', videoPrompt: 'Product demonstration, hands-on testing', expanded: false },
      { id: 4, name: '优缺点分析', duration: '8秒', script: '总结优点和缺点...', imagePrompt: 'Comparison visualization, infographic style, pros and cons', videoPrompt: 'Split screen comparison, analysis style', expanded: false },
      { id: 5, name: '购买建议', duration: '5秒', script: '适合这些人购买...', imagePrompt: 'Target audience representation, lifestyle, recommendation', videoPrompt: 'Final recommendation, who should buy', expanded: false },
      { id: 6, name: '互动引导', duration: '3秒', script: '评论区告诉我', imagePrompt: 'Engaging expression, social media style, inviting', videoPrompt: 'Call to comment, engaging ending', expanded: false },
    ],
  };
  return templates[template] || templates['爆款探店模板'];
};

export default function Home() {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<typeof viralTopics[0] | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<typeof videoTemplates[0] | null>(null);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStep, setCurrentStep] = useState('');
  const [generatedVideo, setGeneratedVideo] = useState<any>(null);

  const stepTitles = ['选择选题', '选择爆款', '选择模板', '分镜确认', '生成视频', '预览下载'];

  // 选择
  const handleCategorySelect = (id: string) => { setSelectedCategory(id); setStep(2); };
  const handleTopicSelect = (topic: typeof viralTopics[0]) => { setSelectedTopic(topic); setStep(3); };
  const handleTemplateSelect = (template: typeof videoTemplates[0]) => {
    setSelectedTemplate(template);
    setScenes(generateScenes(selectedTopic?.title || '', template.name));
    setStep(4);
  };

  // 展开/折叠分镜
  const toggleScene = (id: number) => {
    setScenes(scenes.map(s => s.id === id ? { ...s, expanded: !s.expanded } : s));
  };

  // 更新提示词
  const updatePrompt = (id: number, field: 'imagePrompt' | 'videoPrompt', value: string) => {
    setScenes(scenes.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  // 更新脚本
  const updateScript = (id: number, value: string) => {
    setScenes(scenes.map(s => s.id === id ? { ...s, script: value } : s));
  };

  // 生成视频
  const handleGenerate = async () => {
    setStep(5);
    setIsGenerating(true);
    const updatedScenes = [...scenes];

    try {
      // Step 1: 生成图片
      setCurrentStep('正在生成分镜图片...');
      for (let i = 0; i < updatedScenes.length; i++) {
        const scene = updatedScenes[i];
        setScenes(prev => prev.map(s => s.id === scene.id ? { ...s, generatingImage: true } : s));
        
        try {
          const res = await fetch('/api/scene-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sceneId: scene.id, sceneName: scene.name, imagePrompt: scene.imagePrompt }),
          });
          const data = await res.json();
          if (data.success) {
            updatedScenes[i] = { ...updatedScenes[i], imageUrl: data.data.imageUrl };
            setScenes(prev => prev.map(s => s.id === scene.id ? { ...s, imageUrl: data.data.imageUrl, generatingImage: false } : s));
          }
        } catch (e) {
          console.error('Image error:', e);
        }
      }

      // Step 2: 生成视频
      setCurrentStep('正在生成分镜视频...');
      for (let i = 0; i < updatedScenes.length; i++) {
        const scene = updatedScenes[i];
        if (!scene.imageUrl) continue;
        
        setScenes(prev => prev.map(s => s.id === scene.id ? { ...s, generatingVideo: true } : s));
        
        try {
          const res = await fetch('/api/scene-video', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sceneId: scene.id,
              sceneName: scene.name,
              imageUrl: scene.imageUrl,
              videoPrompt: scene.videoPrompt,
              duration: parseInt(scene.duration),
            }),
          });
          const data = await res.json();
          if (data.success) {
            updatedScenes[i] = { ...updatedScenes[i], videoUrl: data.data.videoUrl };
            setScenes(prev => prev.map(s => s.id === scene.id ? { ...s, videoUrl: data.data.videoUrl, generatingVideo: false } : s));
          }
        } catch (e) {
          console.error('Video error:', e);
        }
      }

      // Step 3: 合并视频
      setCurrentStep('正在合成完整视频...');
      const videosWithUrl = updatedScenes.filter(s => s.videoUrl);
      if (videosWithUrl.length > 0) {
        try {
          const res = await fetch('/api/video-merge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              sceneVideos: videosWithUrl.map(s => ({ sceneId: s.id, videoUrl: s.videoUrl, duration: s.duration })),
              title: selectedTopic?.title,
            }),
          });
          const data = await res.json();
          if (data.success) {
            setGeneratedVideo(data.data);
          }
        } catch (e) {
          console.error('Merge error:', e);
        }
      }

      setStep(6);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedCategory(null);
    setSelectedTopic(null);
    setSelectedTemplate(null);
    setScenes([]);
    setGeneratedVideo(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent mb-2">爆款视频创作系统</h1>
        <p className="text-gray-400 mb-8">从选题到成片，AI全流程自动化</p>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {stepTitles.map((t, i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step > i ? 'bg-green-500' : step === i + 1 ? 'bg-blue-500' : 'bg-gray-700'}`}>{step > i ? '✓' : i + 1}</div>
              {i < 5 && <div className={`w-8 h-1 ${step > i + 1 ? 'bg-green-500' : 'bg-gray-700'}`} />}
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-sm mb-8">{stepTitles[step - 1]}</p>

        {/* Step 1 */}
        {step === 1 && (
          <div>
            <h2 className="text-xl mb-4">选择选题方向 🎯</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {topicCategories.map(c => (
                <button key={c.id} onClick={() => handleCategorySelect(c.id)} className="p-6 rounded-xl bg-gray-800/50 hover:bg-gray-700 transition text-center">
                  <div className="text-4xl mb-2">{c.icon}</div>
                  <div>{c.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div>
            <div className="flex justify-between mb-4">
              <h2 className="text-xl">AI推荐爆款选题 ✨</h2>
              <button onClick={() => setStep(1)} className="text-gray-400">← 返回</button>
            </div>
            <div className="space-y-3">
              {viralTopics.filter(t => t.category === selectedCategory).map(t => (
                <button key={t.id} onClick={() => handleTopicSelect(t)} className="w-full p-4 rounded-xl bg-gray-800/50 hover:bg-gray-700 text-left flex justify-between items-center">
                  <div>
                    <div className="font-medium">{t.title}</div>
                    <div className="text-sm text-gray-400">{t.reason}</div>
                  </div>
                  <div className="text-green-400">{t.views}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div>
            <div className="flex justify-between mb-4">
              <h2 className="text-xl">选择视频模板 🎬</h2>
              <button onClick={() => setStep(2)} className="text-gray-400">← 返回</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {videoTemplates.map(t => (
                <button key={t.id} onClick={() => handleTemplateSelect(t)} className="p-6 rounded-xl bg-gray-800/50 hover:bg-gray-700 text-center">
                  <div className="text-4xl mb-2">{t.icon}</div>
                  <div>{t.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: 分镜确认 */}
        {step === 4 && scenes.length > 0 && (
          <div>
            <div className="flex justify-between mb-4">
              <h2 className="text-xl">分镜确认 ✏️</h2>
              <button onClick={() => setStep(3)} className="text-gray-400">← 返回</button>
            </div>
            
            <div className="p-3 rounded-lg bg-gray-800/50 mb-4">
              <div className="text-sm text-gray-400">选题</div>
              <div>{selectedTopic?.title}</div>
            </div>

            <div className="space-y-3">
              {scenes.map((scene, i) => (
                <div key={scene.id} className="rounded-xl bg-gray-800/50 overflow-hidden">
                  {/* 分镜头部 */}
                  <button onClick={() => toggleScene(scene.id)} className="w-full p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">{i + 1}</span>
                      <div className="text-left">
                        <div className="font-medium">{scene.name}</div>
                        <div className="text-sm text-gray-400">{scene.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {scene.imageUrl && <span className="text-green-400 text-sm">✓ 图片</span>}
                      {scene.videoUrl && <span className="text-green-400 text-sm">✓ 视频</span>}
                      {scene.expanded ? <ChevronUp /> : <ChevronDown />}
                    </div>
                  </button>

                  {/* 展开内容 */}
                  {scene.expanded && (
                    <div className="p-4 border-t border-gray-700 space-y-4">
                      {/* 脚本 */}
                      <div>
                        <label className="text-sm text-gray-400">脚本</label>
                        <textarea
                          value={scene.script}
                          onChange={(e) => updateScript(scene.id, e.target.value)}
                          className="w-full mt-1 p-3 rounded-lg bg-gray-900 border border-gray-700 resize-none"
                          rows={2}
                        />
                      </div>

                      {/* 图片提示词 */}
                      <div>
                        <label className="text-sm text-gray-400 flex items-center gap-1"><ImageIcon size={14} /> 图片提示词</label>
                        <textarea
                          value={scene.imagePrompt}
                          onChange={(e) => updatePrompt(scene.id, 'imagePrompt', e.target.value)}
                          className="w-full mt-1 p-3 rounded-lg bg-gray-900 border border-gray-700 resize-none font-mono text-sm"
                          rows={2}
                        />
                      </div>

                      {/* 视频提示词 */}
                      <div>
                        <label className="text-sm text-gray-400 flex items-center gap-1"><Video size={14} /> 视频提示词</label>
                        <textarea
                          value={scene.videoPrompt}
                          onChange={(e) => updatePrompt(scene.id, 'videoPrompt', e.target.value)}
                          className="w-full mt-1 p-3 rounded-lg bg-gray-900 border border-gray-700 resize-none font-mono text-sm"
                          rows={2}
                        />
                      </div>

                      {/* 预览 */}
                      {scene.imageUrl && (
                        <div>
                          <div className="text-sm text-gray-400 mb-2">生成的图片</div>
                          <img src={scene.imageUrl} alt="" className="w-full max-w-md rounded-lg" />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button onClick={handleGenerate} className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-orange-500 font-medium">
              确认分镜，生成视频
            </button>
          </div>
        )}

        {/* Step 5: 生成中 */}
        {step === 5 && (
          <div className="text-center py-20">
            <Loader2 className="w-16 h-16 mx-auto mb-4 animate-spin text-blue-400" />
            <h2 className="text-xl">{currentStep}</h2>
            <div className="mt-8 max-w-md mx-auto space-y-2">
              {scenes.map((s, i) => (
                <div key={s.id} className={`p-3 rounded-lg ${s.videoUrl ? 'bg-green-900/30' : s.imageUrl ? 'bg-blue-900/30' : 'bg-gray-800'}`}>
                  <div className="flex justify-between">
                    <span>{i + 1}. {s.name}</span>
                    <span className="text-sm">
                      {s.videoUrl ? '✓ 视频' : s.imageUrl ? '✓ 图片' : s.generatingImage || s.generatingVideo ? '⏳' : '等待中'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 6: 完成 */}
        {step === 6 && generatedVideo && (
          <div>
            <div className="flex justify-between mb-4">
              <h2 className="text-xl text-green-400">✓ 视频生成完成！</h2>
              <button onClick={handleReset} className="px-4 py-2 rounded-lg bg-gray-700">重新创作</button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="aspect-video bg-gray-800 rounded-xl flex items-center justify-center mb-4">
                  <PlayCircle className="w-16 h-16 text-gray-500" />
                </div>
                <button className="w-full py-3 rounded-xl bg-green-500 font-medium flex items-center justify-center gap-2">
                  <Download size={20} /> 下载视频
                </button>
              </div>

              <div className="p-4 rounded-xl bg-gray-800/50">
                <h3 className="font-medium mb-3">分镜列表</h3>
                <div className="space-y-2 max-h-64 overflow-auto">
                  {scenes.map((s, i) => (
                    <div key={s.id} className="p-2 rounded bg-gray-900/50 text-sm">
                      <div className="font-medium">{i + 1}. {s.name}</div>
                      <div className="text-gray-400">{s.script}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}