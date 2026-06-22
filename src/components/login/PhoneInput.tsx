import { useState } from 'react';
import { Phone, ShieldCheck, AlertCircle, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { createValidators } from '../../lib/utils';

interface PhoneInputProps {
  onSubmit: (data: { phone: string; code: string }) => void;
  isLoading?: boolean;
}

const PhoneInput = ({ onSubmit, isLoading }: PhoneInputProps) => {
  const { t, language } = useLanguage();
  const validators = createValidators(language);

  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [codeSent, setCodeSent] = useState(false);
  const [errors, setErrors] = useState<{ phone?: string; code?: string }>({});
  const [touched, setTouched] = useState<{ phone: boolean; code: boolean }>({
    phone: false,
    code: false,
  });

  const validateField = (field: 'phone' | 'code') => {
    const newErrors = { ...errors };
    if (field === 'phone') {
      newErrors.phone = validators.phone(phone) ?? undefined;
    } else if (field === 'code') {
      newErrors.code = validators.verifyCode(code) ?? undefined;
    }
    setErrors(newErrors);
    return !newErrors[field];
  };

  const handleGetCode = () => {
    setTouched((p) => ({ ...p, phone: true }));
    const phoneError = validators.phone(phone);
    if (phoneError) {
      setErrors((e) => ({ ...e, phone: phoneError ?? undefined }));
      return;
    }

    setCodeSent(true);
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
    setTouched({ phone: true, code: true });

    const phoneError = validators.phone(phone);
    const codeError = validators.verifyCode(code);

    if (phoneError || codeError) {
      setErrors({
        phone: phoneError ?? undefined,
        code: codeError ?? undefined,
      });
      return;
    }

    onSubmit({ phone, code });
  };

  const inputClass = (field: 'phone' | 'code') =>
    `input-field w-full ${
      touched[field] && errors[field]
        ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
        : ''
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in" noValidate>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.phone.label}
        </label>
        <div className="relative">
          <Phone
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
              touched.phone && errors.phone ? 'text-red-400' : 'text-gray-400'
            }`}
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (touched.phone) validateField('phone');
            }}
            onBlur={() => {
              setTouched((p) => ({ ...p, phone: true }));
              validateField('phone');
            }}
            placeholder={t.login.phone.placeholder}
            className={`${inputClass('phone')} pl-10 pr-4 py-3 text-gray-900`}
          />
          {codeSent && !errors.phone && (
            <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
          )}
        </div>
        {touched.phone && errors.phone && (
          <div className="mt-1.5 flex items-center gap-1 text-red-500 text-xs">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.phone}</span>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {t.login.phone.code}
        </label>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <ShieldCheck
              className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
                touched.code && errors.code ? 'text-red-400' : 'text-gray-400'
              }`}
            />
            <input
              type="text"
              value={code}
              onChange={(e) => {
                setCode(e.target.value.replace(/\D/g, ''));
                if (touched.code) validateField('code');
              }}
              onBlur={() => {
                setTouched((p) => ({ ...p, code: true }));
                validateField('code');
              }}
              placeholder={t.login.phone.codePlaceholder}
              className={`${inputClass('code')} pl-10 pr-4 py-3 text-gray-900`}
              maxLength={6}
            />
          </div>
          <button
            type="button"
            onClick={handleGetCode}
            disabled={countdown > 0}
            className={`px-4 py-3 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              countdown > 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-navy-50 text-navy-600 hover:bg-navy-100 active:scale-95'
            }`}
          >
            {countdown > 0 ? `${countdown}${t.login.phone.resend}` : t.login.phone.getCode}
          </button>
        </div>
        {touched.code && errors.code && (
          <div className="mt-1.5 flex items-center gap-1 text-red-500 text-xs">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.code}</span>
          </div>
        )}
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

export default PhoneInput;
