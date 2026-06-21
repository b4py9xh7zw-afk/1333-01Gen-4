import { useState } from 'react';
import { Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface PhoneInputProps {
  onSubmit: (data: { phone: string; code: string }) => void;
  isLoading?: boolean;
}

const PhoneInput = ({ onSubmit, isLoading }: PhoneInputProps) => {
  const { t } = useLanguage();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(0);

  const handleGetCode = () => {
    if (countdown > 0 || !phone) return;
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ phone, code });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.phone.label}
        </label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.login.phone.placeholder}
            className="input-field w-full pl-10 pr-4 py-3 text-gray-900"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.phone.code}
        </label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={t.login.phone.codePlaceholder}
              className="input-field w-full pl-10 pr-4 py-3 text-gray-900"
            />
          </div>
          <button
            type="button"
            onClick={handleGetCode}
            disabled={countdown > 0}
            className={`px-4 py-3 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              countdown > 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
            }`}
          >
            {countdown > 0 ? `${countdown}${t.login.phone.resend}` : t.login.phone.getCode}
          </button>
        </div>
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

export default PhoneInput;
