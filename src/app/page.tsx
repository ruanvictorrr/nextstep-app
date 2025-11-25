'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { NextStepLogoWithText } from '@/components/custom/logo';
import { PersonalizedWelcome } from '@/components/custom/personalized-welcome';
import { 
  Home, Target, Calendar, CheckSquare, BookOpen, 
  Sparkles, Crown, Plus, TrendingUp, Award, 
  Clock, ChevronRight, X, Check, Star, BarChart3
} from 'lucide-react';
import { 
  mockGoals, mockHabits, mockReflections, mockContents, 
  mockMonthlyReport, mockMonthlyPlan, motivationalMessages 
} from '@/lib/data';
import type { Goal, Habit, Reflection, Content, PlanType } from '@/lib/types';

export default function NextStepApp() {
  const router = useRouter();
  
  // Verificar se usuário completou onboarding
  useEffect(() => {
    const onboardingCompleted = localStorage.getItem('nextstep_onboarding_completed');
    if (!onboardingCompleted) {
      router.push('/onboarding');
    }
  }, [router]);
  
  // Estado global
  const [activeTab, setActiveTab] = useState<'dashboard' | 'goals' | 'plans' | 'habits' | 'journal' | 'content' | 'reports'>('dashboard');
  const [userPlan, setUserPlan] = useState<PlanType>('free');
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  
  // Estados de dados
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [habits, setHabits] = useState<Habit[]>(mockHabits);
  const [reflections, setReflections] = useState<Reflection[]>(mockReflections);
  
  // Estados de formulários
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [showHabitForm, setShowHabitForm] = useState(false);
  const [showReflectionForm, setShowReflectionForm] = useState(false);

  // Verificação de limites do plano Free
  const canAddGoal = userPlan === 'premium' || goals.length < 3;
  const canAddHabit = userPlan === 'premium' || habits.length < 3;

  // Mensagem motivacional aleatória
  const todayMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

  // ============= COMPONENTES INTERNOS =============

  // Header
  const Header = () => (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <NextStepLogoWithText />
        <button
          onClick={() => setShowPremiumModal(true)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
            userPlan === 'premium'
              ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
              : 'bg-[#4F46E5] text-white hover:bg-[#4338CA]'
          }`}
        >
          <Crown className="w-4 h-4" />
          <span className="hidden sm:inline">{userPlan === 'premium' ? 'Premium' : 'Ativar Premium'}</span>
        </button>
      </div>
    </header>
  );

  // Bottom Navigation (Mobile-first)
  const BottomNav = () => {
    const navItems = [
      { id: 'dashboard', icon: Home, label: 'Início' },
      { id: 'goals', icon: Target, label: 'Metas' },
      { id: 'plans', icon: Calendar, label: 'Planos' },
      { id: 'habits', icon: CheckSquare, label: 'Hábitos' },
      { id: 'journal', icon: BookOpen, label: 'Diário' },
    ];

    return (
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 md:hidden">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 transition-colors ${
                activeTab === item.id ? 'text-[#4F46E5]' : 'text-[#6B7280]'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    );
  };

  // Sidebar Navigation (Desktop)
  const SidebarNav = () => {
    const navItems = [
      { id: 'dashboard', icon: Home, label: 'Dashboard' },
      { id: 'goals', icon: Target, label: 'Metas' },
      { id: 'plans', icon: Calendar, label: 'Planos' },
      { id: 'habits', icon: CheckSquare, label: 'Hábitos' },
      { id: 'journal', icon: BookOpen, label: 'Diário' },
      { id: 'content', icon: Sparkles, label: 'Conteúdos', premium: true },
      { id: 'reports', icon: BarChart3, label: 'Relatórios', premium: true },
    ];

    return (
      <aside className="hidden md:block w-64 bg-white border-r border-gray-200 fixed left-0 top-[73px] bottom-0 overflow-y-auto">
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.premium && userPlan === 'free') {
                  setShowPremiumModal(true);
                } else {
                  setActiveTab(item.id as any);
                }
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id
                  ? 'bg-[#4F46E5] text-white'
                  : 'text-[#6B7280] hover:bg-gray-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {item.premium && userPlan === 'free' && (
                <Crown className="w-4 h-4 ml-auto text-yellow-500" />
              )}
            </button>
          ))}
        </nav>
      </aside>
    );
  };

  // ============= TELAS =============

  // Dashboard
  const DashboardScreen = () => (
    <div className="space-y-6">
      {/* Mensagem motivacional */}
      <div className="nextstep-gradient text-white p-6 rounded-2xl">
        <div className="flex items-start gap-3">
          <Sparkles className="w-6 h-6 flex-shrink-0 mt-1" />
          <div>
            <h2 className="text-xl font-bold mb-2">Olá! Pronto para o próximo passo?</h2>
            <p className="text-white/90">{todayMessage}</p>
          </div>
        </div>
      </div>

      {/* Progresso geral */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="nextstep-card p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#4F46E5]/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-[#4F46E5]" />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Metas Ativas</p>
              <p className="text-2xl font-bold text-[#111827]">{goals.length}</p>
            </div>
          </div>
        </div>

        <div className="nextstep-card p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-[#22C55E]/10 flex items-center justify-center">
              <CheckSquare className="w-5 h-5 text-[#22C55E]" />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Hábitos</p>
              <p className="text-2xl font-bold text-[#111827]">{habits.length}</p>
            </div>
          </div>
        </div>

        <div className="nextstep-card p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
              <Award className="w-5 h-5 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-[#6B7280]">Consistência</p>
              <p className="text-2xl font-bold text-[#111827]">
                {Math.round(habits.reduce((acc, h) => acc + h.consistency, 0) / habits.length)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Metas em destaque */}
      <div className="nextstep-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#111827]">Metas do Mês</h3>
          <button
            onClick={() => setActiveTab('goals')}
            className="text-[#4F46E5] text-sm font-medium flex items-center gap-1"
          >
            Ver todas <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-4">
          {goals.slice(0, 3).map((goal) => (
            <div key={goal.id} className="space-y-2">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-medium text-[#111827]">{goal.what}</p>
                  <p className="text-sm text-[#6B7280]">{goal.category}</p>
                </div>
                <span className="text-sm font-bold text-[#22C55E]">{goal.progress}%</span>
              </div>
              <div className="nextstep-progress-bar">
                <div className="nextstep-progress-fill" style={{ width: `${goal.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hábitos de hoje */}
      <div className="nextstep-card p-6">
        <h3 className="text-lg font-bold text-[#111827] mb-4">Hábitos de Hoje</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {habits.map((habit) => (
            <button
              key={habit.id}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border-2 border-gray-200 hover:border-[#4F46E5] transition-all"
            >
              <span className="text-3xl">{habit.icon}</span>
              <span className="text-sm font-medium text-[#111827]">{habit.name}</span>
              <span className="text-xs text-[#6B7280]">{habit.streak} dias</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // Tela de Metas
  const GoalsScreen = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#111827]">Minhas Metas</h1>
        <button
          onClick={() => {
            if (!canAddGoal) {
              setShowPremiumModal(true);
            } else {
              setShowGoalForm(true);
            }
          }}
          className="nextstep-btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Adicionar Meta</span>
        </button>
      </div>

      {!canAddGoal && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
          <Crown className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-yellow-800">
              Você atingiu o limite de 3 metas no plano gratuito.
            </p>
            <button
              onClick={() => setShowPremiumModal(true)}
              className="text-sm text-yellow-700 underline mt-1"
            >
              Ative o Premium para metas ilimitadas
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {goals.map((goal) => (
          <div key={goal.id} className="nextstep-card p-5 space-y-3">
            <div className="flex items-start justify-between">
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#4F46E5]/10 text-[#4F46E5]">
                {goal.category}
              </span>
              <span className="text-xs text-[#6B7280]">{goal.timeframe}</span>
            </div>
            <h3 className="font-bold text-[#111827]">{goal.what}</h3>
            <p className="text-sm text-[#6B7280]">{goal.why}</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#6B7280]">Progresso</span>
                <span className="font-bold text-[#22C55E]">{goal.progress}%</span>
              </div>
              <div className="nextstep-progress-bar">
                <div className="nextstep-progress-fill" style={{ width: `${goal.progress}%` }} />
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#6B7280]">
              <Clock className="w-4 h-4" />
              Até {new Date(goal.deadline).toLocaleDateString('pt-BR')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Tela de Planos
  const PlansScreen = () => (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#111827]">Plano Mensal</h1>

      {/* Foco do mês */}
      <div className="nextstep-card p-6">
        <h2 className="text-lg font-bold text-[#111827] mb-3">Foco do Mês</h2>
        <p className="text-[#6B7280] mb-4">{mockMonthlyPlan.focus}</p>
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#111827]">Ações Principais:</p>
          {mockMonthlyPlan.mainActions.map((action, idx) => (
            <div key={idx} className="flex items-center gap-2 text-sm text-[#6B7280]">
              <Check className="w-4 h-4 text-[#22C55E]" />
              {action}
            </div>
          ))}
        </div>
      </div>

      {/* Ações semanais */}
      <div className="nextstep-card p-6">
        <h2 className="text-lg font-bold text-[#111827] mb-4">Ações Semanais</h2>
        <div className="space-y-3">
          {mockMonthlyPlan.weeklyActions.map((action) => (
            <div key={action.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50">
              <input
                type="checkbox"
                checked={action.completed}
                className="w-5 h-5 rounded border-gray-300 text-[#4F46E5] focus:ring-[#4F46E5]"
                readOnly
              />
              <div className="flex-1">
                <p className={`text-sm font-medium ${action.completed ? 'line-through text-[#6B7280]' : 'text-[#111827]'}`}>
                  {action.action}
                </p>
                <p className="text-xs text-[#6B7280]">Semana {action.week}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Tela de Hábitos
  const HabitsScreen = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#111827]">Controle de Hábitos</h1>
        <button
          onClick={() => {
            if (!canAddHabit) {
              setShowPremiumModal(true);
            } else {
              setShowHabitForm(true);
            }
          }}
          className="nextstep-btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Adicionar Hábito</span>
        </button>
      </div>

      {!canAddHabit && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
          <Crown className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-yellow-800">
              Você atingiu o limite de 3 hábitos no plano gratuito.
            </p>
            <button
              onClick={() => setShowPremiumModal(true)}
              className="text-sm text-yellow-700 underline mt-1"
            >
              Ative o Premium para hábitos ilimitados
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {habits.map((habit) => (
          <div key={habit.id} className="nextstep-card p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl">{habit.icon}</div>
              <div className="flex-1">
                <h3 className="font-bold text-[#111827]">{habit.name}</h3>
                <p className="text-sm text-[#6B7280]">Sequência de {habit.streak} dias</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-[#22C55E]">{habit.consistency}%</p>
                <p className="text-xs text-[#6B7280]">Consistência</p>
              </div>
            </div>
            <div className="nextstep-progress-bar">
              <div className="nextstep-progress-fill" style={{ width: `${habit.consistency}%` }} />
            </div>
            <div className="mt-4 flex gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                <div
                  key={day}
                  className={`flex-1 h-10 rounded-lg ${
                    day <= 4 ? 'bg-[#22C55E]' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Tela de Diário
  const JournalScreen = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#111827]">Diário de Reflexões</h1>
        <button
          onClick={() => setShowReflectionForm(true)}
          className="nextstep-btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Registrar Hoje</span>
        </button>
      </div>

      <div className="space-y-4">
        {reflections.map((reflection) => (
          <div key={reflection.id} className="nextstep-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[#111827]">
                {new Date(reflection.date).toLocaleDateString('pt-BR', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long' 
                })}
              </h3>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= reflection.dayRating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-[#111827] mb-1">✨ Pontos Positivos</p>
                <p className="text-sm text-[#6B7280]">{reflection.positives}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-[#111827] mb-1">💪 Desafios</p>
                <p className="text-sm text-[#6B7280]">{reflection.challenges}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-[#111827] mb-1">🎯 Para Amanhã</p>
                <p className="text-sm text-[#6B7280]">{reflection.tomorrow}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Tela de Conteúdos (Premium)
  const ContentScreen = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-[#111827]">Conteúdos Exclusivos</h1>
        <Crown className="w-6 h-6 text-yellow-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockContents.map((content) => (
          <div key={content.id} className="nextstep-card p-6 space-y-3">
            <div className="flex items-start justify-between">
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#4F46E5]/10 text-[#4F46E5]">
                {content.category}
              </span>
              {content.isPremium && (
                <Crown className="w-4 h-4 text-yellow-500" />
              )}
            </div>
            <h3 className="font-bold text-[#111827]">{content.title}</h3>
            <p className="text-sm text-[#6B7280]">{content.excerpt}</p>
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                <Clock className="w-4 h-4" />
                {content.duration}
              </div>
              <button className="text-sm font-medium text-[#4F46E5] hover:text-[#4338CA]">
                Ler agora →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Tela de Relatórios (Premium)
  const ReportsScreen = () => (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold text-[#111827]">Relatório Mensal</h1>
        <Crown className="w-6 h-6 text-yellow-500" />
      </div>

      {/* Resumo geral */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="nextstep-card p-5">
          <p className="text-sm text-[#6B7280] mb-1">Metas Concluídas</p>
          <p className="text-3xl font-bold text-[#111827]">
            {mockMonthlyReport.goalsCompleted}/{mockMonthlyReport.goalsPlanned}
          </p>
        </div>
        <div className="nextstep-card p-5">
          <p className="text-sm text-[#6B7280] mb-1">Consistência</p>
          <p className="text-3xl font-bold text-[#22C55E]">{mockMonthlyReport.habitsConsistency}%</p>
        </div>
        <div className="nextstep-card p-5">
          <p className="text-sm text-[#6B7280] mb-1">Melhor Semana</p>
          <p className="text-3xl font-bold text-[#111827]">#{mockMonthlyReport.bestWeek}</p>
        </div>
        <div className="nextstep-card p-5">
          <p className="text-sm text-[#6B7280] mb-1">Hábito Destaque</p>
          <p className="text-lg font-bold text-[#111827]">{mockMonthlyReport.mostConsistentHabit}</p>
        </div>
      </div>

      {/* Análise */}
      <div className="nextstep-card p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#111827]">Análise do Mês</h2>
        <p className="text-[#6B7280]">{mockMonthlyReport.summary}</p>
        
        <div className="pt-4 border-t border-gray-100">
          <h3 className="text-sm font-bold text-[#111827] mb-3">Sugestões para o Próximo Mês</h3>
          <ul className="space-y-2">
            {mockMonthlyReport.suggestions.map((suggestion, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-[#6B7280]">
                <TrendingUp className="w-4 h-4 text-[#22C55E] flex-shrink-0 mt-0.5" />
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  // Modal Premium
  const PremiumModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#111827]">NextStep Premium</h2>
                <p className="text-sm text-[#6B7280]">Evolua sem limites</p>
              </div>
            </div>
            <button
              onClick={() => setShowPremiumModal(false)}
              className="text-[#6B7280] hover:text-[#111827]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Benefícios */}
          <div className="space-y-3">
            <h3 className="font-bold text-[#111827]">O que você ganha:</h3>
            {[
              'Metas ilimitadas para todos os seus objetivos',
              'Hábitos ilimitados para transformar sua rotina',
              'Conteúdos exclusivos toda semana',
              'Relatórios mensais completos com insights',
              'Sugestões personalizadas de foco',
              'Análise detalhada do seu progresso',
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#22C55E] flex-shrink-0 mt-0.5" />
                <p className="text-sm text-[#6B7280]">{benefit}</p>
              </div>
            ))}
          </div>

          {/* Preço */}
          <div className="bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white p-6 rounded-xl text-center">
            <p className="text-sm opacity-90 mb-2">Apenas</p>
            <p className="text-4xl font-bold mb-1">R$ 29,90</p>
            <p className="text-sm opacity-90">por mês</p>
          </div>

          {/* CTAs */}
          <div className="space-y-3">
            <button
              onClick={() => {
                setUserPlan('premium');
                setShowPremiumModal(false);
              }}
              className="w-full nextstep-btn-primary py-4 text-lg"
            >
              Começar agora
            </button>
            <button
              onClick={() => setShowPremiumModal(false)}
              className="w-full text-[#6B7280] text-sm hover:text-[#111827]"
            >
              Continuar no plano gratuito
            </button>
          </div>

          <p className="text-xs text-center text-[#6B7280]">
            Cancele quando quiser. Sem compromisso.
          </p>
        </div>
      </div>
    </div>
  );

  // ============= RENDER PRINCIPAL =============

  return (
    <div className="min-h-screen bg-[#F4F4F5]">
      <Header />
      
      <div className="flex">
        <SidebarNav />
        
        <main className="flex-1 md:ml-64 p-4 pb-20 md:pb-8 max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' && <DashboardScreen />}
          {activeTab === 'goals' && <GoalsScreen />}
          {activeTab === 'plans' && <PlansScreen />}
          {activeTab === 'habits' && <HabitsScreen />}
          {activeTab === 'journal' && <JournalScreen />}
          {activeTab === 'content' && (userPlan === 'premium' ? <ContentScreen /> : <DashboardScreen />)}
          {activeTab === 'reports' && (userPlan === 'premium' ? <ReportsScreen /> : <DashboardScreen />)}
        </main>
      </div>

      <BottomNav />
      
      {showPremiumModal && <PremiumModal />}
    </div>
  );
}
