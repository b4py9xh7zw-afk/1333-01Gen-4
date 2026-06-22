import { useState } from 'react';
import { User, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { createValidators } from '../../lib/utils';

interface MemberIdInputProps {
  onSubmit: (data: { memberId: string; password: string }) => void;
  isLoading?: boolean;
}

const MemberIdInput = ({ onSubmit, isLoading }: MemberIdInputProps) => {
  const { t, language } = useLanguage();
  const validators = createValidators(language);

  const [memberId, setMemberId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ memberId?: string; password?: string }>({});
  const [touched, setTouched] = useState<{ memberId: boolean; password: boolean }>({
    memberId: false,
    password: false,
  });

  const validateField = (field: 'memberId' | 'password') => {
    const newErrors = { ...errors };
    if (field === 'memberId') {
      newErrors.memberId = validators.memberId(memberId) ?? undefined;
    } else if (field === 'password') {
      newErrors.password = validators.password(password) ?? undefined;
    }
    setErrors(newErrors);
    return !newErrors[field];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ memberId: true, password: true });

    const memberIdError = validators.memberId(memberId);
    const passwordError = validators.password(password);

    if (memberIdError || passwordError) {
      setErrors({
        memberId: memberIdError ?? undefined,
        password: passwordError ?? undefined,
      });
      return;
    }

    onSubmit({ memberId, password });
  };

  const inputClass = (field: 'memberId' | 'password') =>
    `input-field w-full ${
      touched[field] && errors[field]
        ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
        : ''
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in" noValidate>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.memberId.label}
        </label>
        <div className="relative">
          <User
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
              touched.memberId && errors.memberId ? 'text-red-400' : 'text-gray-400'
            }`}
          />
          <input
            type="text"
            value={memberId}
            onChange={(e) => setMemberId(e.target.value)}
            onBlur={() => {
              setTouched((p) => ({ ...p, memberId: true }));
              validateField('memberId');
            }}
            placeholder={t.login.memberId.placeholder}
            className={`${inputClass('memberId')} pl-10 pr-4 py-3 text-gray-900`}
          />
        </div>
        {touched.memberId && errors.memberId && (
          <div className="mt-1.5 flex items-center gap-1 text-red-500 text-xs">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.memberId}</span>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.password.label}
        </label>
        <div className="relative">
          <Lock
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
              touched.password && errors.password ? 'text-red-400' : 'text-gray-400'
            }`}
          />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => {
              setTouched((p) => ({ ...p, password: true }));
              validateField('password');
            }}
            placeholder={t.login.password.placeholder}
            className={`${inputClass('password')} pl-10 pr-10 py-3 text-gray-900`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {touched.password && errors.password && (
          <div className="mt-1.5 flex items-center gap-1 text-red-500 text-xs">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.password}</span>
          </div>
        )}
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
        className="btn-primary w-full py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? t.login.logging : t.login.submit}
      </button>
    </form>
  );
};

export default MemberIdInput;
