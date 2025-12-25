
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppData, Habit, HabitLog, KnowledgeItem, DailyLog, FocusSession, Concept, JournalEntry } from '../types';
import { DEFAULT_HABITS, APP_STORAGE_KEY, CONCEPTS as DEFAULT_CONCEPTS } from '../constants';

interface AppContextType {
  data: AppData;
  updateHabitLog: (habitId: string, date: string, value: number) => void;
  addKnowledgeItem: (item: Omit<KnowledgeItem, 'id' | 'createdAt'>) => void;
  deleteKnowledgeItem: (id: string) => void;
  updateDailyLog: (log: DailyLog) => void;
  addFocusSession: (session: Omit<FocusSession, 'id'>) => void;
  toggleConceptMastery: (conceptId: string) => void;
  addConcept: (concept: Omit<Concept, 'id'>) => void;
  updateConcept: (concept: Concept) => void;
  deleteConcept: (id: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id'>) => void;
  updateJournalEntry: (entry: JournalEntry) => void;
  deleteJournalEntry: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem(APP_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Ensure concepts and journal entries are initialized if we're upgrading
      if (!parsed.concepts) parsed.concepts = DEFAULT_CONCEPTS;
      if (!parsed.journalEntries) parsed.journalEntries = [];
      return parsed;
    }
    return {
      habits: DEFAULT_HABITS,
      habitLogs: [],
      vault: [],
      dailyLogs: [],
      focusSessions: [],
      masteredConceptIds: [],
      concepts: DEFAULT_CONCEPTS,
      journalEntries: []
    };
  });

  useEffect(() => {
    localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const updateHabitLog = useCallback((habitId: string, date: string, value: number) => {
    setData(prev => {
      const existing = prev.habitLogs.find(l => l.habitId === habitId && l.date === date);
      let newLogs;
      if (existing) {
        newLogs = prev.habitLogs.map(l => (l.habitId === habitId && l.date === date ? { ...l, value } : l));
      } else {
        newLogs = [...prev.habitLogs, { id: Math.random().toString(36).substr(2, 9), habitId, date, value }];
      }
      return { ...prev, habitLogs: newLogs };
    });
  }, []);

  const addKnowledgeItem = useCallback((item: Omit<KnowledgeItem, 'id' | 'createdAt'>) => {
    setData(prev => ({
      ...prev,
      vault: [{
        ...item,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString()
      }, ...prev.vault]
    }));
  }, []);

  const deleteKnowledgeItem = useCallback((id: string) => {
    setData(prev => ({ ...prev, vault: prev.vault.filter(i => i.id !== id) }));
  }, []);

  const updateDailyLog = useCallback((log: DailyLog) => {
    setData(prev => {
      const existingIdx = prev.dailyLogs.findIndex(l => l.date === log.date);
      let newLogs = [...prev.dailyLogs];
      if (existingIdx >= 0) {
        newLogs[existingIdx] = log;
      } else {
        newLogs.push(log);
      }
      return { ...prev, dailyLogs: newLogs };
    });
  }, []);

  const addFocusSession = useCallback((session: Omit<FocusSession, 'id'>) => {
    setData(prev => ({
      ...prev,
      focusSessions: [{ ...session, id: Math.random().toString(36).substr(2, 9) }, ...prev.focusSessions]
    }));
  }, []);

  const toggleConceptMastery = useCallback((conceptId: string) => {
    setData(prev => {
      const isMastered = prev.masteredConceptIds.includes(conceptId);
      const newIds = isMastered 
        ? prev.masteredConceptIds.filter(id => id !== conceptId)
        : [...prev.masteredConceptIds, conceptId];
      return { ...prev, masteredConceptIds: newIds };
    });
  }, []);

  const addConcept = useCallback((concept: Omit<Concept, 'id'>) => {
    setData(prev => ({
      ...prev,
      concepts: [...prev.concepts, { ...concept, id: Math.random().toString(36).substr(2, 9) }]
    }));
  }, []);

  const updateConcept = useCallback((concept: Concept) => {
    setData(prev => ({
      ...prev,
      concepts: prev.concepts.map(c => c.id === concept.id ? concept : c)
    }));
  }, []);

  const deleteConcept = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      concepts: prev.concepts.filter(c => c.id !== id),
      masteredConceptIds: prev.masteredConceptIds.filter(cid => cid !== id)
    }));
  }, []);

  const addJournalEntry = useCallback((entry: Omit<JournalEntry, 'id'>) => {
    setData(prev => ({
      ...prev,
      journalEntries: [
        { ...entry, id: Math.random().toString(36).substr(2, 9) },
        ...prev.journalEntries
      ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }));
  }, []);

  const updateJournalEntry = useCallback((entry: JournalEntry) => {
    setData(prev => ({
      ...prev,
      journalEntries: prev.journalEntries.map(e => e.id === entry.id ? entry : e)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }));
  }, []);

  const deleteJournalEntry = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      journalEntries: prev.journalEntries.filter(e => e.id !== id)
    }));
  }, []);

  return (
    <AppContext.Provider value={{ 
      data, 
      updateHabitLog, 
      addKnowledgeItem, 
      deleteKnowledgeItem, 
      updateDailyLog, 
      addFocusSession, 
      toggleConceptMastery,
      addConcept,
      updateConcept,
      deleteConcept,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
