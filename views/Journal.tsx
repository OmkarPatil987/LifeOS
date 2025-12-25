
import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { JournalEntry } from '../types';
import { 
  Plus, 
  History, 
  Edit2, 
  Trash2, 
  Save, 
  X, 
  ChevronRight,
  BookOpen,
  Target,
  Smile,
  DollarSign,
  GraduationCap,
  Calendar,
  Flame,
  Zap
} from 'lucide-react';

interface JournalFormProps {
  entry?: JournalEntry;
  onClose: () => void;
}

const JournalForm: React.FC<JournalFormProps> = ({ entry, onClose }) => {
  const { addJournalEntry, updateJournalEntry } = useApp();
  const [date, setDate] = useState(entry?.date || new Date().toISOString().split('T')[0]);
  const [learned, setLearned] = useState(entry?.learned || '');
  const [todo, setTodo] = useState(entry?.todo || '');
  const [reflections, setReflections] = useState(entry?.reflections || '');
  const [money, setMoney] = useState(entry?.money || '');
  const [career, setCareer] = useState(entry?.career || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { date, learned, todo, reflections, money, career };
    if (entry) {
      updateJournalEntry({ ...payload, id: entry.id });
    } else {
      addJournalEntry(payload);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-zinc-900 border border-zinc-800 rounded-[2rem] w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between p-8 border-b border-zinc-800/50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center">
              <History className="text-emerald-500" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight">{entry ? 'Edit Log Entry' : 'Create New Log'}</h2>
              <p className="text-xs text-zinc-500 font-medium">Record your progress and thoughts.</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-zinc-500 hover:text-zinc-200 transition-colors bg-zinc-800/50 rounded-xl">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 overflow-auto space-y-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">Entry Date</label>
            <input 
              required
              type="date"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all font-medium"
              value={date}
              onChange={e => setDate(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <BookOpen size={14} className="text-emerald-500" />
                Knowledge Gained
              </label>
              <textarea 
                rows={4}
                placeholder="What new concepts did you master today?"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all resize-none font-medium"
                value={learned}
                onChange={e => setLearned(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <Target size={14} className="text-blue-500" />
                Next Objectives
              </label>
              <textarea 
                rows={4}
                placeholder="What's on the roadmap for tomorrow?"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all resize-none font-medium"
                value={todo}
                onChange={e => setTodo(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
              <Smile size={14} className="text-yellow-500" />
              Mindset & Reflections
            </label>
            <textarea 
              rows={3}
              placeholder="How are you feeling about your progress? Any life updates?"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500/20 focus:border-yellow-500/50 transition-all resize-none font-medium"
              value={reflections}
              onChange={e => setReflections(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <DollarSign size={14} className="text-green-500" />
                Financial Pulse
              </label>
              <textarea 
                rows={2}
                placeholder="Budgeting or investment notes..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500/50 transition-all resize-none font-medium"
                value={money}
                onChange={e => setMoney(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                <GraduationCap size={14} className="text-purple-500" />
                Career Trajectory
              </label>
              <textarea 
                rows={2}
                placeholder="Networking or job search status..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500/50 transition-all resize-none font-medium"
                value={career}
                onChange={e => setCareer(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-6 sticky bottom-0 bg-zinc-900 py-6 border-t border-zinc-800/50">
             <button 
               type="button"
               onClick={onClose}
               className="flex-1 py-4 text-sm font-black text-zinc-500 hover:text-zinc-200 transition-colors uppercase tracking-widest"
             >
               Discard
             </button>
             <button 
               type="submit"
               className="flex-[2] py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black text-sm shadow-xl shadow-emerald-900/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 uppercase tracking-widest"
             >
               <Save size={18} />
               {entry ? 'Update Entry' : 'Publish Log'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const Journal: React.FC = () => {
  const { data, deleteJournalEntry } = useApp();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | undefined>(undefined);

  const streak = useMemo(() => {
    if (data.journalEntries.length === 0) return 0;
    
    // Entries are already sorted by date desc in context
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    const lastEntryDate = data.journalEntries[0].date;
    if (lastEntryDate !== today && lastEntryDate !== yesterday) return 0;
    
    let count = 0;
    let checkDate = new Date(lastEntryDate);
    
    for (let i = 0; i < data.journalEntries.length; i++) {
      const entryDate = data.journalEntries[i].date;
      if (entryDate === checkDate.toISOString().split('T')[0]) {
        count++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    return count;
  }, [data.journalEntries]);

  const handleEdit = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingEntry(undefined);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Permanent delete? This action cannot be undone.')) {
      deleteJournalEntry(id);
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return {
      weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
      day: d.toLocaleDateString('en-US', { day: '2-digit' }),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      year: d.getFullYear()
    };
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in duration-700 pb-20 px-4 md:px-0">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="bg-emerald-500/10 text-emerald-500 px-4 py-2 rounded-2xl flex items-center gap-2 border border-emerald-500/20 shadow-lg shadow-emerald-500/5 animate-bounce-subtle">
                <Flame size={20} className="fill-emerald-500" />
                <span className="text-sm font-black uppercase tracking-[0.1em]">{streak} Day Streak</span>
             </div>
             <div className="bg-zinc-900/50 text-zinc-400 px-4 py-2 rounded-2xl flex items-center gap-2 border border-zinc-800">
                <Calendar size={18} />
                <span className="text-sm font-black uppercase tracking-[0.1em]">{data.journalEntries.length} Total Logs</span>
             </div>
          </div>
          <div>
            <h2 className="text-5xl font-black tracking-tighter flex items-center gap-4 italic uppercase">
              DEEP <span className="text-emerald-500">WORK</span> LOGS
            </h2>
            <p className="text-zinc-500 mt-2 font-medium text-lg">Retrospective analysis of your daily engineering path.</p>
          </div>
        </div>
        
        <button 
          onClick={handleAddNew}
          className="group relative flex items-center gap-3 px-10 py-6 bg-emerald-600 hover:bg-emerald-500 text-white rounded-[2rem] font-black text-lg transition-all shadow-2xl shadow-emerald-900/40 hover:scale-[1.05] active:scale-95 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <Plus size={24} strokeWidth={3} />
          ADD NEW LOG
          <Zap size={20} className="ml-2 fill-white animate-pulse" />
        </button>
      </header>

      {data.journalEntries.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.journalEntries.map((entry, index) => {
            const date = formatDate(entry.date);
            return (
              <div 
                key={entry.id} 
                style={{ animationDelay: `${index * 50}ms` }}
                className="group relative bg-zinc-900/30 border border-zinc-800/80 rounded-[2.5rem] p-8 flex flex-col hover:border-emerald-500/40 transition-all hover:bg-zinc-900/60 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-bottom-4 duration-500"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-600 to-emerald-400 rounded-3xl opacity-20 blur-lg group-hover:opacity-40 transition-opacity" />
                    <div className="relative bg-gradient-to-br from-zinc-800 to-zinc-900 px-5 py-3 rounded-2xl border border-zinc-700/50 shadow-xl flex flex-col items-center">
                      <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{date.weekday}</span>
                      <span className="text-2xl font-black text-zinc-100 leading-none my-1">{date.day}</span>
                      <span className="text-[10px] font-black text-zinc-500 uppercase">{date.month}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleEdit(entry); }}
                      className="p-3 bg-zinc-800/80 hover:bg-emerald-500/10 rounded-2xl text-zinc-500 hover:text-emerald-500 transition-all border border-zinc-700/50 hover:border-emerald-500/30"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDelete(entry.id); }}
                      className="p-3 bg-zinc-800/80 hover:bg-red-500/10 rounded-2xl text-zinc-500 hover:text-red-500 transition-all border border-zinc-700/50 hover:border-red-500/30"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="space-y-6 flex-1">
                  {entry.learned && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Key Learning</h4>
                      </div>
                      <p className="text-sm text-zinc-300 line-clamp-2 leading-relaxed font-medium pl-3 border-l border-emerald-500/20">
                        {entry.learned}
                      </p>
                    </div>
                  )}
                  
                  {entry.todo && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                        <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Next Objective</h4>
                      </div>
                      <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed font-medium pl-3 border-l border-blue-500/20">
                        {entry.todo}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-3 pt-4">
                     <div className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-colors ${entry.reflections ? 'bg-yellow-500/5 border-yellow-500/20' : 'bg-zinc-950/30 border-zinc-800/50 opacity-40'}`}>
                        <Smile size={14} className={entry.reflections ? 'text-yellow-500' : 'text-zinc-600'} />
                        <span className="text-[8px] font-black uppercase text-zinc-500">Mindset</span>
                     </div>
                     <div className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-colors ${entry.money ? 'bg-green-500/5 border-green-500/20' : 'bg-zinc-950/30 border-zinc-800/50 opacity-40'}`}>
                        <DollarSign size={14} className={entry.money ? 'text-green-500' : 'text-zinc-600'} />
                        <span className="text-[8px] font-black uppercase text-zinc-500">Finance</span>
                     </div>
                     <div className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 transition-colors ${entry.career ? 'bg-purple-500/5 border-purple-500/20' : 'bg-zinc-950/30 border-zinc-800/50 opacity-40'}`}>
                        <GraduationCap size={14} className={entry.career ? 'text-purple-500' : 'text-zinc-600'} />
                        <span className="text-[8px] font-black uppercase text-zinc-500">Career</span>
                     </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleEdit(entry)}
                  className="mt-8 flex items-center justify-between w-full p-5 bg-zinc-950 border border-zinc-800 rounded-3xl group-hover:border-emerald-500/40 group-hover:bg-zinc-900 transition-all shadow-inner"
                >
                  <span className="text-[10px] font-black text-zinc-500 group-hover:text-zinc-100 uppercase tracking-[0.2em]">Expand Full Journal</span>
                  <ChevronRight size={18} className="text-zinc-700 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-40 text-center space-y-8 animate-in fade-in zoom-in duration-1000">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full animate-pulse" />
            <History size={120} strokeWidth={0.5} className="text-zinc-800 relative" />
          </div>
          <div className="max-w-md space-y-4">
            <h3 className="text-3xl font-black italic uppercase tracking-tighter text-zinc-200">The page is blank.</h3>
            <p className="text-zinc-500 font-medium leading-relaxed">
              Every master engineer started with a single log. Document your hurdles, wins, and the evolving roadmap of your career.
            </p>
          </div>
          <button 
            onClick={handleAddNew}
            className="px-12 py-5 bg-zinc-100 text-zinc-950 rounded-[2rem] font-black text-sm uppercase tracking-[0.3em] hover:bg-emerald-500 hover:text-white transition-all shadow-xl shadow-zinc-950 active:scale-95"
          >
            INITIALIZE FIRST LOG
          </button>
        </div>
      )}

      {isFormOpen && (
        <JournalForm entry={editingEntry} onClose={() => setIsFormOpen(false)} />
      )}
    </div>
  );
};
