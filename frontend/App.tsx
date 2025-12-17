/**
 * @file This is the root component of the application.
 * It sets up the main application structure, including routing,
 * authentication protection, and the main UI layout (sidebar, header, etc.).
 */

import React, { useState } from "react";
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Home from "./pages/Home";
import Fests from "./pages/Fests";
import Seminars from "./pages/Seminars";
import Clubs from "./pages/Clubs";
import Tech from "./pages/Tech";
import TechEventDetail from "./pages/TechEventDetail";
import Opportunities from "./pages/Opportunities";
import Internships from "./pages/Internships";
import Placements from "./pages/Placements";
import Map from "./pages/Map";
import Login from "./pages/Login";
import Alumni from "./pages/Alumni";
import Footer from "./components/Footer";
import { AuthProvider, useAuth } from "./context/AuthContext";

/**
 * MainLayout component defines the shell of the authenticated application experience.
 * It includes the sidebar, header, and a main content area where pages are rendered.
 * It also includes the university logo as a subtle watermark in the background.
 */
const MainLayout = () => {
  // State to manage the sidebar's visibility on mobile devices.
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="relative flex h-screen bg-brand-light dark:bg-brand-dark font-sans">
      {/* Watermark: A subtle university logo in the background for branding. */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <img
          src="https://picsum.photos/seed/pulogo/400"
          alt="Parul University Watermark"
          className="w-2/3 md:w-1/3 lg:w-1/4 opacity-[0.05] dark:opacity-[0.03]"
        />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex h-full w-full">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header setSidebarOpen={setSidebarOpen} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-transparent">
            <div className="container mx-auto px-6 py-8">
              {/* The key={location.pathname} ensures the fade-in animation runs on every route change. */}
              <div key={location.pathname} className="animate-fade-in">
                <Outlet />{" "}
                {/* Renders the child route's element (e.g., Home, Fests page). */}
              </div>
            </div>
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
};

/**
 * ProtectedRoute component acts as a gatekeeper for authenticated routes.
 * It checks if the user is authenticated. If not, it redirects them to the login page.
 * If authenticated, it renders the child routes.
 */
const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect unauthenticated users to the /login page.
    // The `state` property is used to remember the page the user was trying to access,
    // so we can redirect them back there after a successful login.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />; // Renders nested routes if the user is authenticated.
};

/**
 * AppRoutes component centralizes all the application's routing logic.
 * It uses react-router-dom's <Routes> and <Route> components to define paths.
 */
const AppRoutes = () => (
  <Routes>
    {/* Public route for login. It's standalone and does not use the MainLayout. */}
    <Route path="/login" element={<Login />} />

    {/* All authenticated routes are nested under the ProtectedRoute component. */}
    <Route element={<ProtectedRoute />}>
      {/* The MainLayout wraps all authenticated pages to provide the consistent UI shell. */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/fests" element={<Fests />} />
        <Route path="/seminars" element={<Seminars />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/tech" element={<Tech />} />
        {/* New dynamic route for individual tech event pages */}
        <Route path="/tech/:eventId" element={<TechEventDetail />} />
        <Route path="/opportunities" element={<Opportunities />} />
        <Route path="/internships" element={<Internships />} />
        <Route path="/placements-drive" element={<Placements />} />
        <Route path="/map" element={<Map />} />
        <Route path="/alumni" element={<Alumni />} />
      </Route>
    </Route>

    {/* Fallback route: Redirects any path that doesn't match to the home page.
        The ProtectedRoute will then handle redirection to /login if the user is unauthenticated. */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

/**
 * The main App component. It wraps the entire application with the AuthProvider
 * to make authentication state available to all child components.
 */
const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
