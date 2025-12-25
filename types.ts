
export enum ContentType {
  ARTICLE = 'ARTICLE',
  TWEET = 'TWEET',
  REPO = 'REPO',
  QUOTE = 'QUOTE',
  OTHER = 'OTHER'
}

export enum SkillCategory {
  FRONTEND = 'Frontend',
  BACKEND = 'Backend',
  SYSTEM_DESIGN = 'System Design',
  DSA = 'DSA',
  DEVOPS = 'DevOps',
  CAREER = 'Career',
  OTHER = 'Other'
}

export enum Difficulty {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export interface ConceptResource {
  type: 'docs' | 'video' | 'practice' | 'realworld' | 'interview';
  label: string;
  url: string;
}

export interface Concept {
  id: string;
  category: string;
  name: string;
  description: string;
  difficulty: Difficulty;
  resources: ConceptResource[];
}

export interface Habit {
  id: string;
  name: string;
  unit: string; // e.g. 'hours', 'session', 'boolean'
  target: number;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string; // ISO Date YYYY-MM-DD
  value: number;
}

export interface KnowledgeItem {
  id: string;
  url: string;
  title: string;
  description: string;
  tags: string[];
  type: ContentType;
  category: SkillCategory;
  rating: number; // 1-5
  revisitLater: boolean;
  applyToProject: boolean;
  createdAt: string;
}

export interface DailyLog {
  date: string; // ISO Date YYYY-MM-DD
  insight: string;
  buildNotes: string;
  buildLink?: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  learned: string;
  todo: string;
  reflections: string;
  money: string;
  career: string;
}

export interface FocusSession {
  id: string;
  startTime: string;
  duration: number; // minutes
  tag: string;
}

export interface AppData {
  habits: Habit[];
  habitLogs: HabitLog[];
  vault: KnowledgeItem[];
  dailyLogs: DailyLog[];
  focusSessions: FocusSession[];
  masteredConceptIds: string[]; // List of IDs the user has checked
  concepts: Concept[]; // Moved from constants to state for editing
  journalEntries: JournalEntry[];
}
