

import React, { useState } from 'react';
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './pages/Home';
import Fests from './pages/Fests';
import Seminars from './pages/Seminars';
import Clubs from './pages/Clubs';
import Tech from './pages/Tech';
import Opportunities from './pages/Opportunities';
import Internships from './pages/Internships';
import Placements from './pages/Placements';
import Map from './pages/Map';
import Login from './pages/Login';
import Alumni from './pages/Alumni';
import Footer from './components/Footer';
import { AuthProvider, useAuth } from './context/AuthContext';

// Layout for the entire app, contains the shell UI (Sidebar, Header)
const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="relative flex h-screen bg-brand-light dark:bg-brand-dark font-sans">
      {/* Watermark */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <img 
            src="https://picsum.photos/seed/pulogo/400"
            alt="Parul University Watermark" 
            className="w-2/3 md:w-1/3 lg:w-1/4 opacity-[0.05] dark:opacity-[0.03]"
        />
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 flex h-full w-full">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header setSidebarOpen={setSidebarOpen} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent">
            <div className="container mx-auto px-6 py-8">
              <div key={location.pathname} className="animate-fade-in">
                <Outlet /> {/* Renders the child route's element */}
              </div>
            </div>
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
};

// A wrapper component to protect routes that require authentication
const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect them to the /login page, but save the current location they were
    // trying to go to. This allows us to send them along to that page after they login.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />; // Renders child routes if user is authenticated
};

// Component to handle all application routing logic
const AppRoutes = () => (
  <Routes>
    {/* Public route for login. Standalone, does not use MainLayout. */}
    <Route path="/login" element={<Login />} />
    
    {/* All authenticated routes are nested under ProtectedRoute */}
    <Route element={<ProtectedRoute />}>
      {/* The MainLayout wraps all authenticated pages */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/fests" element={<Fests />} />
        <Route path="/seminars"element={<Seminars />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/tech" element={<Tech />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/placements-drive" element={<Placements />} />
        <Route path="/map" element={<Map />} />
        <Route path="/alumni" element={<Alumni />} />
      </Route>
    </Route>
    
    {/* Fallback route: Redirects any unmatched path to the root.
        The ProtectedRoute will then handle redirection to /login if unauthenticated. */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

const App = () => {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
};

export default App;