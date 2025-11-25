// Tipos do NextStep - App de Desenvolvimento Pessoal

export type GoalCategory = 
  | 'Trabalho/Carreira'
  | 'Saúde'
  | 'Estudos'
  | 'Financeiro'
  | 'Relacionamentos'
  | 'Emocional/Mental';

export type GoalTimeframe = 'Curto prazo' | 'Médio prazo' | 'Longo prazo';

export interface Goal {
  id: string;
  what: string;
  why: string;
  deadline: string;
  category: GoalCategory;
  timeframe: GoalTimeframe;
  progress: number;
  completed: boolean;
}

export interface WeeklyAction {
  id: string;
  week: number;
  action: string;
  completed: boolean;
}

export interface MonthlyPlan {
  focus: string;
  mainActions: string[];
  weeklyActions: WeeklyAction[];
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  streak: number;
  completedDays: string[]; // ISO dates
  consistency: number; // percentage
}

export interface Reflection {
  id: string;
  date: string;
  dayRating: number;
  positives: string;
  challenges: string;
  tomorrow: string;
  goalProgress: string;
  proud: string;
}

export interface Content {
  id: string;
  title: string;
  category: string;
  type: 'Artigo' | 'Checklist' | 'Áudio';
  duration: string;
  isPremium: boolean;
  excerpt: string;
}

export type PlanType = 'free' | 'premium';

export interface UserPlan {
  type: PlanType;
  expiresAt?: string;
  trialEndsAt?: string;
}

export interface MonthlyReport {
  month: string;
  goalsCompleted: number;
  goalsPlanned: number;
  habitsConsistency: number;
  bestWeek: number;
  mostConsistentHabit: string;
  strugglingHabit: string;
  summary: string;
  suggestions: string[];
}
