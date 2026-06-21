import { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import LoginTabs, { LoginMethod } from './LoginTabs';
import MemberIdInput from './MemberIdInput';
import PhoneInput from './PhoneInput';
import IdCardInput from './IdCardInput';

const LoginForm = () => {
  const { t, isOverseas } = useLanguage();
  const [activeTab, setActiveTab] = useState<LoginMethod>(isOverseas ? 'memberId' : 'phone');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (data: unknown) => {
    setIsLoading(true);
    console.log('Login data:', data);
    setTimeout(() => {
      setIsLoading(false);
      alert(t.login.title + ' - Demo');
    }, 1000);
  };

  const renderForm = () => {
    switch (activeTab) {
      case 'memberId':
        return <MemberIdInput onSubmit={handleLogin} isLoading={isLoading} />;
      case 'phone':
        return <PhoneInput onSubmit={handleLogin} isLoading={isLoading} />;
      case 'idCard':
        return <IdCardInput onSubmit={handleLogin} isLoading={isLoading} />;
      default:
        return null;
    }
  };

  return (
    <div className="glass-card rounded-2xl p-8 shadow-glass animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-navy-900 font-display">{t.login.title}</h2>
        <p className="text-gray-500 mt-2 text-sm">{t.login.subtitle}</p>
      </div>

      <LoginTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {renderForm()}

      <div className="mt-6 text-center text-sm text-gray-500">
        {t.login.noAccount}{' '}
        <button className="text-gold-500 font-medium hover:text-gold-600">
          {t.login.registerNow}
        </button>
      </div>
    </div>
  );
};

export default LoginForm;
