
import React from 'react';
import { useApp } from '../context/AppContext';
import { SkillCategory } from '../types';
import { GraduationCap, ArrowUpRight, BookOpen } from 'lucide-react';

export const Career: React.FC = () => {
  const { data } = useApp();

  const categories = Object.values(SkillCategory);

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold">Career Matrix</h2>
        <p className="text-zinc-400 mt-1">Map your knowledge to specific technical skills.</p>
      </header>

      <div className="grid gap-6">
        {categories.map(cat => {
          const items = data.vault.filter(i => i.category === cat);
          const count = items.length;
          // Progress calculation: say 20 items per skill is "mastery" for this MVP
          const progress = Math.min((count / 20) * 100, 100);

          return (
            <div key={cat} className="bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-emerald-500">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{cat}</h3>
                    <p className="text-xs text-zinc-500">{count} resources saved</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-zinc-100">{Math.floor(progress)}% Mastery</div>
                  <div className="w-32 h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>

              {items.length > 0 && (
                <div className="px-6 pb-6 pt-2 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {items.slice(0, 4).map(item => (
                    <a 
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-zinc-950/50 border border-zinc-800 rounded-xl hover:border-emerald-500/50 transition-all group"
                    >
                      <div className="flex items-center gap-2 overflow-hidden">
                        <BookOpen size={14} className="text-zinc-500 shrink-0" />
                        <span className="text-xs text-zinc-400 truncate font-medium group-hover:text-zinc-200">{item.title}</span>
                      </div>
                      <ArrowUpRight size={14} className="text-zinc-700 group-hover:text-emerald-500 transition-colors" />
                    </a>
                  ))}
                  {items.length > 4 && (
                    <div className="col-span-full text-center text-[10px] text-zinc-600 uppercase tracking-widest mt-2">
                      + {items.length - 4} more items in vault
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
