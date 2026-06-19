import React, { createContext, useContext, useState } from 'react';

type UserSession = {
  phone: string;
  role: 'driver' | 'shipper';
  name: string;
} | null;

type AuthContextType = {
  session: UserSession;
  login: (phone: string, role: 'driver' | 'shipper', name?: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<UserSession>(null);

  const login = async (phone: string, role: 'driver' | 'shipper', name?: string) => {
    // Simulate API request delay
    await new Promise<void>((resolve) => setTimeout(() => resolve(), 1500));
    
    const defaultName = role === 'driver' ? 'Rajesh Kumar' : 'Reliance Retail Ltd';
    setSession({
      phone,
      role,
      name: name || defaultName,
    });
    return true;
  };

  const logout = () => {
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
