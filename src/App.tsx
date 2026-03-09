/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { PREDEFINED_RECIPES, Recipe } from './constants';
import Forum from './components/Forum';
import RecipesPage from './components/RecipesPage';
import HealthForum from './components/HealthForum';
import HealthMonitoring from './components/HealthMonitoring';

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [checkInCount, setCheckInCount] = useState(() => {
    return parseInt(localStorage.getItem('checkInCount') || '30');
  });
  const [lastCheckIn, setLastCheckIn] = useState<string | null>(() => {
    return localStorage.getItem('lastCheckIn');
  });
  const [view, setView] = useState<'home' | 'forum' | 'recipe' | 'recipes-list' | 'health-forum' | 'health-monitoring'>('home');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [initialCategory, setInitialCategory] = useState<string | undefined>(undefined);

  useEffect(() => {
    setRecipes(PREDEFINED_RECIPES);
  }, []);

  useEffect(() => {
    localStorage.setItem('checkInCount', checkInCount.toString());
    if (lastCheckIn) {
      localStorage.setItem('lastCheckIn', lastCheckIn);
    }
  }, [checkInCount, lastCheckIn]);

  const handleCheckIn = () => {
    const today = new Date().toLocaleDateString();
    if (lastCheckIn === today) {
      alert('今天已经打过卡了，明天再来吧！');
      return;
    }
    setCheckInCount(prev => prev + 1);
    setLastCheckIn(today);
  };

  if (view === 'forum') {
    return (
      <div className="min-h-screen p-6" style={{ backgroundImage: "url('/background-sub.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <div className="max-w-7xl mx-auto">
          <Forum onBack={() => setView('home')} />
        </div>
      </div>
    );
  }

  if (view === 'recipes-list') {
    return (
      <div className="min-h-screen" style={{ backgroundImage: "url('/background-sub.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <RecipesPage onBack={() => { setView('home'); setInitialCategory(undefined); }} initialCategory={initialCategory} />
      </div>
    );
  }

  if (view === 'health-forum') {
    return (
      <div className="min-h-screen p-6" style={{ backgroundImage: "url('/background-sub.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <div className="max-w-7xl mx-auto">
          <HealthForum onBack={() => setView('home')} />
        </div>
      </div>
    );
  }

  if (view === 'health-monitoring') {
    return (
      <div className="min-h-screen p-6" style={{ backgroundImage: "url('/background-sub.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <div className="max-w-7xl mx-auto">
          <HealthMonitoring onBack={() => setView('home')} />
        </div>
      </div>
    );
  }

  if (view === 'recipe' && selectedRecipe) {
    return (
      <div className="min-h-screen p-6" style={{ backgroundImage: "url('/background-sub.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <div className="max-w-3xl mx-auto glass-card p-8 rounded-2xl">
          <button onClick={() => setView('home')} className="mb-4 text-zinc-500">← 返回</button>
          <h1 className="text-4xl font-bold mb-6">{selectedRecipe.recipeName}</h1>
          <h2 className="text-2xl mb-2">食材</h2>
          <ul className="list-disc pl-5 mb-6">
            {selectedRecipe.ingredients.map((i, idx) => <li key={idx}>{i}</li>)}
          </ul>
          <h2 className="text-2xl mb-2">步骤</h2>
          <ol className="list-decimal pl-5">
            {selectedRecipe.steps.map((s, idx) => <li key={idx}>{s}</li>)}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6" style={{ backgroundImage: "url('/background.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Header */}
        <header className="md:col-span-3 p-8 glass-card rounded-2xl">
          <h1 className="text-4xl font-bold text-zinc-900">颐养之家</h1>
        </header>

        {/* Left: Health Recipe Recommendation */}
        <section className="p-6 md:p-8 glass-card rounded-2xl flex flex-col gap-6">
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">健康食谱推荐</h2>
          <div className="space-y-4 flex-grow">
            {recipes.slice(0, 3).map((recipe, index) => (
              <div 
                key={index} 
                className="p-4 bg-white/50 border border-white/50 rounded-xl cursor-pointer hover:bg-white/80 transition"
                onClick={() => {
                  setSelectedRecipe(recipe);
                  setView('recipe');
                }}
              >
                <h3 className="font-bold text-zinc-900">{recipe.recipeName}</h3>
                <p className="text-sm text-zinc-600 truncate">食材: {recipe.ingredients?.join(', ') || '无'}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button 
              onClick={() => setView('recipes-list')}
              className="flex-1 h-14 md:h-16 bg-zinc-900 text-white rounded-xl text-lg md:text-xl font-bold hover:bg-zinc-800 transition"
            >
              进入
            </button>
            <button 
              onClick={() => {
                setInitialCategory('健康');
                setView('recipes-list');
              }}
              className="flex-1 h-14 md:h-16 bg-zinc-100 text-zinc-900 rounded-xl text-base md:text-lg font-bold hover:bg-zinc-200 transition"
            >
              查看更多
            </button>
          </div>
        </section>


        {/* Right: Forums and Health Check-in */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <section className="p-6 md:p-8 glass-card rounded-2xl flex flex-col justify-between gap-4">
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">学习论坛</h2>
              <button 
                onClick={() => setView('forum')}
                className="h-12 md:h-16 w-full bg-zinc-900 text-white rounded-xl text-lg md:text-xl font-bold hover:bg-zinc-800 transition"
              >
                进入
              </button>
            </section>

            <section className="p-6 md:p-8 glass-card rounded-2xl flex flex-col justify-between gap-4">
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">健康论坛</h2>
              <button 
                onClick={() => setView('health-forum')}
                className="h-12 md:h-16 w-full bg-zinc-900 text-white rounded-xl text-lg md:text-xl font-bold hover:bg-zinc-800 transition"
              >
                进入
              </button>
            </section>

            <section className="p-6 md:p-8 glass-card rounded-2xl flex flex-col justify-between gap-4">
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">健康监测</h2>
              <button 
                onClick={() => setView('health-monitoring')}
                className="h-12 md:h-16 w-full bg-zinc-900 text-white rounded-xl text-lg md:text-xl font-bold hover:bg-zinc-800 transition"
              >
                进入
              </button>
            </section>
          </div>

          <section className="p-6 md:p-8 glass-card rounded-2xl flex flex-col gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">老年健康打卡</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 bg-white/50 border border-white/50 rounded-lg text-zinc-700">北京时间: {new Date().toLocaleDateString()}</div>
              <div className="p-3 bg-white/50 border border-white/50 rounded-lg text-zinc-700">农历: 二月初七</div>
            </div>
            <div className="flex justify-between items-center mt-2">
              <button 
                onClick={handleCheckIn}
                className="h-20 w-20 md:h-24 md:w-24 rounded-full bg-emerald-600 text-white font-bold text-lg md:text-xl hover:bg-emerald-700 transition"
              >
                打卡
              </button>
              <div className="text-lg md:text-xl font-bold text-zinc-900">累计: {checkInCount}天</div>
            </div>
            {lastCheckIn && <p className="text-sm text-emerald-700">上次打卡: {lastCheckIn}</p>}
          </section>
        </div>
      </div>
    </div>
  );
}

