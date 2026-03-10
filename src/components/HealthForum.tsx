import { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

export default function HealthForum({ onBack }: { onBack: () => void }) {
  const [question, setQuestion] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    if (!question) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `你是一位专业的健康顾问，请针对以下老年人的健康问题给出亲切、科学、易懂的建议。并在建议最后，根据用户的问题，提出 2-3 个具体的后续追问，以便更好地了解情况。问题：${question}`,
      });
      if (response.text) {
        setAdvice(response.text);
      }
    } catch (error) {
      console.error(error);
      alert('AI 生成建议失败，请稍后再试。');
    } finally {
      setLoading(false);
    }
  };

  const ADVICE_TOPICS = [
    { title: "户外运动", content: "建议每天早晨进行30分钟的散步或太极拳，注意避开高温和严寒时段，穿舒适的运动鞋。" },
    { title: "生活习惯", content: "保持规律作息，每天保证7-8小时睡眠，多喝温水，少吃油腻和过咸的食物，注意口腔卫生。" },
    { title: "养生秘诀", content: "多吃新鲜蔬菜水果，保持心情愉悦，适当进行书法、棋牌等社交活动，定期进行健康体检。" }
  ];

  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-sky-100 via-amber-50 to-rose-100">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg p-16 rounded-[3rem] flex flex-col gap-12 shadow-2xl">
        <div className="flex justify-between items-center">
          <h2 className="text-7xl font-extrabold text-zinc-950">健康生活建议 🩺</h2>
          <button onClick={onBack} className="text-4xl text-zinc-900 hover:text-zinc-950 font-extrabold bg-zinc-200 px-12 py-8 rounded-[2rem]">← 返回首页</button>
        </div>

        <div className="p-12 bg-white/90 rounded-[3rem] space-y-8 shadow-inner">
          <h3 className="font-extrabold text-5xl text-zinc-950">AI 健康咨询 🤖</h3>
          <input 
            type="text" 
            placeholder="有什么健康问题想问问 AI 吗？" 
            value={question} 
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl"
          />
          <button 
            onClick={handleGetAdvice}
            className="px-12 py-8 bg-emerald-600 text-white rounded-[2rem] text-4xl font-extrabold hover:bg-emerald-700 transition"
            disabled={loading}
          >
            {loading ? 'AI 正在构思...' : '获取 AI 建议'}
          </button>
          {advice && (
            <div className="p-10 bg-emerald-50 rounded-[2rem] text-3xl text-emerald-950 font-bold">
              <p className="font-extrabold mb-4">AI 建议：</p>
              {advice}
            </div>
          )}
        </div>

        <div className="space-y-10">
          {ADVICE_TOPICS.map((topic, index) => (
            <div key={index} className="p-12 bg-white/80 rounded-[2rem] shadow-inner">
              <h3 className="font-extrabold text-5xl mb-6 text-zinc-950">{topic.title}</h3>
              <p className="text-zinc-900 text-4xl leading-relaxed">{topic.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
