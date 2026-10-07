import { useTranslation } from 'react-i18next';

export const useI18n = () => {
  const { t, i18n } = useTranslation('common');

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
    // Direction is now handled automatically in i18n.ts
  };

  const isRTL = i18n.language === 'ar';
  const currentLanguage = i18n.language;

  return {
    t,
    changeLanguage,
    currentLanguage,
    isRTL,
    languages: [
      { code: 'en', name: t('language.english') },
      // { code: 'ar', name: t('language.arabic') },
    ],
  };
};
