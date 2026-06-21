import {
  RefreshCw,
  Undo2,
  PlaneTakeoff,
  Armchair,
  Luggage,
  UtensilsCrossed,
  Sofa,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  RefreshCw,
  Undo2,
  PlaneTakeoff,
  Armchair,
  Luggage,
  UtensilsCrossed,
  Sofa,
  TrendingUp,
};

const quickServices = [
  { id: 'change', icon: 'RefreshCw', labelKey: 'change' as const },
  { id: 'refund', icon: 'Undo2', labelKey: 'refund' as const },
  { id: 'checkin', icon: 'PlaneTakeoff', labelKey: 'checkin' as const },
  { id: 'seat', icon: 'Armchair', labelKey: 'seat' as const },
  { id: 'baggage', icon: 'Luggage', labelKey: 'baggage' as const },
  { id: 'meal', icon: 'UtensilsCrossed', labelKey: 'meal' as const },
  { id: 'lounge', icon: 'Sofa', labelKey: 'lounge' as const },
  { id: 'upgrade', icon: 'TrendingUp', labelKey: 'upgrade' as const },
];

const QuickServices = () => {
  const { t } = useLanguage();

  return (
    <div className="glass-card-dark rounded-2xl p-6 shadow-card animate-slide-up" style={{ animationDelay: '0.4s' }}>
      <h3 className="text-lg font-semibold text-white mb-5">{t.services.title}</h3>

      <div className="grid grid-cols-4 gap-3">
        {quickServices.map((service) => {
          const Icon = iconMap[service.icon];
          return (
            <button
              key={service.id}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-navy-700/50 flex items-center justify-center text-gold-400 group-hover:bg-gold-500/20 group-hover:text-gold-300 transition-all">
                {Icon && <Icon className="w-5 h-5" />}
              </div>
              <span className="text-xs text-navy-300 group-hover:text-white transition-colors text-center">
                {t.services[service.labelKey]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickServices;
