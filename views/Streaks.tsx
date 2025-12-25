
import React from 'react';
import { useApp } from '../context/AppContext';
import { calculateStreak } from '../utils/streakUtils';
import { Flame, Target, Trophy, Calendar } from 'lucide-react';

export const Streaks: React.FC = () => {
  const { data } = useApp();

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <header>
        <h2 className="text-3xl font-bold">Streaks & Mastery</h2>
        <p className="text-zinc-400 mt-1">Consistency builds empires. See how far you've come.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center space-y-2">
            <Trophy className="text-yellow-500" size={32} />
            <div className="text-2xl font-bold">{data.vault.length}</div>
            <div className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest">Total Saves</div>
         </div>
         <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center space-y-2">
            <Target className="text-emerald-500" size={32} />
            <div className="text-2xl font-bold">{data.habitLogs.filter(l => l.value > 0).length}</div>
            <div className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest">Successful Logs</div>
         </div>
         <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center space-y-2">
            <Calendar className="text-blue-500" size={32} />
            <div className="text-2xl font-bold">{data.dailyLogs.length}</div>
            <div className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest">Journal Entries</div>
         </div>
         <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center space-y-2">
            <Flame className="text-orange-500" size={32} />
            <div className="text-2xl font-bold">
              {Math.max(...data.habits.map(h => calculateStreak(h.id, data.habitLogs).best), 0)}
            </div>
            <div className="text-[10px] uppercase text-zinc-500 font-bold tracking-widest">Best All-Time Streak</div>
         </div>
      </div>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Flame size={20} className="text-orange-500" />
          Habit Breakdown
        </h3>
        <div className="grid gap-4">
          {data.habits.map(habit => {
            const { current, best } = calculateStreak(habit.id, data.habitLogs);
            const totalCompletions = data.habitLogs.filter(l => l.habitId === habit.id && l.value > 0).length;

            return (
              <div key={habit.id} className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <h4 className="text-xl font-bold">{habit.name}</h4>
                  <p className="text-sm text-zinc-500 mt-1">Goal: {habit.target} {habit.unit} per day</p>
                </div>

                <div className="flex gap-10">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-500">{current}d</div>
                    <div className="text-[10px] uppercase text-zinc-500 font-bold">Current</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-zinc-200">{best}d</div>
                    <div className="text-[10px] uppercase text-zinc-500 font-bold">Best</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-500">{totalCompletions}</div>
                    <div className="text-[10px] uppercase text-zinc-500 font-bold">Total</div>
                  </div>
                </div>

                <div className="w-full md:w-48 h-2 bg-zinc-800 rounded-full overflow-hidden">
                   <div 
                     className="h-full bg-emerald-500 transition-all duration-1000"
                     style={{ width: `${Math.min((totalCompletions / 30) * 100, 100)}%` }}
                   />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
