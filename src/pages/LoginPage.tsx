import { useState } from 'react';
import { Plane, Star, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import AnnouncementBar from '../components/AnnouncementBar';
import LanguageToggle from '../components/LanguageToggle';
import LoginForm from '../components/login/LoginForm';
import PointsCard from '../components/PointsCard';
import TripReminder from '../components/TripReminder';
import QuickServices from '../components/QuickServices';
import ChangeFlightModal from '../components/ChangeFlightModal';
import TripDetailModal from '../components/TripDetailModal';
import ComingSoonModal from '../components/ComingSoonModal';

const LoginPage = () => {
  const { t, isOverseas, language } = useLanguage();

  const [changeFlightOpen, setChangeFlightOpen] = useState(false);
  const [tripDetailOpen, setTripDetailOpen] = useState(false);
  const [comingSoonOpen, setComingSoonOpen] = useState(false);
  const [comingSoonFeature, setComingSoonFeature] = useState('');

  const handleServiceClick = (id: string, label: string, isImplemented: boolean) => {
    if (id === 'change') {
      setChangeFlightOpen(true);
    } else if (id === 'checkin') {
      setTripDetailOpen(true);
    } else if (!isImplemented) {
      setComingSoonFeature(label);
      setComingSoonOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      <AnnouncementBar />

      <header className="py-4 px-6 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-gold-glow">
            <Plane className="w-6 h-6 text-navy-950" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white font-display">{t.brand.name}</h1>
          </div>
        </div>
        <LanguageToggle />
      </header>

      <main className="flex-1 container mx-auto w-full px-4 py-6 md:py-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-2 space-y-6">
              <div className="glass-card-dark rounded-2xl p-8 shadow-card animate-slide-up">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-gold-400" />
                  <span className="text-gold-400 text-sm font-medium">{t.brand.slogan}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white font-display mb-4 leading-tight">
                  {language === 'en' ? 'Your journey' : '开启您的'}
                  <br />
                  <span className="text-gradient-gold">
                    {language === 'en' ? 'begins here' : '尊享旅程'}
                  </span>
                </h2>
                <p className="text-navy-300 text-sm mb-6">
                  {language === 'en'
                    ? 'Sign in to access exclusive member benefits'
                    : '登录会员账户，畅享专属会员权益、里程累积及更多精彩'}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-navy-300 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center">
                      <Star className="w-4 h-4 text-gold-400" />
                    </div>
                    <span>{language === 'en' ? 'Earn miles on every flight' : '每次飞行累积里程积分'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-navy-300 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center">
                      <Star className="w-4 h-4 text-gold-400" />
                    </div>
                    <span>{language === 'en' ? 'Exclusive lounge access' : '尊享贵宾室休息服务'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-navy-300 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-gold-500/20 flex items-center justify-center">
                      <Star className="w-4 h-4 text-gold-400" />
                    </div>
                    <span>{language === 'en' ? 'Priority boarding & upgrades' : '优先登机与升舱特权'}</span>
                  </div>
                </div>
              </div>

              <PointsCard />
            </div>

            <div className="lg:col-span-3 space-y-6">
              <LoginForm />
              
              <div className="grid md:grid-cols-2 gap-6">
                <TripReminder onViewDetail={() => setTripDetailOpen(true)} />
                <QuickServices onServiceClick={handleServiceClick} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 px-6 text-center text-navy-400 text-sm mt-auto">
        <div className="flex items-center justify-center gap-6 mb-3">
          <a href="#" className="hover:text-white transition-colors">{t.footer.about}</a>
          <a href="#" className="hover:text-white transition-colors">{t.footer.contact}</a>
          <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
          <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
        </div>
        <p className="text-navy-500 text-xs">{t.footer.copyright}</p>
      </footer>

      {isOverseas && (
        <div className="fixed bottom-6 right-6 bg-navy-800/90 backdrop-blur-sm text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-slide-up z-50 border border-gold-500/30">
          <Star className="w-5 h-5 text-gold-400" />
          <span className="text-sm">Welcome! English interface available.</span>
        </div>
      )}

      <ChangeFlightModal
        isOpen={changeFlightOpen}
        onClose={() => setChangeFlightOpen(false)}
      />

      <TripDetailModal
        isOpen={tripDetailOpen}
        onClose={() => setTripDetailOpen(false)}
      />

      <ComingSoonModal
        isOpen={comingSoonOpen}
        onClose={() => setComingSoonOpen(false)}
        featureName={comingSoonFeature}
      />
    </div>
  );
};

export default LoginPage;
