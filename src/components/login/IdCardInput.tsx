import { useState } from 'react';
import { CreditCard, Lock, Eye, EyeOff, ChevronDown, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { createValidators } from '../../lib/utils';

interface IdCardInputProps {
  onSubmit: (data: { idType: string; idNumber: string; password: string }) => void;
  isLoading?: boolean;
}

const IdCardInput = ({ onSubmit, isLoading }: IdCardInputProps) => {
  const { t, language } = useLanguage();
  const validators = createValidators(language);

  const [idType, setIdType] = useState<'idCard' | 'passport'>('idCard');
  const [idNumber, setIdNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [errors, setErrors] = useState<{ idNumber?: string; password?: string }>({});
  const [touched, setTouched] = useState<{ idNumber: boolean; password: boolean }>({
    idNumber: false,
    password: false,
  });

  const idTypes = [
    { value: 'idCard' as const, label: t.login.idCard.idCard },
    { value: 'passport' as const, label: t.login.idCard.passport },
  ];

  const validateField = (field: 'idNumber' | 'password') => {
    const newErrors = { ...errors };
    if (field === 'idNumber') {
      const validator = idType === 'idCard' ? validators.idCard : validators.passport;
      newErrors.idNumber = validator(idNumber) ?? undefined;
    } else if (field === 'password') {
      newErrors.password = validators.password(password) ?? undefined;
    }
    setErrors(newErrors);
    return !newErrors[field];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ idNumber: true, password: true });

    const validator = idType === 'idCard' ? validators.idCard : validators.passport;
    const idNumberError = validator(idNumber);
    const passwordError = validators.password(password);

    if (idNumberError || passwordError) {
      setErrors({
        idNumber: idNumberError ?? undefined,
        password: passwordError ?? undefined,
      });
      return;
    }

    onSubmit({ idType, idNumber, password });
  };

  const selectedType = idTypes.find((type) => type.value === idType);

  const inputClass = (field: 'idNumber' | 'password') =>
    `input-field w-full ${
      touched[field] && errors[field]
        ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
        : ''
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in" noValidate>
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
                    if (touched.idNumber) {
                      setErrors((e) => ({ ...e, idNumber: undefined }));
                    }
                  }}
                  className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors ${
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
          <CreditCard
            className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${
              touched.idNumber && errors.idNumber ? 'text-red-400' : 'text-gray-400'
            }`}
          />
          <input
            type="text"
            value={idNumber}
            onChange={(e) => {
              setIdNumber(e.target.value);
              if (touched.idNumber) validateField('idNumber');
            }}
            onBlur={() => {
              setTouched((p) => ({ ...p, idNumber: true }));
              validateField('idNumber');
            }}
            placeholder={t.login.idCard.placeholder}
            className={`${inputClass('idNumber')} pl-10 pr-4 py-3 text-gray-900`}
          />
        </div>
        {touched.idNumber && errors.idNumber && (
          <div className="mt-1.5 flex items-center gap-1 text-red-500 text-xs">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errors.idNumber}</span>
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
            onChange={(e) => {
              setPassword(e.target.value);
              if (touched.password) validateField('password');
            }}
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
        <span />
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

export default IdCardInput;
