
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ContentType, SkillCategory } from '../types';
import { X, Save, Sparkles } from 'lucide-react';

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickAddModal: React.FC<QuickAddModalProps> = ({ isOpen, onClose }) => {
  const { addKnowledgeItem } = useApp();
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [type, setType] = useState<ContentType>(ContentType.ARTICLE);
  const [category, setCategory] = useState<SkillCategory>(SkillCategory.FRONTEND);
  const [rating, setRating] = useState(3);
  const [revisitLater, setRevisitLater] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addKnowledgeItem({
      url,
      title,
      description,
      tags: tags.split(',').map(t => t.trim()).filter(t => t),
      type,
      category,
      rating,
      revisitLater,
      applyToProject: false
    });
    onClose();
    // Reset form
    setUrl(''); setTitle(''); setDescription(''); setTags('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <PlusIcon />
            Quick Add to Vault
          </h2>
          <button onClick={onClose} className="p-2 text-zinc-500 hover:text-zinc-200"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-500 uppercase">URL</label>
            <input 
              required
              type="url"
              placeholder="https://..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
              value={url}
              onChange={e => setUrl(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-500 uppercase">Title</label>
              <input 
                required
                placeholder="Brief summary..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-500 uppercase">Tags (comma separated)</label>
              <input 
                placeholder="React, Hooks, JS..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                value={tags}
                onChange={e => setTags(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-zinc-500 uppercase">Short Takeaway</label>
            <textarea 
              rows={2}
              placeholder="Why does this matter? One or two lines max."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-500 uppercase">Content Type</label>
              <select 
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm focus:outline-none"
                value={type}
                onChange={e => setType(e.target.value as ContentType)}
              >
                {Object.values(ContentType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-zinc-500 uppercase">Category</label>
              <select 
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm focus:outline-none"
                value={category}
                onChange={e => setCategory(e.target.value as SkillCategory)}
              >
                {Object.values(SkillCategory).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded border-zinc-800 bg-zinc-950 text-emerald-500 focus:ring-emerald-500"
                checked={revisitLater}
                onChange={e => setRevisitLater(e.target.checked)}
              />
              <span className="text-xs text-zinc-400">Mark for revisit</span>
            </label>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-zinc-500 uppercase font-semibold">Rating</span>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(r => (
                    <button 
                      type="button"
                      key={r}
                      onClick={() => setRating(r)}
                      className={`w-6 h-6 rounded text-[10px] font-bold border transition-all ${rating >= r ? 'bg-emerald-500 border-emerald-500 text-zinc-950' : 'bg-zinc-950 border-zinc-800 text-zinc-500'}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
             <button 
               type="button"
               onClick={onClose}
               className="flex-1 py-3 text-sm font-bold text-zinc-400 hover:text-zinc-200 transition-colors"
             >
               Cancel
             </button>
             <button 
               type="submit"
               className="flex-[2] py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2"
             >
               <Save size={18} />
               Save to Vault
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500"><path d="M12 5v14M5 12h14" /></svg>
);
