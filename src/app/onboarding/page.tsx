'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { NextStepLogoWithText } from '@/components/custom/logo';
import { 
  ChevronRight, ChevronLeft, Target, Heart, 
  Briefcase, DollarSign, Users, Brain, Check, CheckSquare, Clock
} from 'lucide-react';

// Tipos para o quiz
interface QuizAnswer {
  questionId: string;
  answer: string | string[];
}

interface UserProfile {
  name: string;
  mainGoal: string;
  focusAreas: string[];
  experience: string;
  commitment: string;
  challenges: string[];
}

export default function OnboardingQuiz() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [profile, setProfile] = useState<Partial<UserProfile>>({});

  // Perguntas do quiz
  const questions = [
    {
      id: 'welcome',
      type: 'welcome',
      title: 'Bem-vindo ao NextStep! 🎉',
      subtitle: 'Vamos personalizar sua experiência em 5 passos rápidos.',
      description: 'Conhecer você melhor nos ajuda a criar um plano perfeito para seus objetivos.',
    },
    {
      id: 'name',
      type: 'text',
      question: 'Como podemos te chamar?',
      placeholder: 'Digite seu nome',
      icon: Heart,
    },
    {
      id: 'mainGoal',
      type: 'single',
      question: 'Qual é seu principal objetivo agora?',
      icon: Target,
      options: [
        { value: 'health', label: 'Melhorar saúde e bem-estar', icon: '💪' },
        { value: 'career', label: 'Crescer na carreira', icon: '🚀' },
        { value: 'finance', label: 'Organizar finanças', icon: '💰' },
        { value: 'learning', label: 'Aprender algo novo', icon: '📚' },
        { value: 'relationships', label: 'Melhorar relacionamentos', icon: '❤️' },
        { value: 'balance', label: 'Encontrar equilíbrio', icon: '⚖️' },
      ],
    },
    {
      id: 'focusAreas',
      type: 'multiple',
      question: 'Quais áreas você quer focar? (escolha até 3)',
      icon: Brain,
      maxSelections: 3,
      options: [
        { value: 'health', label: 'Saúde', icon: '🏃' },
        { value: 'career', label: 'Carreira', icon: '💼' },
        { value: 'finance', label: 'Financeiro', icon: '💵' },
        { value: 'learning', label: 'Estudos', icon: '📖' },
        { value: 'relationships', label: 'Relacionamentos', icon: '👥' },
        { value: 'mental', label: 'Saúde Mental', icon: '🧠' },
      ],
    },
    {
      id: 'experience',
      type: 'single',
      question: 'Você já tentou criar hábitos antes?',
      icon: CheckSquare,
      options: [
        { value: 'never', label: 'Nunca tentei', icon: '🆕' },
        { value: 'few', label: 'Tentei algumas vezes', icon: '🔄' },
        { value: 'many', label: 'Tentei várias vezes', icon: '💪' },
        { value: 'expert', label: 'Já tenho bons hábitos', icon: '⭐' },
      ],
    },
    {
      id: 'commitment',
      type: 'single',
      question: 'Quanto tempo por dia você pode dedicar?',
      icon: Clock,
      options: [
        { value: '5-10', label: '5-10 minutos', icon: '⚡' },
        { value: '15-30', label: '15-30 minutos', icon: '🕐' },
        { value: '30-60', label: '30-60 minutos', icon: '⏰' },
        { value: '60+', label: 'Mais de 1 hora', icon: '🔥' },
      ],
    },
    {
      id: 'challenges',
      type: 'multiple',
      question: 'Quais são seus maiores desafios? (escolha até 3)',
      icon: Target,
      maxSelections: 3,
      options: [
        { value: 'consistency', label: 'Manter consistência', icon: '📅' },
        { value: 'motivation', label: 'Falta de motivação', icon: '💫' },
        { value: 'time', label: 'Falta de tempo', icon: '⏱️' },
        { value: 'planning', label: 'Não sei por onde começar', icon: '🗺️' },
        { value: 'tracking', label: 'Acompanhar progresso', icon: '📊' },
        { value: 'overwhelm', label: 'Me sinto sobrecarregado', icon: '😰' },
      ],
    },
  ];

  const totalSteps = questions.length;

  // Handlers
  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleTextAnswer = (value: string) => {
    const questionId = questions[currentStep].id;
    setProfile({ ...profile, [questionId]: value });
    
    const existingIndex = answers.findIndex(a => a.questionId === questionId);
    if (existingIndex >= 0) {
      const newAnswers = [...answers];
      newAnswers[existingIndex] = { questionId, answer: value };
      setAnswers(newAnswers);
    } else {
      setAnswers([...answers, { questionId, answer: value }]);
    }
  };

  const handleSingleChoice = (value: string) => {
    const questionId = questions[currentStep].id;
    setProfile({ ...profile, [questionId]: value });
    
    const existingIndex = answers.findIndex(a => a.questionId === questionId);
    if (existingIndex >= 0) {
      const newAnswers = [...answers];
      newAnswers[existingIndex] = { questionId, answer: value };
      setAnswers(newAnswers);
    } else {
      setAnswers([...answers, { questionId, answer: value }]);
    }
  };

  const handleMultipleChoice = (value: string) => {
    const questionId = questions[currentStep].id;
    const question = questions[currentStep];
    const currentAnswer = answers.find(a => a.questionId === questionId);
    const currentSelections = Array.isArray(currentAnswer?.answer) ? currentAnswer.answer : [];
    
    let newSelections: string[];
    if (currentSelections.includes(value)) {
      newSelections = currentSelections.filter(v => v !== value);
    } else {
      if (question.maxSelections && currentSelections.length >= question.maxSelections) {
        return; // Não permite mais seleções
      }
      newSelections = [...currentSelections, value];
    }
    
    setProfile({ ...profile, [questionId]: newSelections });
    
    const existingIndex = answers.findIndex(a => a.questionId === questionId);
    if (existingIndex >= 0) {
      const newAnswers = [...answers];
      newAnswers[existingIndex] = { questionId, answer: newSelections };
      setAnswers(newAnswers);
    } else {
      setAnswers([...answers, { questionId, answer: newSelections }]);
    }
  };

  const handleComplete = () => {
    // Salvar perfil no localStorage
    localStorage.setItem('nextstep_profile', JSON.stringify(profile));
    localStorage.setItem('nextstep_onboarding_completed', 'true');
    
    // Redirecionar para dashboard
    router.push('/');
  };

  const isStepComplete = () => {
    const question = questions[currentStep];
    const answer = answers.find(a => a.questionId === question.id);
    
    if (question.type === 'welcome') return true;
    if (question.type === 'text') return answer?.answer && (answer.answer as string).trim().length > 0;
    if (question.type === 'single') return !!answer?.answer;
    if (question.type === 'multiple') return Array.isArray(answer?.answer) && answer.answer.length > 0;
    
    return false;
  };

  const getCurrentAnswer = () => {
    const question = questions[currentStep];
    return answers.find(a => a.questionId === question.id);
  };

  // Renderizar pergunta atual
  const renderQuestion = () => {
    const question = questions[currentStep];
    const currentAnswer = getCurrentAnswer();

    if (question.type === 'welcome') {
      return (
        <div className="text-center space-y-6 py-8">
          <div className="w-20 h-20 mx-auto bg-gradient-to-r from-[#4F46E5] to-[#6366F1] rounded-full flex items-center justify-center">
            <Target className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-[#111827] mb-3">{question.title}</h1>
            <p className="text-lg text-[#6B7280] mb-2">{question.subtitle}</p>
            <p className="text-sm text-[#6B7280]">{question.description}</p>
          </div>
        </div>
      );
    }

    if (question.type === 'text') {
      const Icon = question.icon;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            {Icon && <Icon className="w-6 h-6 text-[#4F46E5]" />}
            <h2 className="text-2xl font-bold text-[#111827]">{question.question}</h2>
          </div>
          <input
            type="text"
            placeholder={question.placeholder}
            value={(currentAnswer?.answer as string) || ''}
            onChange={(e) => handleTextAnswer(e.target.value)}
            className="w-full px-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-[#4F46E5] focus:outline-none transition-colors"
            autoFocus
          />
        </div>
      );
    }

    if (question.type === 'single') {
      const Icon = question.icon;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            {Icon && <Icon className="w-6 h-6 text-[#4F46E5]" />}
            <h2 className="text-2xl font-bold text-[#111827]">{question.question}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.options?.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSingleChoice(option.value)}
                className={`p-5 rounded-xl border-2 transition-all text-left ${
                  currentAnswer?.answer === option.value
                    ? 'border-[#4F46E5] bg-[#4F46E5]/5'
                    : 'border-gray-200 hover:border-[#4F46E5]/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{option.icon}</span>
                  <span className="font-medium text-[#111827]">{option.label}</span>
                  {currentAnswer?.answer === option.value && (
                    <Check className="w-5 h-5 text-[#4F46E5] ml-auto" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (question.type === 'multiple') {
      const Icon = question.icon;
      const selectedCount = Array.isArray(currentAnswer?.answer) ? currentAnswer.answer.length : 0;
      return (
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              {Icon && <Icon className="w-6 h-6 text-[#4F46E5]" />}
              <h2 className="text-2xl font-bold text-[#111827]">{question.question}</h2>
            </div>
            {question.maxSelections && (
              <p className="text-sm text-[#6B7280]">
                {selectedCount} de {question.maxSelections} selecionados
              </p>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.options?.map((option) => {
              const isSelected = Array.isArray(currentAnswer?.answer) && 
                currentAnswer.answer.includes(option.value);
              return (
                <button
                  key={option.value}
                  onClick={() => handleMultipleChoice(option.value)}
                  className={`p-5 rounded-xl border-2 transition-all text-left ${
                    isSelected
                      ? 'border-[#4F46E5] bg-[#4F46E5]/5'
                      : 'border-gray-200 hover:border-[#4F46E5]/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{option.icon}</span>
                    <span className="font-medium text-[#111827]">{option.label}</span>
                    {isSelected && (
                      <Check className="w-5 h-5 text-[#4F46E5] ml-auto" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5] flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4 px-4">
        <div className="max-w-3xl mx-auto">
          <NextStepLogoWithText />
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#6B7280]">
              Passo {currentStep + 1} de {totalSteps}
            </span>
            <span className="text-sm font-medium text-[#4F46E5]">
              {Math.round(((currentStep + 1) / totalSteps) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] transition-all duration-300"
              style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            {renderQuestion()}
          </div>
        </div>
      </main>

      {/* Navigation */}
      <div className="bg-white border-t border-gray-200 py-4 px-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              currentStep === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-[#6B7280] hover:bg-gray-100'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Voltar</span>
          </button>

          <button
            onClick={handleNext}
            disabled={!isStepComplete()}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              isStepComplete()
                ? 'bg-[#4F46E5] text-white hover:bg-[#4338CA]'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>{currentStep === totalSteps - 1 ? 'Finalizar' : 'Próximo'}</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
