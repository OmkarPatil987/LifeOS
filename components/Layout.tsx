
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Library, Plus, BrainCircuit, History } from 'lucide-react';

const NavItem: React.FC<{ to: string; icon: React.ReactNode; label: string; active: boolean }> = ({ to, icon, label, active }) => (
  <Link to={to} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${active ? 'bg-zinc-800 text-emerald-400 font-medium' : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'}`}>
    {icon}
    <span className="text-sm">{label}</span>
  </Link>
);

export const Layout: React.FC<{ children: React.ReactNode; onQuickAdd: () => void }> = ({ children, onQuickAdd }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-zinc-950 text-zinc-100">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 border-r border-zinc-800 p-6 bg-zinc-950 sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-10 px-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-zinc-950">L</div>
          <h1 className="text-xl font-bold tracking-tight">LifeOS <span className="text-emerald-500">Lite</span></h1>
        </div>

        <nav className="flex-1 space-y-1">
          <NavItem to="/vault" icon={<Library size={20} />} label="Knowledge Vault" active={location.pathname === '/vault'} />
          <NavItem to="/mastery" icon={<BrainCircuit size={20} />} label="Mastery Matrix" active={location.pathname === '/mastery'} />
          <NavItem to="/journal" icon={<History size={20} />} label="Daily Logs" active={location.pathname === '/journal'} />
        </nav>

        <div className="mt-auto space-y-4">
          <button 
            onClick={onQuickAdd}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-emerald-900/20"
          >
            <Plus size={18} />
            Quick Add
          </button>
          <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
             <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
               <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded border border-zinc-700">Ctrl</kbd> + <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded border border-zinc-700">K</kbd>
               <span>Search</span>
             </div>
          </div>
        </div>
      </aside>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-zinc-950 border-t border-zinc-800 px-4 py-2 flex justify-around items-center z-50">
        <Link to="/vault" className={`p-2 rounded-lg ${location.pathname === '/vault' ? 'text-emerald-400' : 'text-zinc-500'}`}><Library size={24} /></Link>
        <button onClick={onQuickAdd} className="bg-emerald-600 p-3 rounded-full -mt-8 shadow-xl border-4 border-zinc-950"><Plus size={24} color="white" /></button>
        <Link to="/mastery" className={`p-2 rounded-lg ${location.pathname === '/mastery' ? 'text-emerald-400' : 'text-zinc-500'}`}><BrainCircuit size={24} /></Link>
        <Link to="/journal" className={`p-2 rounded-lg ${location.pathname === '/journal' ? 'text-emerald-400' : 'text-zinc-500'}`}><History size={24} /></Link>
      </nav>

      <main className="flex-1 flex flex-col p-4 md:p-10 pb-24 md:pb-10 overflow-auto">
        {children}
      </main>
    </div>
  );
};
