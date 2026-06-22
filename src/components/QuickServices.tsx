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
  { id: 'change', icon: 'RefreshCw', labelKey: 'change' as const, isImplemented: true },
  { id: 'refund', icon: 'Undo2', labelKey: 'refund' as const, isImplemented: false },
  { id: 'checkin', icon: 'PlaneTakeoff', labelKey: 'checkin' as const, isImplemented: false },
  { id: 'seat', icon: 'Armchair', labelKey: 'seat' as const, isImplemented: false },
  { id: 'baggage', icon: 'Luggage', labelKey: 'baggage' as const, isImplemented: false },
  { id: 'meal', icon: 'UtensilsCrossed', labelKey: 'meal' as const, isImplemented: false },
  { id: 'lounge', icon: 'Sofa', labelKey: 'lounge' as const, isImplemented: false },
  { id: 'upgrade', icon: 'TrendingUp', labelKey: 'upgrade' as const, isImplemented: false },
] as const;

interface QuickServicesProps {
  onServiceClick: (id: string, label: string, isImplemented: boolean) => void;
}

const QuickServices = ({ onServiceClick }: QuickServicesProps) => {
  const { t, language } = useLanguage();

  return (
    <div className="glass-card-dark rounded-2xl p-6 shadow-card animate-slide-up" style={{ animationDelay: '0.4s' }}>
      <h3 className="text-lg font-semibold text-white mb-5">{t.services.title}</h3>

      <div className="grid grid-cols-4 gap-3">
        {quickServices.map((service) => {
          const Icon = iconMap[service.icon];
          const label = t.services[service.labelKey];
          return (
            <button
              key={service.id}
              onClick={() => onServiceClick(service.id, label, service.isImplemented)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white/5 transition-all group active:scale-95"
            >
              <div className="w-12 h-12 rounded-xl bg-navy-700/50 flex items-center justify-center text-gold-400 group-hover:bg-gold-500/20 group-hover:text-gold-300 transition-all">
                {Icon && <Icon className="w-5 h-5" />}
              </div>
              <span className="text-xs text-navy-300 group-hover:text-white transition-colors text-center leading-tight">
                {language === 'zh' ? label : label.split(' ').slice(0, 2).join(' ')}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickServices;
