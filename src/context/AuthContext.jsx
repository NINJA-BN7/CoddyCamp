import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('coddy_admin_auth') === 'true';
  });

  const login = (username, password) => {
    if (username.trim() === 'salom' && password.trim() === '0000') {
      setIsAuthenticated(true);
      localStorage.setItem('coddy_admin_auth', 'true');
      return { success: true };
    }
    return {
      success: false,
      message: 'Login yoki parol noto‘g‘ri! Qaytadan urinib ko‘ring.',
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('coddy_admin_auth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);