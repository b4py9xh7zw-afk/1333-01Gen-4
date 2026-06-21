import { useState } from 'react';
import { CreditCard, Lock, Eye, EyeOff, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface IdCardInputProps {
  onSubmit: (data: { idType: string; idNumber: string; password: string }) => void;
  isLoading?: boolean;
}

const IdCardInput = ({ onSubmit, isLoading }: IdCardInputProps) => {
  const { t } = useLanguage();
  const [idType, setIdType] = useState<'idCard' | 'passport'>('idCard');
  const [idNumber, setIdNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const idTypes = [
    { value: 'idCard' as const, label: t.login.idCard.idCard },
    { value: 'passport' as const, label: t.login.idCard.passport },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ idType, idNumber, password });
  };

  const selectedType = idTypes.find((type) => type.value === idType);

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.idCard.type}
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowDropdown(!showDropdown)}
            className="input-field w-full px-4 py-3 text-left text-gray-900 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-gray-400" />
              <span>{selectedType?.label}</span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform ${showDropdown ? 'rotate-180' : ''}`}
            />
          </button>
          {showDropdown && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 overflow-hidden">
              {idTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => {
                    setIdType(type.value);
                    setShowDropdown(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 ${
                    idType === type.value ? 'bg-gold-50 text-gold-600' : 'text-gray-700'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.idCard.label}
        </label>
        <div className="relative">
          <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            placeholder={t.login.idCard.placeholder}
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
        <span />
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

export default IdCardInput;
