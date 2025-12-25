
import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { KnowledgeItem, ContentType, SkillCategory } from '../types';
import { Search, Filter, Tag, ExternalLink, Star, Trash2, BookmarkCheck, Library } from 'lucide-react';

export const Vault: React.FC = () => {
  const { data, deleteKnowledgeItem } = useApp();
  const location = useLocation();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<ContentType | 'ALL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<SkillCategory | 'ALL'>('ALL');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('q');
    if (query) setSearch(query);
  }, [location]);

  const filteredItems = useMemo(() => {
    return data.vault.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || 
                            item.description.toLowerCase().includes(search.toLowerCase()) ||
                            item.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesType = typeFilter === 'ALL' || item.type === typeFilter;
      const matchesCategory = categoryFilter === 'ALL' || item.category === categoryFilter;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [data.vault, search, typeFilter, categoryFilter]);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">Knowledge Vault</h2>
          <p className="text-zinc-400 mt-1">Your secondary brain, accessible anywhere.</p>
        </div>
        <div className="relative group w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-emerald-400 transition-colors" size={18} />
          <input 
            type="text"
            placeholder="Search items, tags, or links..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
          />
        </div>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 items-center">
        <Filter size={16} className="text-zinc-500 mr-2" />
        <button 
          onClick={() => setTypeFilter('ALL')}
          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${typeFilter === 'ALL' ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'}`}
        >
          All Types
        </button>
        {Object.values(ContentType).map(type => (
          <button 
            key={type}
            onClick={() => setTypeFilter(type)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${typeFilter === type ? 'bg-emerald-500 text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'}`}
          >
            {type.charAt(0) + type.slice(1).toLowerCase()}
          </button>
        ))}
        <div className="w-px h-4 bg-zinc-800 mx-2 hidden md:block" />
        {Object.values(SkillCategory).slice(0, 5).map(cat => (
          <button 
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${categoryFilter === cat ? 'bg-zinc-100 text-zinc-950' : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="group relative bg-zinc-900/40 border border-zinc-800 rounded-2xl p-5 hover:border-zinc-700 transition-all hover:bg-zinc-900/60 flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 px-2 py-0.5 bg-emerald-500/10 rounded-md">
                  {item.type}
                </span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={10} 
                      className={i < item.rating ? 'fill-yellow-500 text-yellow-500' : 'text-zinc-700'} 
                    />
                  ))}
                </div>
              </div>

              <h3 className="font-bold text-lg line-clamp-2 mb-2 group-hover:text-emerald-400 transition-colors">
                {item.title}
              </h3>

              <p className="text-sm text-zinc-400 line-clamp-3 mb-4 flex-1">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {item.tags.map(tag => (
                  <span key={tag} className="text-[10px] bg-zinc-800 text-zinc-500 px-2 py-0.5 rounded flex items-center gap-1">
                    <Tag size={8} />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-800 mt-auto">
                <div className="flex gap-3">
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-zinc-100 transition-colors">
                    <ExternalLink size={14} />
                  </a>
                  {item.revisitLater && (
                    <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500" title="Revisit Later">
                      <BookmarkCheck size={14} />
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => deleteKnowledgeItem(item.id)}
                  className="p-2 text-zinc-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="p-6 bg-zinc-900 rounded-full text-zinc-700">
            <Library size={48} strokeWidth={1} />
          </div>
          <div>
            <h3 className="text-xl font-bold">No results found</h3>
            <p className="text-zinc-500">Try adjusting your search or filters.</p>
          </div>
        </div>
      )}
    </div>
  );
};
