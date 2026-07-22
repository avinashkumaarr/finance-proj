import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark';

export interface ColorPalette {
  mode: ThemeMode;
  background: string;
  surface: string;
  surfaceVariant: string;
  text: string;
  textSecondary: string;
  border: string;
  primary: string;
  primaryGlow: string;
  emerald: string;
  emeraldBg: string;
  ruby: string;
  rubyBg: string;
  glassBg: string;
  glassBorder: string;
}

const lightPalette: ColorPalette = {
  mode: 'light',
  background: '#F0F4F8', // navy-50
  surface: '#FFFFFF',
  surfaceVariant: '#E2E8F0', // navy-100
  text: '#102A43', // navy-900
  textSecondary: '#627D98', // navy-500
  border: '#CBD5E1',
  primary: '#10B981', // emerald-500
  primaryGlow: 'rgba(16, 185, 129, 0.15)',
  emerald: '#10B981',
  emeraldBg: '#D1FAE5',
  ruby: '#DC2626',
  rubyBg: '#FEE2E2',
  glassBg: 'rgba(255, 255, 255, 0.75)',
  glassBorder: 'rgba(255, 255, 255, 0.4)',
};

const darkPalette: ColorPalette = {
  mode: 'dark',
  background: '#121212', // charcoal
  surface: '#1E1E1E',
  surfaceVariant: '#2D3748', // navy-800
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  border: '#334155',
  primary: '#34D399', // emerald-400
  primaryGlow: 'rgba(52, 211, 153, 0.15)',
  emerald: '#10B981',
  emeraldBg: 'rgba(6, 95, 70, 0.4)',
  ruby: '#F87171',
  rubyBg: 'rgba(153, 27, 27, 0.4)',
  glassBg: 'rgba(30, 30, 30, 0.75)',
  glassBorder: 'rgba(255, 255, 255, 0.1)',
};

interface ThemeContextType {
  mode: ThemeMode;
  colors: ColorPalette;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  mode: 'light',
  colors: lightPalette,
  toggleTheme: () => {},
  setTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ThemeMode>('light');

  useEffect(() => {
    AsyncStorage.getItem('spendwise_theme').then((saved) => {
      if (saved === 'light' || saved === 'dark') {
        setModeState(saved);
      }
    });
  }, []);

  const setTheme = (newMode: ThemeMode) => {
    setModeState(newMode);
    AsyncStorage.setItem('spendwise_theme', newMode);
  };

  const toggleTheme = () => {
    const next = mode === 'light' ? 'dark' : 'light';
    setTheme(next);
  };

  const colors = mode === 'light' ? lightPalette : darkPalette;

  return (
    <ThemeContext.Provider value={{ mode, colors, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
