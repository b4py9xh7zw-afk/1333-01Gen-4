import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Language } from "../i18n/translations"
import { translations } from "../i18n/translations"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const createValidators = (language: Language) => {
  const e = translations[language].errors

  return {
    memberId: (value: string): string | null => {
      if (!value.trim()) return e.memberIdRequired
      if (value.length < 4) return e.memberIdTooShort
      if (!/^[A-Za-z0-9]+$/.test(value)) return e.memberIdFormat
      return null
    },

    phone: (value: string): string | null => {
      if (!value.trim()) return e.phoneRequired
      if (language === 'zh' && !/^1[3-9]\d{9}$/.test(value)) return e.phoneFormat
      if (language === 'en' && value.length < 6) return e.phoneFormat
      return null
    },

    idCard: (value: string): string | null => {
      if (!value.trim()) return e.idCardRequired
      if (value.length < 6) return e.idCardTooShort
      return null
    },

    passport: (value: string): string | null => {
      if (!value.trim()) return e.passportRequired
      if (value.length < 5) return e.passportTooShort
      if (!/^[A-Za-z0-9]+$/.test(value)) return e.passportFormat
      return null
    },

    password: (value: string): string | null => {
      if (!value) return e.passwordRequired
      if (value.length < 6) return e.passwordTooShort
      return null
    },

    verifyCode: (value: string): string | null => {
      if (!value.trim()) return e.verifyCodeRequired
      if (!/^\d{4,6}$/.test(value)) return e.verifyCodeFormat
      return null
    },
  }
}

export type Validators = ReturnType<typeof createValidators>

export interface FieldError {
  message: string
}
