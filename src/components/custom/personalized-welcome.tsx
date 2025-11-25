'use client';

import { useEffect, useState } from 'react';
import { Target, Sparkles, TrendingUp, X } from 'lucide-react';

interface UserProfile {
  name?: string;
  mainGoal?: string;
  focusAreas?: string[];
  experience?: string;
  commitment?: string;
  challenges?: string[];
}

interface PersonalizedWelcomeProps {
  onClose: () => void;
}

export function PersonalizedWelcome({ onClose }: PersonalizedWelcomeProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const savedProfile = localStorage.getItem('nextstep_profile');
    const welcomeShown = localStorage.getItem('nextstep_welcome_shown');
    
    if (savedProfile && !welcomeShown) {
      setProfile(JSON.parse(savedProfile));
      setShow(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('nextstep_welcome_shown', 'true');
    setShow(false);
    onClose();
  };

  if (!show || !profile) return null;

  // Mapear valores para textos legíveis
  const goalMap: Record<string, string> = {
    health: 'melhorar saúde e bem-estar',
    career: 'crescer na carreira',
    finance: 'organizar finanças',
    learning: 'aprender algo novo',
    relationships: 'melhorar relacionamentos',
    balance: 'encontrar equilíbrio',
  };

  const areaMap: Record<string, string> = {
    health: 'Saúde',
    career: 'Carreira',
    finance: 'Financeiro',
    learning: 'Estudos',
    relationships: 'Relacionamentos',
    mental: 'Saúde Mental',
  };

  const experienceMap: Record<string, { title: string; tip: string }> = {
    never: {
      title: 'Começando do zero',
      tip: 'Comece com 1-2 hábitos simples. Consistência é mais importante que quantidade.',
    },
    few: {
      title: 'Já tentou algumas vezes',
      tip: 'Foque em metas específicas e mensuráveis. Acompanhe seu progresso diariamente.',
    },
    many: {
      title: 'Persistente',
      tip: 'Você já sabe o que funciona. Use o NextStep para manter tudo organizado.',
    },
    expert: {
      title: 'Experiente',
      tip: 'Otimize seus hábitos existentes e adicione novos desafios gradualmente.',
    },
  };

  const commitmentMap: Record<string, string> = {
    '5-10': '5-10 minutos diários',
    '15-30': '15-30 minutos diários',
    '30-60': '30-60 minutos diários',
    '60+': 'mais de 1 hora diária',
  };

  const mainGoalText = profile.mainGoal ? goalMap[profile.mainGoal] : '';
  const focusAreasText = profile.focusAreas?.map(area => areaMap[area]).join(', ') || '';
  const experienceInfo = profile.experience ? experienceMap[profile.experience] : null;
  const commitmentText = profile.commitment ? commitmentMap[profile.commitment] : '';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#111827]">
                  Bem-vindo{profile.name ? `, ${profile.name}` : ''}! 🎉
                </h2>
                <p className="text-sm text-[#6B7280]">Sua jornada está personalizada</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="text-[#6B7280] hover:text-[#111827] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Resumo do perfil */}
          <div className="bg-gradient-to-r from-[#4F46E5]/10 to-[#6366F1]/10 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#4F46E5]" />
              <h3 className="font-bold text-[#111827]">Seu Objetivo Principal</h3>
            </div>
            <p className="text-[#6B7280] capitalize">{mainGoalText}</p>
          </div>

          {/* Áreas de foco */}
          {focusAreasText && (
            <div className="space-y-3">
              <h3 className="font-bold text-[#111827]">Áreas de Foco</h3>
              <div className="flex flex-wrap gap-2">
                {profile.focusAreas?.map((area) => (
                  <span
                    key={area}
                    className="px-4 py-2 bg-[#4F46E5]/10 text-[#4F46E5] rounded-full text-sm font-medium"
                  >
                    {areaMap[area]}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Recomendação personalizada */}
          {experienceInfo && (
            <div className="bg-[#22C55E]/10 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#22C55E]" />
                <h3 className="font-bold text-[#111827]">{experienceInfo.title}</h3>
              </div>
              <p className="text-[#6B7280]">{experienceInfo.tip}</p>
            </div>
          )}

          {/* Compromisso de tempo */}
          {commitmentText && (
            <div className="space-y-2">
              <h3 className="font-bold text-[#111827]">Seu Compromisso</h3>
              <p className="text-[#6B7280]">
                Você pode dedicar <strong>{commitmentText}</strong> para seus objetivos.
                Vamos criar um plano que se encaixe perfeitamente na sua rotina!
              </p>
            </div>
          )}

          {/* Sugestões iniciais */}
          <div className="border-t border-gray-200 pt-6 space-y-4">
            <h3 className="font-bold text-[#111827]">Próximos Passos Recomendados</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="font-medium text-[#111827]">Defina suas primeiras metas</p>
                  <p className="text-sm text-[#6B7280]">
                    Comece com 1-3 metas específicas e alcançáveis
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                <span className="text-2xl">✅</span>
                <div>
                  <p className="font-medium text-[#111827]">Escolha seus hábitos</p>
                  <p className="text-sm text-[#6B7280]">
                    Selecione 2-3 hábitos diários para começar
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                <span className="text-2xl">📅</span>
                <div>
                  <p className="font-medium text-[#111827]">Planeje sua semana</p>
                  <p className="text-sm text-[#6B7280]">
                    Defina ações concretas para os próximos 7 dias
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={handleClose}
            className="w-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white py-4 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Começar minha jornada
          </button>
        </div>
      </div>
    </div>
  );
}
