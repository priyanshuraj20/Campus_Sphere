/**
 * @file This file defines the Authentication Context for the application.
 * It provides a way to manage user authentication state (login, logout, user data)
 * across the entire component tree without passing props down manually.
 */

import React, { createContext, useState, useContext, ReactNode } from 'react';

/**
 * Interface defining the structure of a user object.
 */
interface User {
  email: string;
  name: string;
  photoUrl?: string; // Optional: URL for the user's profile picture.
}

/**
 * Interface defining the shape of the authentication context.
 */
interface AuthContextType {
  isAuthenticated: boolean; // Flag to check if a user is logged in.
  user: User | null; // The authenticated user's data, or null if not logged in.
  login: (user: User) => void; // Function to handle user login.
  logout: () => void; // Function to handle user logout.
}

// Create the context with an initial undefined value.
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider is a component that wraps parts of the application that need access to auth state.
 * It manages the user state and provides the login/logout functions.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The child components that will have access to this context.
 */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Initialize user state. It attempts to load the user from sessionStorage on first load.
  // This allows the user's session to persist across page refreshes.
  const [user, setUser] = useState<User | null>(() => {
    // Check session storage for persisted user data
    const storedUser = sessionStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  /**
   * Handles the login process.
   * It saves the user data to both state and sessionStorage.
   * @param {User} userData - The user data to be stored.
   */
  const login = (userData: User) => {
    sessionStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  /**
   * Handles the logout process.
   * It removes the user data from state and sessionStorage.
   */
  const logout = () => {
    sessionStorage.removeItem('user');
    setUser(null);
  };

  // The value provided to consuming components.
  const value = { 
    isAuthenticated: !!user, // isAuthenticated is true if a user object exists.
    user, 
    login, 
    logout 
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * A custom hook `useAuth` to easily access the authentication context.
 * This simplifies usage in consumer components and includes error handling
 * to ensure it's used within an AuthProvider.
 * @returns {AuthContextType} The authentication context value.
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};