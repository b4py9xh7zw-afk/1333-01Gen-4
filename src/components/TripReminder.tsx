import { Plane, Clock, MapPin, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { mockTripInfo } from '../data/mockData';

interface TripReminderProps {
  onViewDetail: () => void;
}

const TripReminder = ({ onViewDetail }: TripReminderProps) => {
  const { t, language } = useLanguage();
  const trip = mockTripInfo;

  const statusConfig = {
    'on-time': { color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    delayed: { color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
    boarding: { color: 'text-sky-400', bg: 'bg-sky-500/10', border: 'border-sky-500/20' },
  };

  const status = statusConfig[trip.status];

  return (
    <div className="glass-card-dark rounded-2xl p-6 shadow-card hover-lift animate-slide-up" style={{ animationDelay: '0.3s' }}>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-white">{t.trip.title}</h3>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.color} ${status.bg} ${status.border} border`}>
          {t.trip.status[trip.status]}
        </span>
      </div>

      <div className="mb-5">
        <div className="flex items-center justify-between">
          <div className="text-center">
            <div className="text-2xl font-bold text-white font-display">{trip.departureTime}</div>
            <div className="text-sm text-navy-400 mt-1">{trip.departureCode}</div>
            <div className="text-xs text-navy-500 mt-0.5 max-w-24 truncate" title={trip.departure}>
              {language === 'zh' ? trip.departure : trip.departureCode}
            </div>
          </div>

          <div className="flex-1 px-4 flex flex-col items-center">
            <div className="text-xs text-gold-400 font-medium mb-1.5">{trip.flightNo}</div>
            <div className="w-full flex items-center">
              <div className="w-2 h-2 rounded-full bg-gold-400" />
              <div className="flex-1 h-px bg-gradient-to-r from-gold-400 to-navy-600 relative">
                <Plane className="w-4 h-4 text-gold-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div className="w-2 h-2 rounded-full bg-navy-600" />
            </div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold text-white font-display">{trip.arrivalTime}</div>
            <div className="text-sm text-navy-400 mt-1">{trip.arrivalCode}</div>
            <div className="text-xs text-navy-500 mt-0.5 max-w-24 truncate" title={trip.arrival}>
              {language === 'zh' ? trip.arrival : trip.arrivalCode}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4 text-sm">
        <div className="flex items-center gap-1.5 text-navy-400">
          <Clock className="w-4 h-4" />
          <span>{trip.date}</span>
        </div>
        {trip.gate && (
          <div className="flex items-center gap-1.5 text-navy-400">
            <MapPin className="w-4 h-4" />
            <span>
              {t.trip.gate}: {trip.gate}
            </span>
          </div>
        )}
      </div>

      <button
        onClick={onViewDetail}
        className="w-full py-2.5 rounded-lg bg-navy-700/50 text-white text-sm font-medium hover:bg-navy-600/50 transition-all flex items-center justify-center gap-2 active:scale-98"
      >
        {t.trip.detail}
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default TripReminder;
