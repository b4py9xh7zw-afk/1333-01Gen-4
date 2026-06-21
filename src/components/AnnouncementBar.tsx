import { useState } from 'react';
import { X, AlertTriangle, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { mockAnnouncements } from '../data/mockData';

const AnnouncementBar = () => {
  const { t, language } = useLanguage();
  const [isVisible, setIsVisible] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const announcement = mockAnnouncements[0];

  if (!isVisible || !announcement) return null;

  const handleClose = () => {
    setIsVisible(false);
  };

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className="w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 text-white animate-slide-down z-50 relative">
      <div className="container mx-auto px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 animate-pulse-soft" />
          <div className="flex-1 overflow-hidden">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm md:text-base">
                {announcement.title[language]}
              </span>
              {!isCollapsed && (
                <span className="text-white/90 text-sm hidden sm:inline truncate">
                  - {announcement.content[language]}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={toggleCollapse}
            className="hidden sm:flex items-center gap-1 text-xs font-medium hover:underline flex-shrink-0"
          >
            {isCollapsed ? t.announcement.more : t.announcement.close}
            <ChevronRight
              className={`w-4 h-4 transition-transform ${isCollapsed ? '' : 'rotate-90'}`}
            />
          </button>
        </div>
        <button
          onClick={handleClose}
          className="ml-3 p-1 hover:bg-white/20 rounded-md transition-colors flex-shrink-0"
          aria-label={t.announcement.close}
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AnnouncementBar;
