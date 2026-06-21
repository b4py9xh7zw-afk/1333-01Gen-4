import { Gem, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { mockMemberInfo, levelConfig } from '../data/mockData';

const PointsCard = () => {
  const { t, language } = useLanguage();
  const memberInfo = mockMemberInfo;
  const levelInfo = levelConfig[memberInfo.level];

  return (
    <div className="glass-card-dark rounded-2xl p-6 shadow-card hover-lift animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">{t.points.title}</h3>
        <div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
          style={{
            backgroundColor: `${levelInfo.color}20`,
            color: levelInfo.color,
            border: `1px solid ${levelInfo.color}40`,
          }}
        >
          <Gem className="w-3.5 h-3.5" />
          <span>{levelInfo.label[language]}</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-3xl font-bold text-gradient-gold font-display">
          {memberInfo.points.toLocaleString()}
        </div>
        <div className="text-sm text-navy-300 mt-1">{t.points.current}</div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-navy-400">{t.points.next}</span>
          <span className="text-gold-400 font-medium">
            {(memberInfo.nextLevelPoints - memberInfo.points).toLocaleString()} pts
          </span>
        </div>
        <div className="w-full h-2 bg-navy-800 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: `${memberInfo.levelProgress}%`,
              background: `linear-gradient(90deg, ${levelInfo.color}, ${levelInfo.color}dd)`,
            }}
          />
        </div>
      </div>

      <button className="w-full py-2.5 rounded-lg border border-gold-500/30 text-gold-400 text-sm font-medium hover:bg-gold-500/10 transition-all flex items-center justify-center gap-2">
        <TrendingUp className="w-4 h-4" />
        {t.points.viewAll}
      </button>
    </div>
  );
};

export default PointsCard;
