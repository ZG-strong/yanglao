import { useState, useEffect } from 'react';
import { VolunteerRequest } from '../types';

export default function VolunteerService({ onBack }: { onBack: () => void }) {
  const [requests, setRequests] = useState<VolunteerRequest[]>(() => {
    const saved = localStorage.getItem('volunteerRequests');
    return saved ? JSON.parse(saved) : [];
  });
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceCategory, setServiceCategory] = useState('生活照护类');
  const [serviceItem, setServiceItem] = useState('助浴');

  const services = {
    '生活照护类': ['助浴', '助餐', '助洁', '助行', '助厕', '翻身叩背', '压疮护理'],
    '个人护理类': ['理发', '剪发', '剃须', '修甲', '洗头', '面部清洁', '口腔护理'],
    '健康陪护类': ['就医陪诊', '输液看护', '康复训练陪同', '夜间陪护', '术后照护'],
    '家政维修类': ['家政保洁', '家电维修', '管道疏通', '门窗检修', '家具安装'],
    '物资代购类': ['买菜', '买药', '日用品采购', '助行器具代购', '快递取送'],
    '餐饮定制类': ['老年餐定制', '营养餐配送', '流食/半流食制作', '节日餐上门'],
    '代办服务类': ['代缴水电/燃气/话费', '社保/医保代办', '证件跑腿', '银行代办'],
    '宠物照料类': ['宠物喂食', '遛宠', '洗澡美容', '寄养接送', '基础护理'],
    '其他便民类': ['衣物清洗熨烫', '绿植养护', '上门理发/美甲', '适老化改造勘测']
  };

  useEffect(() => {
    localStorage.setItem('volunteerRequests', JSON.stringify(requests));
  }, [requests]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !address || !phone) return;
    const newRequest: VolunteerRequest = {
      id: Date.now().toString(),
      name,
      address,
      phone,
      serviceType: `${serviceCategory} - ${serviceItem}`,
      date: new Date().toLocaleDateString(),
      status: 'pending',
    };
    setRequests([newRequest, ...requests]);
    setName('');
    setAddress('');
    setPhone('');
  };

  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-sky-100 via-amber-50 to-rose-100">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg p-16 rounded-[3rem] flex flex-col gap-12 shadow-2xl">
        <div className="flex justify-between items-center">
          <h2 className="text-7xl font-extrabold text-zinc-950">志愿者上门服务 🤝</h2>
          <button onClick={onBack} className="text-4xl text-zinc-900 hover:text-zinc-950 font-extrabold bg-zinc-200 px-12 py-8 rounded-[2rem]">← 返回首页</button>
        </div>

        <form onSubmit={handleSubmit} className="p-12 bg-white/90 rounded-[3rem] space-y-8 shadow-inner">
          <input type="text" placeholder="姓名" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl" />
          <input type="text" placeholder="地址" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl" />
          <input type="tel" placeholder="电话" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl" />
          <div className="grid grid-cols-2 gap-8">
            <select value={serviceCategory} onChange={(e) => { setServiceCategory(e.target.value); setServiceItem(services[e.target.value as keyof typeof services][0]); }} className="p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl">
              {Object.keys(services).map(cat => <option key={cat}>{cat}</option>)}
            </select>
            <select value={serviceItem} onChange={(e) => setServiceItem(e.target.value)} className="p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl">
              {services[serviceCategory as keyof typeof services].map(item => <option key={item}>{item}</option>)}
            </select>
          </div>
          <button type="submit" className="w-full px-12 py-8 bg-zinc-900 text-white rounded-[2rem] text-4xl font-extrabold hover:bg-zinc-800 transition">提交申请</button>
        </form>

        <div className="space-y-10">
          <h3 className="font-extrabold text-5xl text-zinc-950">我的申请</h3>
          {requests.map(req => (
            <div key={req.id} className="p-12 bg-white/80 rounded-[2rem] text-3xl font-bold text-zinc-900 shadow-inner">
              <p>服务: {req.serviceType} | 状态: {req.status === 'pending' ? '待处理' : '已完成'}</p>
              <p className="text-zinc-600">地址: {req.address} | 时间: {req.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
