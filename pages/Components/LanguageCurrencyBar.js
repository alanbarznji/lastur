'use client';

import { useEffect, useState } from "react";

export default function LanguageCurrencyBar({ 
  language = 'en', 
  setLanguage = () => {},             
  currency = 'USD', 
  setCurrency = () => {}, 
  darkMode = false 
}) {
  // Available languages
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'العربية', flag: '🇦🇪' },
    { code: 'zh', name: '中文', flag: '🇨🇳' }
  ];
  
  // Available currencies
  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' }
  ];
  
  // Find the current language and currency with safe fallbacks
  const currentLanguage = languages.find(lang => lang.code === language) || languages[0];
  const currentCurrency = currencies.find(curr => curr.code === currency) || currencies[0];

  // Dropdown states
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  // Set document direction for RTL languages
  useEffect(() => {
    if (language === 'ar') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.setAttribute('dir', 'ltr');
    }
  }, [language]);

  return (
    <div className={`language-currency-selector py-2 ${darkMode ? 'bg-dark' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-end items-center">
          <div className="relative mr-3">
            <button
              className={`text-sm border px-3 py-1.5 rounded-full transition-colors ${
                darkMode
                  ? 'border-light text-light hover:bg-light/10'
                  : 'border-gray-400 text-gray-700 hover:bg-gray-100'
              }`}
              type="button"
              onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
            >
              {currentLanguage.flag} {currentLanguage.name}
            </button>
            {languageDropdownOpen && (
              <ul className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg z-50 ${
                darkMode ? 'bg-gray-800 text-light' : 'bg-white'
              }`}>
                {languages.map((lang) => (
                  <li key={lang.code}>
                    <button
                      className={`w-full text-left px-4 py-2 flex items-center hover:bg-gray-100 dark:hover:bg-gray-700 ${
                        language === lang.code ? 'bg-primary/10 text-primary' : ''
                      }`}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLanguageDropdownOpen(false);
                      }}
                    >
                      <span className="mr-2">{lang.flag}</span> {lang.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative">
            <button
              className={`text-sm border px-3 py-1.5 rounded-full transition-colors ${
                darkMode
                  ? 'border-light text-light hover:bg-light/10'
                  : 'border-gray-400 text-gray-700 hover:bg-gray-100'
              }`}
              type="button"
              onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
            >
              {currentCurrency.symbol} {currentCurrency.code}
            </button>
            {currencyDropdownOpen && (
              <ul className={`absolute right-0 mt-2 w-56 rounded-lg shadow-lg z-50 ${
                darkMode ? 'bg-gray-800 text-light' : 'bg-white'
              }`}>
                {currencies.map((curr) => (
                  <li key={curr.code}>
                    <button
                      className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${
                        currency === curr.code ? 'bg-primary/10 text-primary' : ''
                      }`}
                      onClick={() => {
                        setCurrency(curr.code);
                        setCurrencyDropdownOpen(false);
                      }}
                    >
                      <span className="mr-2">{curr.symbol}</span> {curr.code} - {curr.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}