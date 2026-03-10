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
import VolunteerService from './components/VolunteerService';
import FamilyPortal from './components/FamilyPortal';
import AIAssistant from './components/AIAssistant';

export default function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [checkInCount, setCheckInCount] = useState(() => {
    return parseInt(localStorage.getItem('checkInCount') || '30');
  });
  const [lastCheckIn, setLastCheckIn] = useState<string | null>(() => {
    return localStorage.getItem('lastCheckIn');
  });
  const [view, setView] = useState<'home' | 'forum' | 'recipe' | 'recipes-list' | 'health-forum' | 'health-monitoring' | 'volunteer-service' | 'family-portal'>('home');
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

  if (view === 'volunteer-service') {
    return (
      <div className="min-h-screen p-6" style={{ backgroundImage: "url('/background-sub.png')", backgroundSize: 'cover', backgroundAttachment: 'fixed' }}>
        <div className="max-w-7xl mx-auto">
          <VolunteerService onBack={() => setView('home')} />
        </div>
      </div>
    );
  }

  if (view === 'family-portal') {
    return (
      <FamilyPortal onBack={() => setView('home')} />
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
    <div className="min-h-screen p-10 bg-gradient-to-br from-sky-100 via-amber-50 to-rose-100">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Header */}
        <header className="p-16 bg-white/80 backdrop-blur-lg rounded-[3rem] shadow-2xl flex justify-between items-center">
          <h1 className="text-8xl font-extrabold text-zinc-950">颐养之家 🏠</h1>
          <div className="text-4xl font-extrabold text-zinc-900 bg-zinc-200 px-12 py-8 rounded-[2rem]">
            {new Date().toLocaleDateString()}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Main: AI Assistant (Large) */}
          <section className="md:col-span-2 bg-white/80 backdrop-blur-lg rounded-[3rem] shadow-2xl overflow-hidden">
            <AIAssistant isEmbedded={true} />
          </section>

          {/* Sidebar: Recipes + Check-in */}
          <div className="flex flex-col gap-10">
            <section className="p-10 bg-white/80 backdrop-blur-lg rounded-[3rem] shadow-2xl flex flex-col gap-8">
              <h2 className="text-4xl font-extrabold text-zinc-950">健康食谱 🥗</h2>
              <div className="space-y-4">
                {recipes.slice(0, 2).map((recipe, index) => (
                  <div 
                    key={index} 
                    className="p-6 bg-sky-100 rounded-[2rem] cursor-pointer hover:bg-sky-200 transition"
                    onClick={() => {
                      setSelectedRecipe(recipe);
                      setView('recipe');
                    }}
                  >
                    <h3 className="font-extrabold text-2xl text-sky-950">{recipe.recipeName}</h3>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setView('recipes-list')}
                className="w-full px-8 py-6 bg-zinc-900 text-white rounded-[2rem] text-2xl font-extrabold hover:bg-zinc-800 transition"
              >
                查看更多
              </button>
            </section>

            <section className="p-10 bg-white/80 backdrop-blur-lg rounded-[3rem] shadow-2xl flex flex-col gap-6">
              <h2 className="text-4xl font-extrabold text-zinc-950">老年健康打卡 📅</h2>
              <div className="flex justify-between items-center">
                <button 
                  onClick={handleCheckIn}
                  className="h-24 w-24 rounded-full bg-emerald-600 text-white font-extrabold text-2xl hover:bg-emerald-700 transition"
                >
                  打卡
                </button>
                <div className="text-4xl font-extrabold text-zinc-950">累计: {checkInCount}天</div>
              </div>
            </section>
          </div>
        </div>

        {/* Bottom: Forums and Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {[
            { name: '学习论坛', view: 'forum' },
            { name: '健康论坛', view: 'health-forum' },
            { name: '健康监测', view: 'health-monitoring' },
            { name: '志愿者服务', view: 'volunteer-service' },
            { name: '家属端', view: 'family-portal' },
          ].map(item => (
            <section key={item.name} className="p-10 bg-white/80 backdrop-blur-lg rounded-[3rem] shadow-2xl flex flex-col justify-between gap-6">
              <h2 className="text-3xl font-extrabold text-zinc-950">{item.name}</h2>
              <button 
                onClick={() => setView(item.view as any)}
                className="px-8 py-6 w-full bg-zinc-900 text-white rounded-[2rem] text-2xl font-extrabold hover:bg-zinc-800 transition"
              >
                进入
              </button>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

