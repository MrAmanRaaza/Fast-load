import React, { createContext, useContext, useState, useEffect } from 'react';

type ThemeColors = {
  isDark: boolean;
  bgGradient: string[];
  cardBg: string;
  cardBorder: string;
  text: string;
  textSecondary: string;
  pillBg: string;
  pillText: string;
  statusBar: 'light' | 'dark';
  cardWrapperBg: string;
  headerBtnBg: string;
  headerBtnBorder: string;
};

const lightTheme: ThemeColors = {
  isDark: false,
  bgGradient: ['#F5F6FA', '#FFFFFF', '#E8EBFD'],
  cardBg: '#FFFFFF',
  cardBorder: '#E8EAEF',
  text: '#1E2229',
  textSecondary: '#656A75',
  pillBg: '#F5F6FA',
  pillText: '#1E2229',
  statusBar: 'dark',
  cardWrapperBg: '#FFFFFF',
  headerBtnBg: '#FFFFFF',
  headerBtnBorder: '#E8EAEF',
};

const darkTheme: ThemeColors = {
  isDark: true,
  bgGradient: ['#080A1A', '#0D112B', '#151C55'],
  cardBg: 'rgba(255, 255, 255, 0.05)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  text: '#FFFFFF',
  textSecondary: '#8E94A3',
  pillBg: 'rgba(255, 255, 255, 0.05)',
  pillText: '#FFFFFF',
  statusBar: 'light',
  cardWrapperBg: 'transparent',
  headerBtnBg: 'rgba(255, 255, 255, 0.05)',
  headerBtnBorder: 'rgba(255, 255, 255, 0.1)',
};

type ThemeContextType = {
  theme: ThemeColors;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false); // default to light mode

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within a ThemeProvider');
  }
  return context;
}
