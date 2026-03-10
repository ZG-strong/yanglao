import { useState, useEffect, FormEvent } from 'react';
import { Post } from '../types';
import { GoogleGenAI } from "@google/genai";

export default function Forum({ onBack }: { onBack: () => void }) {
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('forumPosts');
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('健康管理');
  const [filterCategory, setFilterCategory] = useState('全部');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem('forumPosts', JSON.stringify(posts));
  }, [posts]);

  const categories = ['全部', '活动报名', '老年学堂', '兴趣社群', '公益服务', '其他'];

  const handleAiDraft = async () => {
    if (!title) {
      alert('请先输入一个帖子标题，以便 AI 为您生成内容。');
      return;
    }
    setAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `请为标题为 "${title}" 的帖子生成一段内容，适合发布在老年学习论坛中，风格亲切、积极向上。`,
      });
      if (response.text) {
        setContent(response.text);
      }
    } catch (error) {
      console.error(error);
      alert('AI 生成失败，请稍后再试。');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    const newPost: Post = {
      id: Date.now().toString(),
      title,
      content,
      category,
      likes: 0,
      createdAt: new Date().toLocaleString(),
      comments: [],
    };
    setPosts([newPost, ...posts]);
    setTitle('');
    setContent('');
  };

  const filteredPosts = filterCategory === '全部' 
    ? posts 
    : posts.filter(post => post.category === filterCategory);

  const handleAddComment = (postId: string, commentContent: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, {
            id: Date.now().toString(),
            postId,
            content: commentContent,
            createdAt: new Date().toLocaleString(),
          }]
        };
      }
      return post;
    }));
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return { ...post, likes: post.likes + 1 };
      }
      return post;
    }));
  };

  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-sky-100 via-amber-50 to-rose-100">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg p-16 rounded-[3rem] flex flex-col gap-12 shadow-2xl">
        <div className="flex justify-between items-center">
          <h2 className="text-7xl font-extrabold text-zinc-950">老年学习论坛 💬</h2>
          <button onClick={onBack} className="text-4xl text-zinc-900 hover:text-zinc-950 font-extrabold bg-zinc-200 px-12 py-8 rounded-[2rem]">← 返回首页</button>
        </div>
        <form onSubmit={handleSubmit} className="p-12 bg-white/90 rounded-[3rem] space-y-8 shadow-inner">
          <input
            type="text"
            placeholder="标题"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl"
          >
            <option>活动报名</option>
            <option>老年学堂</option>
            <option>兴趣社群</option>
            <option>公益服务</option>
            <option>其他</option>
          </select>
          <textarea
            placeholder="分享您的经验..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-8 bg-white/50 border-4 border-zinc-200 rounded-2xl text-4xl"
            rows={4}
          />
          <div className="flex gap-6">
            <button 
              type="button" 
              onClick={handleAiDraft}
              className="px-12 py-8 bg-emerald-600 text-white rounded-[2rem] text-4xl font-extrabold hover:bg-emerald-700 transition"
              disabled={aiLoading}
            >
              {aiLoading ? 'AI 正在构思...' : 'AI 帮我写'}
            </button>
            <button type="submit" className="flex-grow px-12 py-8 bg-zinc-900 text-white rounded-[2rem] text-4xl font-extrabold hover:bg-zinc-800 transition">发布帖子</button>
          </div>
        </form>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-10 py-6 rounded-[2rem] text-3xl font-extrabold transition ${
                filterCategory === cat 
                  ? 'bg-zinc-900 text-white' 
                  : 'bg-white/50 text-zinc-950 border-4 border-zinc-200 hover:bg-white/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-10">
          {filteredPosts.map(post => (
            <PostItem key={post.id} post={post} onAddComment={handleAddComment} onLike={handleLike} />
          ))}
        </div>
      </div>
    </div>
  );
}

function PostItem({ post, onAddComment, onLike }: { post: Post, onAddComment: (postId: string, content: string) => void, onLike: (postId: string) => void }) {
  const [comment, setComment] = useState('');

  return (
    <div className="bg-white/90 p-12 rounded-[3rem] space-y-8 shadow-inner">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-zinc-200 flex items-center justify-center font-extrabold text-4xl text-zinc-700">
            {post.title.charAt(0)}
          </div>
          <div>
            <h3 className="font-extrabold text-5xl text-zinc-950">{post.title}</h3>
            <span className="text-2xl bg-zinc-200 text-zinc-900 px-6 py-2 rounded-full">{post.category}</span>
          </div>
        </div>
        <button onClick={() => onLike(post.id)} className="text-4xl hover:text-red-600 transition">
          ❤️ {post.likes}
        </button>
      </div>
      <p className="text-zinc-900 text-4xl">{post.content}</p>
      <p className="text-2xl text-zinc-600">{post.createdAt}</p>
      
      <div className="border-t-4 border-zinc-200 pt-8 space-y-6">
        <h4 className="font-extrabold text-4xl text-zinc-950">评论 ({post.comments.length})</h4>
        {post.comments.map(c => (
          <div key={c.id} className="flex gap-4 items-start">
            <div className="w-12 h-12 rounded-full bg-zinc-200 flex items-center justify-center text-2xl text-zinc-600">?</div>
            <p className="text-3xl bg-zinc-100 p-6 rounded-[2rem] flex-grow">{c.content}</p>
          </div>
        ))}
        <div className="flex gap-4 pt-4">
          <input
            type="text"
            placeholder="写下评论..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-grow p-6 bg-white/50 border-4 border-zinc-200 rounded-[2rem] text-3xl"
          />
          <button
            onClick={() => {
              if (!comment) return;
              onAddComment(post.id, comment);
              setComment('');
            }}
            className="px-12 py-6 bg-zinc-900 text-white rounded-[2rem] text-3xl font-extrabold hover:bg-zinc-800 transition"
          >
            评论
          </button>
        </div>
      </div>
    </div>
  );
}
