import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { HealthData, Medication, MedicalReport } from '../types';

export default function HealthMonitoring({ onBack }: { onBack: () => void }) {
  const [data, setData] = useState<HealthData[]>(() => {
    const saved = localStorage.getItem('healthData');
    return saved ? JSON.parse(saved) : [];
  });
  const [medications, setMedications] = useState<Medication[]>(() => {
    const saved = localStorage.getItem('medications');
    return saved ? JSON.parse(saved) : [];
  });
  const [reports, setReports] = useState<MedicalReport[]>(() => {
    const saved = localStorage.getItem('medicalReports');
    return saved ? JSON.parse(saved) : [];
  });
  const [showMedForm, setShowMedForm] = useState(false);
  const [newMed, setNewMed] = useState({ name: '', time: '', dosage: '', frequency: 'daily' as 'daily' | 'weekly' | 'monthly', repeat: false });

  const addMedication = () => {
    if (newMed.name && newMed.time && newMed.dosage) {
      setMedications([...medications, { id: Date.now().toString(), ...newMed, logs: [] }]);
      setShowMedForm(false);
      setNewMed({ name: '', time: '', dosage: '', frequency: 'daily', repeat: false });
    }
  };

  const [showReportForm, setShowReportForm] = useState(false);
  const [newReport, setNewReport] = useState({ title: '', summary: '' });

  const addReport = () => {
    if (newReport.title) {
      setReports([...reports, { id: Date.now().toString(), title: newReport.title, date: new Date().toLocaleDateString(), summary: newReport.summary || '待解读' }]);
      setShowReportForm(false);
      setNewReport({ title: '', summary: '' });
    }
  };

  const [heartRate, setHeartRate] = useState('');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [bloodGlucose, setBloodGlucose] = useState('');
  const [sleepHours, setSleepHours] = useState('');

  useEffect(() => {
    localStorage.setItem('healthData', JSON.stringify(data));
    localStorage.setItem('medications', JSON.stringify(medications));
    localStorage.setItem('medicalReports', JSON.stringify(reports));
  }, [data, medications, reports]);

  const handleSave = () => {
    if (!heartRate || !systolic || !diastolic || !bloodGlucose || !sleepHours) return;
    const newData: HealthData = {
      id: Date.now().toString(),
      heartRate: parseInt(heartRate),
      systolicBP: parseInt(systolic),
      diastolicBP: parseInt(diastolic),
      bloodGlucose: parseFloat(bloodGlucose),
      sleepHours: parseFloat(sleepHours),
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setData([newData, ...data]);
    setHeartRate('');
    setSystolic('');
    setDiastolic('');
    setBloodGlucose('');
    setSleepHours('');
  };

  const getSummary = () => {
    if (data.length === 0) return "暂无数据";
    const avgHeartRate = data.reduce((sum, item) => sum + item.heartRate, 0) / data.length;
    const avgSystolic = data.reduce((sum, item) => sum + item.systolicBP, 0) / data.length;
    const avgDiastolic = data.reduce((sum, item) => sum + item.diastolicBP, 0) / data.length;
    const avgGlucose = data.reduce((sum, item) => sum + item.bloodGlucose, 0) / data.length;
    const avgSleep = data.reduce((sum, item) => sum + item.sleepHours, 0) / data.length;
    
    return `近期平均心率: ${avgHeartRate.toFixed(1)} bpm，平均血压: ${avgSystolic.toFixed(0)}/${avgDiastolic.toFixed(0)} mmHg，平均血糖: ${avgGlucose.toFixed(1)} mmol/L，平均睡眠: ${avgSleep.toFixed(1)} 小时。`;
  };

  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-sky-100 via-amber-50 to-rose-100">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg p-16 rounded-[3rem] flex flex-col gap-12 shadow-2xl">
        <div className="flex justify-between items-center">
          <h2 className="text-7xl font-extrabold text-zinc-950">健康监测 🩺</h2>
          <button onClick={onBack} className="text-4xl text-zinc-900 hover:text-zinc-950 font-extrabold bg-zinc-200 px-12 py-8 rounded-[2rem]">← 返回首页</button>
        </div>
        
        {data.length > 0 && (
          <div className="space-y-10">
            <div className="p-12 bg-emerald-100 rounded-[2rem]">
              <h3 className="font-extrabold text-5xl text-emerald-950 mb-6">健康总结</h3>
              <p className="text-4xl font-bold text-emerald-900">{getSummary()}</p>
            </div>
            
            <div className="h-[500px] w-full bg-white/80 p-8 rounded-[2rem]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[...data].reverse()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{fontSize: 24}} />
                  <YAxis tick={{fontSize: 24}} />
                  <Tooltip contentStyle={{fontSize: '24px'}} />
                  <Legend wrapperStyle={{fontSize: '24px'}} />
                  <Line type="monotone" dataKey="heartRate" name="心率" stroke="#8884d8" strokeWidth={4} />
                  <Line type="monotone" dataKey="systolicBP" name="收缩压" stroke="#82ca9d" strokeWidth={4} />
                  <Line type="monotone" dataKey="diastolicBP" name="舒张压" stroke="#ff7300" strokeWidth={4} />
                  <Line type="monotone" dataKey="bloodGlucose" name="血糖" stroke="#ff0000" strokeWidth={4} />
                  <Line type="monotone" dataKey="sleepHours" name="睡眠" stroke="#0000ff" strokeWidth={4} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-10 bg-amber-100 rounded-[2rem]">
            <h3 className="font-extrabold text-4xl text-amber-950 mb-4">用药提醒</h3>
            {medications.map(m => (
              <div key={m.id} className="mt-4 text-3xl text-amber-900 border-b border-amber-300 pb-4">
                <p className="font-extrabold">{m.name} - {m.time} ({m.dosage})</p>
                <p>频率: {m.frequency === 'daily' ? '每天' : m.frequency === 'weekly' ? '每周' : '每月'} {m.repeat ? '(重复)' : ''}</p>
                <button onClick={() => {
                  const newLogs = [...m.logs, new Date().toLocaleString()];
                  setMedications(medications.map(med => med.id === m.id ? { ...med, logs: newLogs } : med));
                }} className="text-emerald-700 font-extrabold text-3xl mt-2">✅ 服药打卡 ({m.logs.length})</button>
              </div>
            ))}
            {showMedForm ? (
              <div className="mt-4 space-y-4">
                <input type="text" placeholder="药物名称" value={newMed.name} onChange={(e) => setNewMed({...newMed, name: e.target.value})} className="w-full p-6 bg-white/50 border-4 border-amber-300 rounded-2xl text-3xl" />
                <input type="text" placeholder="时间" value={newMed.time} onChange={(e) => setNewMed({...newMed, time: e.target.value})} className="w-full p-6 bg-white/50 border-4 border-amber-300 rounded-2xl text-3xl" />
                <input type="text" placeholder="剂量" value={newMed.dosage} onChange={(e) => setNewMed({...newMed, dosage: e.target.value})} className="w-full p-6 bg-white/50 border-4 border-amber-300 rounded-2xl text-3xl" />
                <select value={newMed.frequency} onChange={(e) => setNewMed({...newMed, frequency: e.target.value as any})} className="w-full p-6 bg-white/50 border-4 border-amber-300 rounded-2xl text-3xl">
                  <option value="daily">每天</option>
                  <option value="weekly">每周</option>
                  <option value="monthly">每月</option>
                </select>
                <label className="flex items-center gap-4 text-3xl text-amber-900">
                  <input type="checkbox" checked={newMed.repeat} onChange={(e) => setNewMed({...newMed, repeat: e.target.checked})} className="w-8 h-8" />
                  重复提醒
                </label>
                <button onClick={addMedication} className="w-full px-8 py-6 bg-emerald-900 text-white rounded-2xl text-3xl font-extrabold">保存</button>
              </div>
            ) : (
              <button onClick={() => setShowMedForm(true)} className="mt-4 text-3xl text-emerald-700 font-extrabold">+ 添加用药</button>
            )}
          </div>
          <div className="p-10 bg-rose-100 rounded-[2rem]">
            <h3 className="font-extrabold text-4xl text-rose-950 mb-4">体检报告</h3>
            {reports.map(r => (
              <div key={r.id} className="mt-4 text-3xl text-rose-900 border-b border-rose-300 pb-4">
                <p className="font-extrabold">{r.title} ({r.date})</p>
                <p className="text-2xl text-rose-800">{r.summary}</p>
              </div>
            ))}
            {showReportForm ? (
              <div className="mt-4 space-y-4">
                <input type="text" placeholder="报告名称" value={newReport.title} onChange={(e) => setNewReport({...newReport, title: e.target.value})} className="w-full p-6 bg-white/50 border-4 border-rose-300 rounded-2xl text-3xl" />
                <textarea placeholder="解读/总结" value={newReport.summary} onChange={(e) => setNewReport({...newReport, summary: e.target.value})} className="w-full p-6 bg-white/50 border-4 border-rose-300 rounded-2xl text-3xl" />
                <button onClick={addReport} className="w-full px-8 py-6 bg-emerald-900 text-white rounded-2xl text-3xl font-extrabold">保存</button>
              </div>
            ) : (
              <button onClick={() => setShowReportForm(true)} className="mt-4 text-3xl text-emerald-700 font-extrabold">+ 上传报告</button>
            )}
          </div>
        </div>

        <div className="p-10 bg-violet-100 rounded-[2rem] space-y-6">
          <h3 className="font-extrabold text-4xl text-violet-950">记录新数据</h3>
          <input type="number" placeholder="心率 (bpm)" value={heartRate} onChange={(e) => setHeartRate(e.target.value)} className="w-full p-6 bg-white/50 border-4 border-violet-300 rounded-2xl text-3xl" />
          <input type="number" placeholder="收缩压 (mmHg)" value={systolic} onChange={(e) => setSystolic(e.target.value)} className="w-full p-6 bg-white/50 border-4 border-violet-300 rounded-2xl text-3xl" />
          <input type="number" placeholder="舒张压 (mmHg)" value={diastolic} onChange={(e) => setDiastolic(e.target.value)} className="w-full p-6 bg-white/50 border-4 border-violet-300 rounded-2xl text-3xl" />
          <input type="number" placeholder="血糖 (mmol/L)" value={bloodGlucose} onChange={(e) => setBloodGlucose(e.target.value)} className="w-full p-6 bg-white/50 border-4 border-violet-300 rounded-2xl text-3xl" />
          <input type="number" placeholder="睡眠 (小时)" value={sleepHours} onChange={(e) => setSleepHours(e.target.value)} className="w-full p-6 bg-white/50 border-4 border-violet-300 rounded-2xl text-3xl" />
          <button onClick={handleSave} className="w-full px-12 py-8 bg-zinc-900 text-white rounded-2xl text-4xl font-extrabold hover:bg-zinc-800 transition">记录数据</button>
        </div>
        <div className="space-y-6">
          {data.map(item => (
            <div key={item.id} className="p-10 bg-white/80 rounded-[2rem] text-3xl font-bold text-zinc-900">
              <p>时间: {item.date}</p>
              <p>心率: {item.heartRate} bpm | 血压: {item.systolicBP}/{item.diastolicBP} mmHg | 血糖: {item.bloodGlucose} mmol/L | 睡眠: {item.sleepHours} 小时</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
