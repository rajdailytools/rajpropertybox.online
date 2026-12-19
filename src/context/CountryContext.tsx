import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  COUNTRIES,
  getCountryBySlug,
  type AreaUnitPreference,
  type CountryConfig,
  type CurrencyCode,
} from '../data/countries';

const STORAGE_COUNTRY_KEY = 'rpb-country';
const STORAGE_CURRENCY_KEY = 'rpb-currency';

interface CountryContextValue {
  selectedCountry: CountryConfig | null;
  currency: CurrencyCode;
  areaUnit: AreaUnitPreference;
  setCountrySlug: (slug: string | null) => void;
  setCurrency: (code: CurrencyCode) => void;
  clearCountry: () => void;
}

const CountryContext = createContext<CountryContextValue | null>(null);

export function CountryProvider({ children }: { children: ReactNode }) {
  const [countrySlug, setCountrySlugState] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COUNTRY_KEY);
      if (saved && getCountryBySlug(saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return null;
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const savedCountry = localStorage.getItem(STORAGE_COUNTRY_KEY);
      const found = savedCountry ? getCountryBySlug(savedCountry) : undefined;
      if (found) return found.currency;
      const savedCurr = localStorage.getItem(STORAGE_CURRENCY_KEY) as CurrencyCode | null;
      if (
        savedCurr &&
        ['INR', 'USD', 'GBP', 'CAD', 'AUD', 'EUR', 'AED', 'SGD', 'JPY'].includes(savedCurr)
      ) {
        return savedCurr;
      }
    } catch {
      // ignore storage errors
    }
    return 'USD';
  });

  const selectedCountry = countrySlug ? getCountryBySlug(countrySlug) ?? null : null;
  const areaUnit: AreaUnitPreference = selectedCountry?.defaultAreaUnit ?? 'sqft';

  const setCountrySlug = (slug: string | null) => {
    if (!slug) {
      setCountrySlugState(null);
      try {
        localStorage.removeItem(STORAGE_COUNTRY_KEY);
      } catch {
        // ignore
      }
      return;
    }
    const found = getCountryBySlug(slug);
    if (!found) return;
    setCountrySlugState(found.slug);
    setCurrencyState(found.currency);
    try {
      localStorage.setItem(STORAGE_COUNTRY_KEY, found.slug);
      localStorage.setItem(STORAGE_CURRENCY_KEY, found.currency);
    } catch {
      // ignore
    }
  };

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      localStorage.setItem(STORAGE_CURRENCY_KEY, code);
    } catch {
      // ignore
    }
  };

  const clearCountry = () => {
    setCountrySlug(null);
  };

  useEffect(() => {
    if (countrySlug && !COUNTRIES.some((c) => c.slug === countrySlug)) {
      setCountrySlugState(null);
    }
  }, [countrySlug]);

  return (
    <CountryContext.Provider
      value={{
        selectedCountry,
        currency,
        areaUnit,
        setCountrySlug,
        setCurrency,
        clearCountry,
      }}
    >
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry() {
  const ctx = useContext(CountryContext);
  if (!ctx) {
    return {
      selectedCountry: null,
      currency: 'USD' as CurrencyCode,
      areaUnit: 'sqft' as AreaUnitPreference,
      setCountrySlug: () => undefined,
      setCurrency: () => undefined,
      clearCountry: () => undefined,
    };
  }
  return ctx;
}
