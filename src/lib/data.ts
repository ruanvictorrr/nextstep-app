import { Goal, Habit, Reflection, Content, MonthlyReport, MonthlyPlan } from './types';

// Dados mock para demonstração do NextStep

export const mockGoals: Goal[] = [
  {
    id: '1',
    what: 'Ler 12 livros no ano',
    why: 'Expandir conhecimento e desenvolver hábito de leitura',
    deadline: '2024-12-31',
    category: 'Estudos',
    timeframe: 'Longo prazo',
    progress: 65,
    completed: false,
  },
  {
    id: '2',
    what: 'Correr 5km sem parar',
    why: 'Melhorar condicionamento físico e saúde',
    deadline: '2024-06-30',
    category: 'Saúde',
    timeframe: 'Médio prazo',
    progress: 40,
    completed: false,
  },
  {
    id: '3',
    what: 'Economizar R$ 5.000',
    why: 'Criar reserva de emergência',
    deadline: '2024-08-31',
    category: 'Financeiro',
    timeframe: 'Médio prazo',
    progress: 80,
    completed: false,
  },
];

export const mockMonthlyPlan: MonthlyPlan = {
  focus: 'Melhorar alimentação e criar rotina de exercícios',
  mainActions: [
    'Preparar marmitas 3x por semana',
    'Treinar 4x por semana',
    'Beber 2L de água diariamente',
  ],
  weeklyActions: [
    { id: 'w1', week: 1, action: 'Planejar cardápio semanal', completed: true },
    { id: 'w2', week: 1, action: 'Comprar marmitas e potes', completed: true },
    { id: 'w3', week: 2, action: 'Preparar 3 marmitas', completed: false },
    { id: 'w4', week: 2, action: 'Treinar segunda e quarta', completed: false },
    { id: 'w5', week: 3, action: 'Ajustar receitas', completed: false },
  ],
};

export const mockHabits: Habit[] = [
  {
    id: 'h1',
    name: 'Beber água',
    icon: '💧',
    streak: 12,
    completedDays: ['2024-05-01', '2024-05-02', '2024-05-03'],
    consistency: 85,
  },
  {
    id: 'h2',
    name: 'Ler 30 min',
    icon: '📚',
    streak: 7,
    completedDays: ['2024-05-01', '2024-05-03'],
    consistency: 65,
  },
  {
    id: 'h3',
    name: 'Meditar',
    icon: '🧘',
    streak: 5,
    completedDays: ['2024-05-02', '2024-05-03'],
    consistency: 55,
  },
  {
    id: 'h4',
    name: 'Exercício',
    icon: '💪',
    streak: 3,
    completedDays: ['2024-05-01'],
    consistency: 45,
  },
];

export const mockReflections: Reflection[] = [
  {
    id: 'r1',
    date: '2024-05-03',
    dayRating: 4,
    positives: 'Consegui manter todos os hábitos hoje. Me senti produtivo.',
    challenges: 'Dificuldade em acordar cedo, mas consegui compensar à tarde.',
    tomorrow: 'Dormir mais cedo para acordar às 6h.',
    goalProgress: 'Avancei 10% na meta de leitura, terminei mais um capítulo.',
    proud: 'Mantive a consistência mesmo com dia corrido.',
  },
  {
    id: 'r2',
    date: '2024-05-02',
    dayRating: 3,
    positives: 'Bom dia de trabalho, finalizei projeto importante.',
    challenges: 'Pulei o treino por conta de reunião extra.',
    tomorrow: 'Treinar pela manhã antes do trabalho.',
    goalProgress: 'Não avancei muito nas metas pessoais hoje.',
    proud: 'Mantive foco no trabalho e entreguei com qualidade.',
  },
];

export const mockContents: Content[] = [
  {
    id: 'c1',
    title: 'Como criar hábitos que realmente funcionam',
    category: 'Hábitos',
    type: 'Artigo',
    duration: '5 min',
    isPremium: false,
    excerpt: 'Descubra o método científico para construir hábitos duradouros...',
  },
  {
    id: 'c2',
    title: 'Checklist: Planejamento mensal eficaz',
    category: 'Produtividade',
    type: 'Checklist',
    duration: '3 min',
    isPremium: true,
    excerpt: 'Passo a passo completo para planejar seu mês com clareza...',
  },
  {
    id: 'c3',
    title: 'Meditação guiada: Foco e clareza',
    category: 'Bem-estar',
    type: 'Áudio',
    duration: '10 min',
    isPremium: true,
    excerpt: 'Áudio guiado para desenvolver foco e reduzir ansiedade...',
  },
  {
    id: 'c4',
    title: 'A ciência da consistência',
    category: 'Autoconhecimento',
    type: 'Artigo',
    duration: '7 min',
    isPremium: true,
    excerpt: 'Por que pequenos passos diários superam grandes saltos ocasionais...',
  },
];

export const mockMonthlyReport: MonthlyReport = {
  month: 'Abril 2024',
  goalsCompleted: 2,
  goalsPlanned: 5,
  habitsConsistency: 68,
  bestWeek: 3,
  mostConsistentHabit: 'Beber água',
  strugglingHabit: 'Exercício',
  summary: 'Este mês você foi mais consistente em Beber água e manteve 68% de progresso nas suas metas.',
  suggestions: [
    'Reduza de 4 para 3 treinos semanais para aumentar consistência',
    'Mantenha foco em 3-4 metas principais no próximo mês',
    'Continue com os hábitos matinais - eles estão funcionando bem',
  ],
};

export const motivationalMessages = [
  'Cada pequeno passo conta. Continue!',
  'Você está 20% mais perto das suas metas esta semana.',
  'Consistência é a chave. Você está no caminho certo!',
  'Seu progresso de hoje é o resultado de ontem. Continue assim!',
  'Pequenas vitórias diárias constroem grandes conquistas.',
];
