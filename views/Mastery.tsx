
import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Difficulty, Concept, ConceptResource, SkillCategory } from '../types';
import { 
  Check, 
  Search, 
  BrainCircuit, 
  Trophy, 
  BookOpen, 
  Video, 
  Code, 
  HelpCircle, 
  Globe, 
  X,
  ChevronRight,
  ExternalLink,
  Flame,
  Plus,
  Edit2,
  Trash2,
  Save,
  Link
} from 'lucide-react';

interface ConceptEditorProps {
  concept?: Concept;
  onClose: () => void;
  activeCategory?: string;
}

const ConceptEditor: React.FC<ConceptEditorProps> = ({ concept, onClose, activeCategory }) => {
  const { addConcept, updateConcept, deleteConcept } = useApp();
  const [name, setName] = useState(concept?.name || '');
  const [description, setDescription] = useState(concept?.description || '');
  const [category, setCategory] = useState(concept?.category || activeCategory || 'Frontend');
  const [difficulty, setDifficulty] = useState<Difficulty>(concept?.difficulty || Difficulty.BEGINNER);
  const [resources, setResources] = useState<ConceptResource[]>(concept?.resources || [
    { type: 'docs', label: '', url: '' }
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name,
      description,
      category,
      difficulty,
      resources: resources.filter(r => r.label && r.url)
    };

    if (concept) {
      updateConcept({ ...payload, id: concept.id });
    } else {
      addConcept(payload);
    }
    onClose();
  };

  const addResource = () => {
    setResources([...resources, { type: 'docs', label: '', url: '' }]);
  };

  const updateResource = (index: number, field: keyof ConceptResource, value: string) => {
    const next = [...resources];
    next[index] = { ...next[index], [field]: value };
    setResources(next);
  };

  const removeResource = (index: number) => {
    setResources(resources.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <h2 className="text-xl font-black flex items-center gap-2">
            {concept ? <Edit2 size={20} className="text-emerald-400" /> : <Plus size={20} className="text-emerald-400" />}
            {concept ? 'Edit Concept' : 'New Mastery Concept'}
          </h2>
          <button onClick={onClose} className="p-2 text-zinc-500 hover:text-zinc-200"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Concept Name</label>
              <input 
                required
                placeholder="e.g. Distributed Caching"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Category</label>
              <select 
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                {Object.values(SkillCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Difficulty</label>
            <div className="flex gap-2">
              {Object.values(Difficulty).map(d => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={`flex-1 py-2 text-[10px] font-black uppercase rounded-xl border transition-all ${
                    difficulty === d ? 'bg-zinc-100 border-white text-zinc-950' : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Description</label>
            <textarea 
              rows={2}
              placeholder="Why this matters and what it covers..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Learning Resources</label>
              <button 
                type="button" 
                onClick={addResource}
                className="text-[10px] font-black text-emerald-400 flex items-center gap-1 hover:text-emerald-300 transition-colors uppercase"
              >
                <Plus size={12} /> Add Link
              </button>
            </div>
            
            <div className="space-y-3">
              {resources.map((res, i) => (
                <div key={i} className="flex gap-2 items-start bg-zinc-950/50 p-3 rounded-2xl border border-zinc-800">
                  <select 
                    className="bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 text-[10px] font-bold focus:outline-none"
                    value={res.type}
                    onChange={e => updateResource(i, 'type', e.target.value as any)}
                  >
                    <option value="docs">Docs</option>
                    <option value="video">Video</option>
                    <option value="practice">Practice</option>
                    <option value="realworld">Real</option>
                    <option value="interview">Prep</option>
                  </select>
                  <div className="flex-1 space-y-2">
                    <input 
                      placeholder="Label (e.g. Official Guide)"
                      className="w-full bg-transparent border-none p-0 text-xs font-bold text-zinc-200 focus:outline-none"
                      value={res.label}
                      onChange={e => updateResource(i, 'label', e.target.value)}
                    />
                    <div className="flex items-center gap-2 text-zinc-500">
                      <Link size={10} />
                      <input 
                        placeholder="URL"
                        className="w-full bg-transparent border-none p-0 text-[10px] focus:outline-none"
                        value={res.url}
                        onChange={e => updateResource(i, 'url', e.target.value)}
                      />
                    </div>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => removeResource(i)}
                    className="p-1 text-zinc-700 hover:text-red-400"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4 sticky bottom-0 bg-zinc-900 py-4">
             {concept && (
               <button 
                 type="button"
                 onClick={() => { if(confirm('Delete this concept?')) { deleteConcept(concept.id); onClose(); } }}
                 className="px-6 py-3 text-sm font-black text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
               >
                 DELETE
               </button>
             )}
             <button 
               type="button"
               onClick={onClose}
               className="flex-1 py-3 text-sm font-black text-zinc-500 hover:text-zinc-200 transition-colors"
             >
               CANCEL
             </button>
             <button 
               type="submit"
               className="flex-[2] py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black text-sm shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2"
             >
               <Save size={18} />
               {concept ? 'UPDATE CONCEPT' : 'SAVE CONCEPT'}
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const Mastery: React.FC = () => {
  const { data, toggleConceptMastery } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('Frontend');
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'ALL'>('ALL');
  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingConcept, setEditingConcept] = useState<Concept | undefined>(undefined);

  const categories = useMemo(() => Array.from(new Set(data.concepts.map(c => c.category))), [data.concepts]);
  const masteredIds = new Set(data.masteredConceptIds || []);

  const filteredConcepts = useMemo(() => {
    return data.concepts.filter(c => {
      const matchesCategory = c.category === activeCategory;
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                            c.description.toLowerCase().includes(search.toLowerCase());
      const matchesDifficulty = difficultyFilter === 'ALL' || c.difficulty === difficultyFilter;
      return matchesCategory && matchesSearch && matchesDifficulty;
    }).sort((a, b) => {
        const diffWeight = { [Difficulty.BEGINNER]: 1, [Difficulty.INTERMEDIATE]: 2, [Difficulty.ADVANCED]: 3 };
        return diffWeight[a.difficulty] - diffWeight[b.difficulty];
    });
  }, [data.concepts, activeCategory, search, difficultyFilter]);

  const stats = useMemo(() => {
    const total = data.concepts.length;
    const mastered = masteredIds.size;
    const catTotal = data.concepts.filter(c => c.category === activeCategory).length;
    const catMastered = data.concepts.filter(c => c.category === activeCategory && masteredIds.has(c.id)).length;
    
    return {
      overall: Math.round((mastered / total) * 100) || 0,
      category: Math.round((catMastered / catTotal) * 100) || 0,
      count: mastered,
      totalCount: total
    };
  }, [data.concepts, masteredIds, activeCategory]);

  const getDifficultyColor = (d: Difficulty) => {
    switch (d) {
      case Difficulty.BEGINNER: return 'text-emerald-400 bg-emerald-500/10';
      case Difficulty.INTERMEDIATE: return 'text-blue-400 bg-blue-500/10';
      case Difficulty.ADVANCED: return 'text-purple-400 bg-purple-500/10';
    }
  };

  const ResourceIcon = ({ type }: { type: string }) => {
    switch (type) {
      case 'docs': return <BookOpen size={16} />;
      case 'video': return <Video size={16} />;
      case 'practice': return <Code size={16} />;
      case 'interview': return <HelpCircle size={16} />;
      case 'realworld': return <Globe size={16} />;
      default: return <ExternalLink size={16} />;
    }
  };

  const handleEdit = (concept: Concept) => {
    setEditingConcept(concept);
    setIsEditorOpen(true);
  };

  const handleAddNew = () => {
    setEditingConcept(undefined);
    setIsEditorOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto relative min-h-screen">
      <div className="space-y-8 animate-in fade-in duration-500 pb-20">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2 className="text-4xl font-black tracking-tight flex items-center gap-3 italic">
                MASTERY <span className="text-emerald-500">MATRIX</span>
              </h2>
              <p className="text-zinc-500 mt-1 font-medium">Engineer your roadmap to Senior Level roles.</p>
            </div>
            <button 
              onClick={handleAddNew}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600/10 text-emerald-500 border border-emerald-500/20 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-600/20 transition-all w-fit"
            >
              <Plus size={16} /> New Concept
            </button>
          </div>
          
          <div className="flex items-center gap-6 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
            <div className="text-right">
               <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-1">Career Mastery</div>
               <div className="flex items-center gap-3">
                  <div className="w-40 h-3 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
                     <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-1000" style={{ width: `${stats.overall}%` }} />
                  </div>
                  <span className="text-2xl font-black text-white">{stats.overall}%</span>
               </div>
            </div>
            <div className="w-px h-10 bg-zinc-800" />
            <div className="flex flex-col items-center">
               <Trophy size={20} className="text-yellow-500 mb-1" />
               <span className="text-xs font-black">{stats.count}/{stats.totalCount}</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Domains Panel */}
          <nav className="lg:col-span-3 space-y-1 sticky top-10">
            <div className="text-[10px] uppercase font-black text-zinc-500 mb-4 px-4 tracking-[0.2em]">DOMAINS</div>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all group ${
                  activeCategory === cat 
                    ? 'bg-zinc-100 text-zinc-950 shadow-xl scale-[1.02]' 
                    : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-900'
                }`}
              >
                <span className="text-sm font-black uppercase tracking-tighter">{cat}</span>
                {activeCategory === cat ? (
                    <ChevronRight size={18} />
                ) : (
                    <div className="text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        VIEW
                    </div>
                )}
              </button>
            ))}
            
            <div className="mt-8 p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-3xl">
                <div className="flex items-center gap-2 text-emerald-500 mb-2">
                    <Flame size={18} />
                    <span className="text-xs font-black uppercase tracking-widest">Growth Goal</span>
                </div>
                <p className="text-[10px] text-zinc-500 leading-relaxed font-medium">
                    Master 2 concepts daily to hit your Senior Goal in 120 days.
                </p>
            </div>
          </nav>

          {/* Checklist Area */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/30 p-2 rounded-3xl border border-zinc-800/50 backdrop-blur-md">
               <div className="relative flex-1 w-full">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" />
                  <input 
                    type="text"
                    placeholder={`Search ${activeCategory}...`}
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full bg-transparent border-none rounded-2xl pl-12 pr-4 py-3 text-sm focus:outline-none placeholder:text-zinc-700 font-medium"
                  />
               </div>
               <div className="flex gap-1 pr-2">
                  <button 
                    onClick={() => setDifficultyFilter('ALL')}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${difficultyFilter === 'ALL' ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:bg-zinc-800'}`}
                  >
                    All
                  </button>
                  {Object.values(Difficulty).map(d => (
                     <button 
                       key={d}
                       onClick={() => setDifficultyFilter(d)}
                       className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${difficultyFilter === d ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-500 hover:bg-zinc-800'}`}
                     >
                       {d}
                     </button>
                  ))}
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredConcepts.map(concept => {
                const isMastered = masteredIds.has(concept.id);
                
                return (
                  <div 
                    key={concept.id}
                    onClick={() => setSelectedConcept(concept)}
                    className={`group p-6 rounded-3xl border transition-all cursor-pointer relative overflow-hidden flex flex-col ${
                      isMastered 
                        ? 'bg-emerald-950/10 border-emerald-500/20' 
                        : 'bg-zinc-900/40 border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-900/60'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                       <div className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-[0.1em] ${getDifficultyColor(concept.difficulty)}`}>
                          {concept.difficulty}
                       </div>
                       <button 
                         onClick={(e) => {
                           e.stopPropagation();
                           toggleConceptMastery(concept.id);
                         }}
                         className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                           isMastered ? 'bg-emerald-500 border-emerald-500 text-zinc-950' : 'border-zinc-800 text-transparent hover:border-zinc-600'
                         }`}
                       >
                          <Check size={16} strokeWidth={4} />
                       </button>
                    </div>

                    <h4 className={`text-xl font-black mb-2 tracking-tight transition-colors ${isMastered ? 'text-emerald-400' : 'text-zinc-100'}`}>
                      {concept.name}
                    </h4>
                    
                    <p className="text-xs text-zinc-500 leading-relaxed mb-6 font-medium line-clamp-2">
                      {concept.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-zinc-800/50">
                       <div className="flex items-center gap-1.5 text-[10px] font-black text-zinc-600 group-hover:text-emerald-500 transition-colors uppercase tracking-widest">
                          <BookOpen size={12} />
                          {concept.resources.length} resources
                       </div>
                       <div className="text-[10px] font-black text-zinc-700 uppercase tracking-widest flex items-center gap-2">
                         <span onClick={(e) => { e.stopPropagation(); handleEdit(concept); }} className="hover:text-emerald-400 transition-colors p-1"><Edit2 size={12} /></span>
                         <span className="opacity-40">|</span>
                         <span>Details <ChevronRight size={10} className="inline ml-1" /></span>
                       </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {filteredConcepts.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-40">
                <BrainCircuit size={64} strokeWidth={1} />
                <div>
                  <h3 className="text-xl font-black italic">DOMAIN EMPTY</h3>
                  <p className="text-sm font-medium">Add a custom concept to this domain or adjust filters.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Resource Detail Drawer */}
      {selectedConcept && (
        <>
          <div 
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-sm z-[60] animate-in fade-in"
            onClick={() => setSelectedConcept(null)}
          />
          <div className="fixed top-0 right-0 h-screen w-full max-w-lg bg-zinc-950 border-l border-zinc-800 z-[70] shadow-2xl animate-in slide-in-from-right flex flex-col">
            <div className="p-8 border-b border-zinc-900 flex items-center justify-between">
              <div>
                <div className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest inline-block mb-3 ${getDifficultyColor(selectedConcept.difficulty)}`}>
                  {selectedConcept.difficulty}
                </div>
                <h3 className="text-2xl font-black tracking-tight">{selectedConcept.name}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => { handleEdit(selectedConcept); setSelectedConcept(null); }}
                  className="p-3 bg-zinc-900 rounded-2xl text-zinc-500 hover:text-emerald-400 transition-colors"
                >
                  <Edit2 size={20} />
                </button>
                <button 
                  onClick={() => setSelectedConcept(null)}
                  className="p-3 bg-zinc-900 rounded-2xl text-zinc-500 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-8 space-y-10">
              <section className="space-y-3">
                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Description</h4>
                <p className="text-sm text-zinc-400 leading-relaxed font-medium">
                  {selectedConcept.description}
                </p>
              </section>

              <section className="space-y-4">
                <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Curated Roadmap</h4>
                <div className="space-y-3">
                  {selectedConcept.resources.map((res, i) => (
                    <a 
                      key={i}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-2xl hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all"
                    >
                      <div className="w-10 h-10 bg-zinc-950 border border-zinc-800 rounded-xl flex items-center justify-center text-zinc-500 group-hover:text-emerald-500 transition-colors">
                        <ResourceIcon type={res.type} />
                      </div>
                      <div className="flex-1">
                        <div className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-0.5">{res.type}</div>
                        <div className="text-sm font-bold text-zinc-200">{res.label}</div>
                      </div>
                      <ExternalLink size={14} className="text-zinc-700 group-hover:text-emerald-500" />
                    </a>
                  ))}
                  {selectedConcept.resources.length === 0 && (
                    <div className="text-center p-8 bg-zinc-900/30 rounded-2xl border border-zinc-800 border-dashed text-zinc-600 text-xs font-bold uppercase tracking-widest">
                      No resources added yet
                    </div>
                  )}
                </div>
              </section>

              <section className="p-6 bg-emerald-500/5 border border-emerald-500/10 rounded-3xl space-y-4">
                <div className="flex items-center gap-2 text-emerald-500">
                    <BrainCircuit size={18} />
                    <h4 className="text-xs font-black uppercase tracking-widest">Sync with Vault</h4>
                </div>
                <p className="text-[11px] text-zinc-500 font-medium leading-relaxed">
                    Have you read personal articles on this topic? Search your private knowledge vault for deep insights you've already saved.
                </p>
                <button 
                  onClick={() => window.location.hash = `/vault?q=${encodeURIComponent(selectedConcept.name)}`}
                  className="w-full py-3 bg-emerald-500/10 text-emerald-500 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-500/20 transition-all"
                >
                    Search Personal Vault
                </button>
              </section>
            </div>

            <div className="p-8 border-t border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
              <button 
                onClick={() => {
                  toggleConceptMastery(selectedConcept.id);
                  setSelectedConcept(null);
                }}
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-sm transition-all shadow-xl ${
                  masteredIds.has(selectedConcept.id)
                    ? 'bg-zinc-800 text-zinc-400'
                    : 'bg-emerald-600 text-white shadow-emerald-500/10 hover:bg-emerald-500 hover:scale-[1.02]'
                }`}
              >
                {masteredIds.has(selectedConcept.id) ? 'Mark as Unmastered' : 'Mark as Mastered'}
              </button>
            </div>
          </div>
        </>
      )}

      {/* Editor Modal */}
      {isEditorOpen && (
        <ConceptEditor 
          concept={editingConcept} 
          onClose={() => setIsEditorOpen(false)} 
          activeCategory={activeCategory}
        />
      )}
    </div>
  );
};
