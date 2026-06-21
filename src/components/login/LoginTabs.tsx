import { User, Phone, CreditCard } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export type LoginMethod = 'memberId' | 'phone' | 'idCard';

interface LoginTabsProps {
  activeTab: LoginMethod;
  onTabChange: (tab: LoginMethod) => void;
}

const LoginTabs = ({ activeTab, onTabChange }: LoginTabsProps) => {
  const { t, isOverseas } = useLanguage();

  const tabs = [
    { id: 'memberId' as LoginMethod, label: t.login.tabs.memberId, icon: User },
    { id: 'phone' as LoginMethod, label: t.login.tabs.phone, icon: Phone },
    { id: 'idCard' as LoginMethod, label: t.login.tabs.idCard, icon: CreditCard },
  ];

  const visibleTabs = isOverseas ? tabs.filter((tab) => tab.id !== 'phone') : tabs;

  const getTabPosition = () => {
    const index = visibleTabs.findIndex((tab) => tab.id === activeTab);
    return `${(index * 100) / visibleTabs.length}%`;
  };

  return (
    <div className="relative mb-6">
      <div className="flex border-b border-gray-200">
        {visibleTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium transition-all ${
                isActive ? 'text-navy-900' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
      <div
        className="absolute bottom-0 h-0.5 bg-gradient-to-r from-gold-500 to-gold-400 tab-indicator"
        style={{
          width: `${100 / visibleTabs.length}%`,
          left: getTabPosition(),
        }}
      />
    </div>
  );
};

export default LoginTabs;
