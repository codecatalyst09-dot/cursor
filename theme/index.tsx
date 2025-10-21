import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export type AppTheme = {
  isDark: boolean;
  colors: {
    background: string;
    card: string;
    text: string;
    muted: string;
    primary: string;
    success: string;
    warning: string;
    danger: string;
    border: string;
  };
};

export type ThemeContextValue = {
  theme: AppTheme;
  toggleTheme: () => void;
};

const lightColors = {
  background: '#f6f7fb',
  card: '#ffffff',
  text: '#121212',
  muted: '#6b7280',
  primary: '#2563eb',
  success: '#16a34a',
  warning: '#d97706',
  danger: '#dc2626',
  border: '#e5e7eb',
};

const darkColors = {
  background: '#0b0f19',
  card: '#111827',
  text: '#f9fafb',
  muted: '#9ca3af',
  primary: '#60a5fa',
  success: '#34d399',
  warning: '#fbbf24',
  danger: '#f87171',
  border: '#1f2937',
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState<boolean>(systemScheme === 'dark');

  const toggleTheme = useCallback(() => setIsDark((v) => !v), []);

  const theme = useMemo<AppTheme>(() => ({
    isDark,
    colors: isDark ? darkColors : lightColors,
  }), [isDark]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {children}
    </ThemeContext.Provider>
  );
};
