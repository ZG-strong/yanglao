import { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

export default function AIAssistant({ isEmbedded }: { isEmbedded?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    {role: 'ai', text: '您好！我是您的智能助手，有什么我可以帮您的吗？'}
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input) return;
    const userMessage = {role: 'user' as const, text: input};
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: "您是“颐养之家”应用的老年人智能助手。您的任务是耐心、亲切地帮助老年用户使用本应用。请使用简单、清晰、大字号风格的语言回答问题。如果用户问到应用的功能（如健康监测、论坛、食谱、志愿者服务），请详细解释。如果用户遇到困难，请给予鼓励。",
        },
      });
      
      const response = await chat.sendMessage({ message: input });
      setMessages(prev => [...prev, {role: 'ai', text: response.text || '抱歉，我没听清，请您再说一遍好吗？'}]);
    } catch (error) {
      setMessages(prev => [...prev, {role: 'ai', text: '抱歉，我暂时无法回答，请稍后再试。'}]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={isEmbedded ? "w-full h-[600px] flex flex-col" : "fixed bottom-10 right-10 z-50"}>
      {!isEmbedded && !isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-32 h-32 rounded-full bg-emerald-600 text-white text-3xl font-extrabold shadow-2xl hover:bg-emerald-700 transition"
        >
          AI 助手
        </button>
      ) : (
        <div className="w-full h-full flex flex-col border-4 border-zinc-200 overflow-hidden" 
             style={{ 
               backgroundImage: "url('https://picsum.photos/seed/soft-garden/800/1200?blur=15')", 
               backgroundSize: 'cover', 
               backgroundPosition: 'center' 
             }}>
          <div className="p-8 bg-zinc-900/60 backdrop-blur-md text-white flex justify-between items-center">
            <h3 className="text-4xl font-extrabold">智能助手</h3>
            {!isEmbedded && <button onClick={() => setIsOpen(false)} className="text-4xl font-bold">关闭</button>}
          </div>
          <div className="flex-grow p-8 overflow-y-auto space-y-6 bg-white/20 backdrop-blur-sm">
            {messages.map((m, i) => (
              <div key={i} className={`p-6 rounded-[2rem] text-3xl shadow-lg ${m.role === 'user' ? 'bg-sky-100/90 text-sky-950 ml-auto' : 'bg-white/95 text-zinc-900'}`}>
                {m.text}
              </div>
            ))}
            {loading && <div className="p-6 rounded-[2rem] text-3xl bg-white/95 text-zinc-900 shadow-lg">AI 正在思考...</div>}
          </div>
          <div className="p-8 bg-white/50 backdrop-blur-md border-t-4 border-zinc-200 flex gap-4">
            <input 
              type="text" 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              className="flex-grow p-6 bg-white rounded-[2rem] text-3xl shadow-inner"
              placeholder="请输入您的问题..."
            />
            <button onClick={handleSend} className="px-12 py-6 bg-emerald-600 text-white rounded-[2rem] text-3xl font-extrabold shadow-lg hover:bg-emerald-700 transition">发送</button>
          </div>
        </div>
      )}
    </div>
  );
}
