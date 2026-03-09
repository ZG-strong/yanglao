import { useState } from 'react';
import { Role, User } from '../types';

export default function LoginPage({ onLogin }: { onLogin: (user: User) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple mock login
    const role = username === 'admin' ? Role.ADMIN : Role.USER;
    onLogin({ username, role });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 p-6">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-200 w-full max-w-sm space-y-4">
        <h2 className="text-2xl font-bold text-center">登录</h2>
        <input
          type="text"
          placeholder="用户名 (admin 为管理员)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 border border-zinc-200 rounded-lg"
        />
        <input
          type="password"
          placeholder="密码"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 border border-zinc-200 rounded-lg"
        />
        <button type="submit" className="w-full px-6 py-3 bg-zinc-900 text-white rounded-lg font-bold hover:bg-zinc-800 transition">登录</button>
      </form>
    </div>
  );
}
