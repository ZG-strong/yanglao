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

  const categories = ['全部', '健康管理', '日常锻炼', '营养饮食', '其他'];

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
    <div className="p-8 glass-card rounded-2xl flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-zinc-900">老年学习论坛</h2>
        <button onClick={onBack} className="text-zinc-700 hover:text-zinc-900 font-bold">← 返回首页</button>
      </div>
      <form onSubmit={handleSubmit} className="p-6 glass-card rounded-2xl space-y-4">
        <input
          type="text"
          placeholder="标题"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 bg-white/50 border border-white/50 rounded-lg"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-3 bg-white/50 border border-white/50 rounded-lg"
        >
          <option>健康管理</option>
          <option>日常锻炼</option>
          <option>营养饮食</option>
          <option>其他</option>
        </select>
        <textarea
          placeholder="分享您的经验..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-3 bg-white/50 border border-white/50 rounded-lg"
          rows={4}
        />
        <div className="flex gap-2">
          <button 
            type="button" 
            onClick={handleAiDraft}
            className="px-4 py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition"
            disabled={aiLoading}
          >
            {aiLoading ? 'AI 正在构思...' : 'AI 帮我写'}
          </button>
          <button type="submit" className="flex-grow px-6 py-3 bg-zinc-900 text-white rounded-lg font-bold hover:bg-zinc-800 transition">发布帖子</button>
        </div>
      </form>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              filterCategory === cat 
                ? 'bg-zinc-900 text-white' 
                : 'bg-white/50 text-zinc-800 border border-white/50 hover:bg-white/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredPosts.map(post => (
          <PostItem key={post.id} post={post} onAddComment={handleAddComment} onLike={handleLike} />
        ))}
      </div>
    </div>
  );
}

function PostItem({ post, onAddComment, onLike }: { post: Post, onAddComment: (postId: string, content: string) => void, onLike: (postId: string) => void }) {
  const [comment, setComment] = useState('');

  return (
    <div className="glass-card p-6 rounded-2xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center font-bold text-zinc-700">
            {post.title.charAt(0)}
          </div>
          <div>
            <h3 className="font-bold text-xl text-zinc-900">{post.title}</h3>
            <span className="text-xs bg-white/50 text-zinc-700 px-2 py-0.5 rounded-full">{post.category}</span>
          </div>
        </div>
        <button onClick={() => onLike(post.id)} className="text-zinc-700 hover:text-red-600 transition">
          ❤️ {post.likes}
        </button>
      </div>
      <p className="text-zinc-800 text-lg">{post.content}</p>
      <p className="text-xs text-zinc-500">{post.createdAt}</p>
      
      <div className="border-t border-white/50 pt-4 space-y-3">
        <h4 className="font-bold text-zinc-900">评论 ({post.comments.length})</h4>
        {post.comments.map(c => (
          <div key={c.id} className="flex gap-2 items-start">
            <div className="w-6 h-6 rounded-full bg-white/50 flex items-center justify-center text-xs text-zinc-600">?</div>
            <p className="text-sm bg-white/50 p-2 rounded-lg flex-grow">{c.content}</p>
          </div>
        ))}
        <div className="flex gap-2 pt-2">
          <input
            type="text"
            placeholder="写下评论..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-grow p-2 bg-white/50 border border-white/50 rounded-lg text-sm"
          />
          <button
            onClick={() => {
              if (!comment) return;
              onAddComment(post.id, comment);
              setComment('');
            }}
            className="px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 transition"
          >
            评论
          </button>
        </div>
      </div>
    </div>
  );
}
