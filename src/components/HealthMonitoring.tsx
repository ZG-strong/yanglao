import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { HealthData, User, Role } from '../types';

export default function HealthMonitoring({ onBack, user }: { onBack: () => void, user: User }) {
  const [data, setData] = useState<HealthData[]>([]);
  const [heartRate, setHeartRate] = useState('');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');

  const handleSave = () => {
    if (!heartRate || !systolic || !diastolic) return;
    const newData: HealthData = {
      id: Date.now().toString(),
      heartRate: parseInt(heartRate),
      systolicBP: parseInt(systolic),
      diastolicBP: parseInt(diastolic),
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setData([newData, ...data]);
    setHeartRate('');
    setSystolic('');
    setDiastolic('');
  };

  const getSummary = () => {
    if (data.length === 0) return "暂无数据";
    const avgHeartRate = data.reduce((sum, item) => sum + item.heartRate, 0) / data.length;
    const avgSystolic = data.reduce((sum, item) => sum + item.systolicBP, 0) / data.length;
    const avgDiastolic = data.reduce((sum, item) => sum + item.diastolicBP, 0) / data.length;
    
    return `近期平均心率: ${avgHeartRate.toFixed(1)} bpm，平均血压: ${avgSystolic.toFixed(0)}/${avgDiastolic.toFixed(0)} mmHg。${avgSystolic > 140 || avgDiastolic > 90 ? '血压偏高，请注意休息并咨询医生。' : '血压处于正常范围，请继续保持。'}`;
  };

  return (
    <div className="p-8 bg-white rounded-2xl shadow-sm border border-zinc-200 flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold">健康监测</h2>
          <p className="text-zinc-500">当前用户: {user.username} ({user.role === Role.ADMIN ? '管理员' : '普通用户'})</p>
        </div>
        <button onClick={onBack} className="text-zinc-500">← 返回首页</button>
      </div>
      
      {data.length > 0 && (
        <div className="space-y-6">
          <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl">
            <h3 className="font-bold text-xl text-emerald-900 mb-2">健康总结</h3>
            <p className="text-emerald-800">{getSummary()}</p>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[...data].reverse()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="heartRate" name="心率" stroke="#8884d8" />
                <Line type="monotone" dataKey="systolicBP" name="收缩压" stroke="#82ca9d" />
                <Line type="monotone" dataKey="diastolicBP" name="舒张压" stroke="#ff7300" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div className="p-4 border border-zinc-200 rounded-xl space-y-4">
        <input type="number" placeholder="心率 (bpm)" value={heartRate} onChange={(e) => setHeartRate(e.target.value)} className="w-full p-2 border border-zinc-200 rounded-lg" />
        <input type="number" placeholder="收缩压 (mmHg)" value={systolic} onChange={(e) => setSystolic(e.target.value)} className="w-full p-2 border border-zinc-200 rounded-lg" />
        <input type="number" placeholder="舒张压 (mmHg)" value={diastolic} onChange={(e) => setDiastolic(e.target.value)} className="w-full p-2 border border-zinc-200 rounded-lg" />
        <button onClick={handleSave} className="w-full px-4 py-2 bg-zinc-900 text-white rounded-lg">记录数据</button>
      </div>
      <div className="space-y-4">
        {data.map(item => (
          <div key={item.id} className="p-4 border border-zinc-200 rounded-xl">
            <p>时间: {item.date}</p>
            <p>心率: {item.heartRate} bpm | 血压: {item.systolicBP}/{item.diastolicBP} mmHg</p>
          </div>
        ))}
      </div>
    </div>
  );
}
