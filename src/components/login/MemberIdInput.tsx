import { useState } from 'react';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface MemberIdInputProps {
  onSubmit: (data: { memberId: string; password: string }) => void;
  isLoading?: boolean;
}

const MemberIdInput = ({ onSubmit, isLoading }: MemberIdInputProps) => {
  const { t } = useLanguage();
  const [memberId, setMemberId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ memberId, password });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.memberId.label}
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={memberId}
            onChange={(e) => setMemberId(e.target.value)}
            placeholder={t.login.memberId.placeholder}
            className="input-field w-full pl-10 pr-4 py-3 text-gray-900"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.password.label}
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t.login.password.placeholder}
            className="input-field w-full pl-10 pr-10 py-3 text-gray-900"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 text-gold-500 focus:ring-gold-500"
          />
          <span className="text-gray-600">{t.login.remember}</span>
        </label>
        <button type="button" className="text-sky-500 hover:text-sky-600">
          {t.login.password.forgot}
        </button>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full py-3.5 text-base"
      >
        {isLoading ? '...' : t.login.submit}
      </button>
    </form>
  );
};

export default MemberIdInput;
