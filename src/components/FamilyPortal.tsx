import { useState, useEffect } from 'react';
import { HealthData } from '../types';

export default function FamilyPortal({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState('health');
  const [healthData, setHealthData] = useState<HealthData[]>([]);
  const [location, setLocation] = useState('重庆工程学院');

  useEffect(() => {
    const saved = localStorage.getItem('healthData');
    if (saved) setHealthData(JSON.parse(saved));
  }, []);

  const latestData = healthData[0];

  const tabs = [
    { id: 'health', name: '健康数据 🩺', color: 'bg-sky-200 text-sky-950' },
    { id: 'reminders', name: '提醒 ⏰', color: 'bg-amber-200 text-amber-950' },
    { id: 'care', name: '关怀 ❤️', color: 'bg-rose-200 text-rose-950' },
    { id: 'safety', name: '安全 📍', color: 'bg-violet-200 text-violet-950' }
  ];

  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-sky-100 via-amber-50 to-rose-100">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg p-16 rounded-[3rem] flex flex-col gap-12 shadow-2xl">
        <div className="flex justify-between items-center">
          <h2 className="text-7xl font-extrabold text-zinc-950">家属端 - 关爱老人 💖</h2>
          <button onClick={onBack} className="text-4xl text-zinc-900 hover:text-zinc-950 font-extrabold bg-zinc-200 px-12 py-8 rounded-[2rem]">← 返回首页</button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {tabs.map(tab => (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id)} 
              className={`px-12 py-10 rounded-[2rem] text-4xl font-extrabold transition duration-300 transform hover:scale-105 ${activeTab === tab.id ? `${tab.color} ring-4 ring-offset-4 ring-emerald-500` : 'bg-zinc-200 text-zinc-950 hover:bg-zinc-300'}`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        <div className="p-12 bg-white/90 rounded-[3rem] min-h-[600px] shadow-inner">
          {activeTab === 'health' && (
            <div className="space-y-10">
              <h3 className="text-5xl font-extrabold text-sky-950">健康数据概览 🩺</h3>
              {latestData ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  <div className="p-12 bg-sky-100 rounded-[2rem] text-4xl font-extrabold text-sky-950">心率: {latestData.heartRate} bpm</div>
                  <div className="p-12 bg-sky-100 rounded-[2rem] text-4xl font-extrabold text-sky-950">血压: {latestData.systolicBP}/{latestData.diastolicBP} mmHg</div>
                  <div className="p-12 bg-sky-100 rounded-[2rem] text-4xl font-extrabold text-sky-950">血糖: {latestData.bloodGlucose} mmol/L</div>
                </div>
              ) : (
                <p className="text-4xl font-extrabold text-zinc-600">暂无健康数据</p>
              )}
            </div>
          )}
          {activeTab === 'reminders' && (
            <div className="space-y-10">
              <h3 className="text-5xl font-extrabold text-amber-950">用药与活动提醒 ⏰</h3>
              <ul className="space-y-8">
                <li className="p-10 bg-amber-100 rounded-[2rem] text-3xl font-extrabold text-amber-950">用药: 降压药 (08:00) - 已服药 ✅</li>
                <li className="p-10 bg-amber-100 rounded-[2rem] text-3xl font-extrabold text-amber-950">活动: 晨练 (09:00) - 待进行 🏃</li>
                <li className="p-10 bg-rose-200 rounded-[2rem] text-3xl font-extrabold text-rose-950">异常: 心率偏高 (10:30) ⚠️</li>
              </ul>
            </div>
          )}
          {activeTab === 'care' && (
            <div className="space-y-10">
              <h3 className="text-5xl font-extrabold text-rose-950">亲情关怀 🎁</h3>
              <div className="p-12 bg-rose-100 rounded-[2rem] text-4xl font-extrabold text-rose-950">生日提醒: 3月15日 (还有5天) 🎂</div>
              <button className="bg-rose-600 text-white px-16 py-8 rounded-[2rem] text-4xl font-extrabold hover:bg-rose-700 transition">发送节日祝福 ❤️</button>
            </div>
          )}
          {activeTab === 'safety' && (
            <div className="space-y-10">
              <h3 className="text-5xl font-extrabold text-violet-950">安全轨迹 - 重庆工程学院 📍</h3>
              <div className="h-[500px] bg-zinc-300 rounded-[2rem] flex items-center justify-center overflow-hidden border-4 border-violet-200">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3393.350849208035!2d106.517789315264!3d29.418721982121!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x36932a3928151515%3A0x5173737373737373!2z6YeR5p6X5bel56iL5a2m5a2m!5e0!3m2!1szh-CN!2sus!4v1616161616161!5m2!1szh-CN!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen={false} 
                  loading="lazy"
                  title="重庆工程学院地图"
                ></iframe>
              </div>
              <p className="text-4xl font-extrabold text-violet-950">当前位置: {location}</p>
              <button onClick={() => setLocation('重庆工程学院 (更新于 ' + new Date().toLocaleTimeString() + ')')} className="bg-violet-700 text-white px-12 py-6 rounded-[2rem] text-4xl font-extrabold hover:bg-violet-800 transition">刷新位置 🔄</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
