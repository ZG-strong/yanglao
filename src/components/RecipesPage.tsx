import { useState, useEffect } from 'react';
import { PREDEFINED_RECIPES, Recipe } from '../constants';

export default function RecipesPage({ onBack, initialCategory }: { onBack: () => void, initialCategory?: string }) {
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('recipes');
    return saved ? JSON.parse(saved) : PREDEFINED_RECIPES;
  });
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('recipes', JSON.stringify(recipes));
  }, [recipes]);

  const categories = ['早餐', '主食', '健康'];
  const [activeCategory, setActiveCategory] = useState<string | null>(initialCategory || null);

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const handleScrape = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/scrape-recipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      const data = await response.json();
      if (data.title && data.ingredients) {
        setRecipes([...recipes, { 
          recipeName: data.title, 
          ingredients: data.ingredients, 
          steps: data.steps || ['请自行查看原网站步骤'], 
          category: '健康',
          image: data.image
        }]);
      }
    } catch (error) {
      console.error(error);
      alert('Failed to scrape recipe');
    } finally {
      setLoading(false);
    }
  };

  if (selectedRecipe) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-3xl mx-auto glass-card p-8 rounded-2xl">
          <button onClick={() => setSelectedRecipe(null)} className="mb-6 text-zinc-700 font-bold">← 返回食谱列表</button>
          {selectedRecipe.image && <img src={selectedRecipe.image} alt={selectedRecipe.recipeName} className="w-full h-64 object-cover rounded-2xl mb-6" referrerPolicy="no-referrer" />}
          <h1 className="text-4xl font-bold mb-6">{selectedRecipe.recipeName}</h1>
          <h2 className="text-2xl font-bold mb-3">食材</h2>
          <ul className="list-disc list-inside mb-6 text-zinc-800">
            {selectedRecipe.ingredients.map((i, idx) => <li key={idx}>{i}</li>)}
          </ul>
          <h2 className="text-2xl font-bold mb-3">步骤</h2>
          <ol className="list-decimal list-inside text-zinc-800">
            {selectedRecipe.steps.map((s, idx) => <li key={idx} className="mb-2">{s}</li>)}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-sky-100 via-amber-50 to-rose-100">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg p-16 rounded-[3rem] flex flex-col gap-12 shadow-2xl">
        <div className="flex justify-between items-center">
          <h2 className="text-7xl font-extrabold text-zinc-950">食谱大全 🍳</h2>
          <button onClick={onBack} className="text-4xl text-zinc-900 hover:text-zinc-950 font-extrabold bg-zinc-200 px-12 py-8 rounded-[2rem]">← 返回首页</button>
        </div>
        
        <div className="p-12 bg-white/90 rounded-[3rem] space-y-8 shadow-inner">
          <h2 className="text-5xl font-extrabold text-zinc-950">添加新食谱 (输入网址)</h2>
          <div className="flex gap-6">
            <input 
              type="text" 
              value={url} 
              onChange={(e) => setUrl(e.target.value)}
              className="flex-grow p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl"
              placeholder="输入食谱网址..."
            />
            <button 
              onClick={handleScrape}
              className="px-16 py-8 bg-zinc-900 text-white rounded-[2rem] text-4xl font-extrabold hover:bg-zinc-800 transition"
            >
              {loading ? '抓取中...' : '抓取'}
            </button>
          </div>
        </div>

        {categories.filter(c => !activeCategory || c === activeCategory).map(category => (
          <section key={category} className="space-y-10">
            <h2 className="text-5xl font-extrabold text-zinc-950">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {recipes.filter(r => r.category === category).map((recipe, index) => (
                <div key={index} onClick={() => setSelectedRecipe(recipe)} className="p-10 bg-white/80 rounded-[2rem] cursor-pointer hover:bg-white/90 transition shadow-inner">
                  {recipe.image && <img src={recipe.image} alt={recipe.recipeName} className="w-full h-80 object-cover rounded-[2rem] mb-8" referrerPolicy="no-referrer" />}
                  <h3 className="text-4xl font-extrabold mb-4 text-zinc-950">{recipe.recipeName}</h3>
                  <p className="text-3xl text-zinc-700">食材: {recipe.ingredients.slice(0, 2).join(', ')}...</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
