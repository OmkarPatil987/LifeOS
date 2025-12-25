
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { calculateStreak } from '../utils/streakUtils';
import { Check, Flame, ChevronRight, PenLine, Code2, Link as LinkIcon } from 'lucide-react';

export const Today: React.FC = () => {
  const { data, updateHabitLog, updateDailyLog } = useApp();
  const today = new Date().toISOString().split('T')[0];
  const dailyLog = data.dailyLogs.find(l => l.date === today) || { date: today, insight: '', buildNotes: '', buildLink: '' };

  const handleHabitToggle = (habitId: string, currentVal: number) => {
    updateHabitLog(habitId, today, currentVal > 0 ? 0 : 1);
  };

  const handleInsightChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateDailyLog({ ...dailyLog, insight: e.target.value });
  };

  const handleBuildNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateDailyLog({ ...dailyLog, buildNotes: e.target.value });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-bold">Good Day, Dev</h2>
        <p className="text-zinc-400 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Habits Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Flame size={20} className="text-orange-500" />
              Daily Habits
            </h3>
            <span className="text-xs text-zinc-500 uppercase tracking-wider">Consistency is key</span>
          </div>

          <div className="grid gap-3">
            {data.habits.map(habit => {
              const log = data.habitLogs.find(l => l.habitId === habit.id && l.date === today);
              const { current } = calculateStreak(habit.id, data.habitLogs);
              const isDone = (log?.value || 0) >= habit.target;

              return (
                <div 
                  key={habit.id}
                  onClick={() => handleHabitToggle(habit.id, log?.value || 0)}
                  className={`group flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer ${
                    isDone 
                      ? 'bg-emerald-900/10 border-emerald-500/30' 
                      : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${
                      isDone ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-800 text-zinc-600 group-hover:bg-zinc-700'
                    }`}>
                      {isDone && <Check size={16} strokeWidth={3} />}
                    </div>
                    <div>
                      <h4 className={`font-medium ${isDone ? 'text-zinc-100' : 'text-zinc-400'}`}>{habit.name}</h4>
                      <p className="text-xs text-zinc-500">{habit.unit === 'boolean' ? 'Check off' : `${habit.target} ${habit.unit} goal`}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1.5 text-orange-500 font-bold text-sm">
                      <Flame size={14} />
                      {current}
                    </div>
                    <span className="text-[10px] text-zinc-600 uppercase">Streak</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Journal Section */}
        <section className="space-y-6">
          <div className="p-6 bg-zinc-900/40 border border-zinc-800 rounded-2xl space-y-4">
             <div className="flex items-center gap-2 text-zinc-100 font-semibold mb-2">
               <PenLine size={20} className="text-emerald-400" />
               Daily Insight
             </div>
             <textarea 
               value={dailyLog.insight}
               onChange={handleInsightChange}
               placeholder="What was your biggest win or learning today?"
               className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[100px] resize-none"
             />

             <div className="pt-4 space-y-4">
               <div className="flex items-center gap-2 text-zinc-100 font-semibold">
                 <Code2 size={20} className="text-blue-400" />
                 Build Log
               </div>
               <textarea 
                 value={dailyLog.buildNotes}
                 onChange={handleBuildNotesChange}
                 placeholder="What did you build or code today?"
                 className="w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-emerald-500 min-h-[80px] resize-none"
               />
               <div className="flex items-center gap-2 bg-zinc-950/50 border border-zinc-800 rounded-lg px-3 py-2">
                  <LinkIcon size={14} className="text-zinc-500" />
                  <input 
                    type="text"
                    placeholder="Link to commit or PR (optional)"
                    className="bg-transparent border-none text-xs text-zinc-400 focus:outline-none w-full"
                    value={dailyLog.buildLink || ''}
                    onChange={(e) => updateDailyLog({ ...dailyLog, buildLink: e.target.value })}
                  />
               </div>
             </div>
          </div>
        </section>
      </div>

      {/* Summary Row */}
      <section className="bg-gradient-to-br from-emerald-900/20 to-zinc-900/50 border border-emerald-500/20 rounded-2xl p-6 flex flex-wrap gap-8 items-center justify-between">
        <div>
          <h3 className="text-emerald-400 font-bold text-lg">Focus Level</h3>
          <p className="text-zinc-400 text-sm">You are in the top 5% of active learners this week.</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-zinc-100">{data.vault.filter(i => i.createdAt.startsWith(today)).length}</div>
            <div className="text-[10px] uppercase text-zinc-500">Saves Today</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-zinc-100">{data.habitLogs.filter(l => l.date === today && l.value > 0).length}</div>
            <div className="text-[10px] uppercase text-zinc-500">Habits Done</div>
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-zinc-100 text-zinc-950 rounded-lg font-bold text-sm hover:bg-zinc-200 transition-colors">
          View Weekly Recap
          <ChevronRight size={16} />
        </button>
      </section>
    </div>
  );
};
