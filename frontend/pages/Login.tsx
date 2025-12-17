/**
 * @file This file contains the Login page component.
 * It handles user authentication, including standard login, a mock Google sign-in flow,
 * and a password reset workflow.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleIcon } from '../constants';

// Defines the different views the login component can display.
type View = 'login' | 'forgotPassword' | 'resetPassword';

// Mock user database for demonstration. In a real app, this would be a secure backend API.
const initialUsers: { [email: string]: { password: string; name: string, photoUrl?: string } } = {
  '2403051060875@paruluniversity.ac.in': { 
      password: 'lion1234', 
      name: 'Alex Johnson',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop' 
    },
};

// Mock data for the Google account selection modal.
const mockGoogleAccounts = [
    { email: '2403051060875@paruluniversity.ac.in', name: 'Alex Johnson', photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop' },
    { email: 'personal.account@gmail.com', name: 'Alex', photoUrl: undefined },
];

/**
 * The Login page component.
 */
const Login = () => {
  // State to manage the current view (login, forgot password, etc.).
  const [view, setView] = useState<View>('login');
  // State for form input fields.
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  // State for success or error messages.
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  // State to manage the mock user database (for password reset demo).
  const [users, setUsers] = useState(initialUsers);

  // State for the Google Sign-In modal.
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [googleModalError, setGoogleModalError] = useState('');

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get the path the user was trying to access before being redirected to login.
  const from = location.state?.from?.pathname || "/";

  // If the user is already authenticated, redirect them away from the login page.
  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // Helper function to clear feedback messages.
  const clearMessages = () => {
    setError('');
    setMessage('');
  };
  
  // Handles changes in form input fields.
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handles the standard email/password login submission.
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    const userAccount = users[formData.email];
    if (userAccount && userAccount.password === formData.password) {
      login({ email: formData.email, name: userAccount.name, photoUrl: userAccount.photoUrl });
      navigate(from, { replace: true });
    } else {
      setError('Invalid email or password.');
      setTimeout(() => setError(''), 3000); // Clear error after 3 seconds.
    }
  };
  
  // Opens the mock Google account selection modal.
  const handleGoogleLoginClick = () => {
      setIsGoogleModalOpen(true);
  };
  
  // Handles the selection of a Google account from the modal.
  const handleGoogleAccountSelect = (selectedEmail: string) => {
    setGoogleModalError('');
    const account = mockGoogleAccounts.find(acc => acc.email === selectedEmail);
    // In this demo, only university accounts are allowed.
    if (account && selectedEmail.endsWith('@paruluniversity.ac.in')) {
        login({ email: selectedEmail, name: account.name, photoUrl: account.photoUrl });
        setIsGoogleModalOpen(false);
        navigate(from, { replace: true });
    } else {
        setGoogleModalError('Please use your @paruluniversity.ac.in Google account to sign in.');
    }
  };

  // Handles the "Forgot Password" form submission.
  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    if (!formData.email) {
      setError('Please enter your email address to reset your password.');
      setTimeout(() => setError(''), 3000);
      return;
    }
    // In a real app, an email would be sent. Here, we use an alert.
    alert('An OTP has been sent to your email. For this demo, your OTP is: 123456');
    setMessage('An OTP has been sent. Please check your email.');
    setView('resetPassword');
  };
  
  // Handles the final password reset form submission.
  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    // Validate OTP, password length, and matching passwords.
    if (formData.otp !== '123456') {
      setError('Invalid OTP. Please try again.');
      setTimeout(() => setError(''), 3000);
      return;
    }
    if (formData.newPassword.length < 8) {
      setError('Password must be at least 8 characters long.');
      setTimeout(() => setError(''), 3000);
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match.');
      setTimeout(() => setError(''), 3000);
      return;
    }
    // Update the password in our mock user state.
    if (users[formData.email]) {
        setUsers(prev => {
            const currentUser = prev[formData.email];
            return {
                ...prev,
                [formData.email]: { ...currentUser, password: formData.newPassword }
            };
        });
    }
    setMessage('Password has been reset successfully! Redirecting to login...');
    setTimeout(() => {
        setView('login');
        setMessage('');
        setFormData({ name: '', email: formData.email, password: '', otp: '', newPassword: '', confirmPassword: '' });
    }, 2500);
  };
  
  // --- Render Functions for Different Views ---
  const renderLoginView = () => (
    <div key="login" className="animate-fade-in">
      <div className="animate-fade-in-down" style={{ animationDelay: '0.5s', animationFillMode: 'backwards' }}>
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-purple-500 to-brand-accent">
            Your Campus, Connected.
        </h1>
        <p className="text-gray-500 dark:text-dark-text mt-3">Sign in to Parul University's digital hub</p>
      </div>
      <form onSubmit={handleLogin} className="space-y-5 mt-8 animate-fade-in-down" style={{ animationDelay: '0.8s', animationFillMode: 'backwards' }}>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">University Email</label>
          <input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent sm:text-sm transition-all" placeholder="your-enrollment@paruluniversity.ac.in" />
        </div>
        <div>
          <label htmlFor="password"className="text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
          <input id="password" name="password" type="password" required value={formData.password} onChange={handleInputChange} className="mt-1 block w-full px-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent sm:text-sm transition-all" placeholder="••••••••" />
        </div>
        <div className="flex items-center justify-end">
          <button type="button" onClick={() => { setView('forgotPassword'); clearMessages(); }} className="text-sm font-medium text-brand-primary hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">Forgot password?</button>
        </div>
        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-base font-medium text-white bg-gradient-primary from-brand-primary to-indigo-600 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-brand-primary/50 hover:animate-glow">Sign In</button>
      </form>
      <div className="relative flex py-5 items-center animate-fade-in-down" style={{ animationDelay: '1.1s', animationFillMode: 'backwards' }}>
        <div className="flex-grow border-t border-gray-200 dark:border-gray-700" /><span className="flex-shrink mx-4 text-sm text-gray-500 dark:text-dark-text">Or continue with</span><div className="flex-grow border-t border-gray-200 dark:border-gray-700" />
      </div>
      <div className="animate-fade-in-down" style={{ animationDelay: '1.2s', animationFillMode: 'backwards' }}>
        <button type="button" onClick={handleGoogleLoginClick} className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 transform hover:scale-105">
          <GoogleIcon className="h-5 w-5 mr-3" /> Sign in with Google
        </button>
      </div>
    </div>
  );

  const renderForgotPasswordView = () => (
    <div key="forgot" className="animate-fade-in">
        <h1 className="text-3xl font-bold text-brand-dark dark:text-white">Forgot Password?</h1>
        <p className="text-gray-500 dark:text-dark-text mt-2">No worries! Enter your university email and we'll help you reset it.</p>
        <form onSubmit={handleForgotPassword} className="space-y-5 mt-8">
            <div>
              <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">University Email</label>
              <input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} className="mt-1 block w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm" placeholder="your-enrollment@paruluniversity.ac.in" />
            </div>
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-brand-primary hover:bg-indigo-700">Send OTP</button>
        </form>
        <div className="mt-4 text-center">
          <button type="button" onClick={() => { setView('login'); clearMessages(); }} className="text-sm font-medium text-brand-primary hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"> &larr; Back to Sign In</button>
        </div>
    </div>
  );

  const renderResetPasswordView = () => (
    <div key="reset" className="animate-fade-in">
        <h1 className="text-3xl font-bold text-brand-dark dark:text-white">Reset Your Password</h1>
        <p className="text-gray-500 dark:text-dark-text mt-2">Enter the OTP sent to your email and your new password.</p>
        <form onSubmit={handleResetPassword} className="space-y-5 mt-8">
            <div>
              <label htmlFor="otp" className="text-sm font-medium text-gray-700 dark:text-gray-300">OTP</label>
              <input id="otp" name="otp" type="text" required value={formData.otp} onChange={handleInputChange} className="mt-1 block w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm" placeholder="Enter 6-digit OTP" />
            </div>
            <div>
              <label htmlFor="newPassword"className="text-sm font-medium text-gray-700 dark:text-gray-300">New Password</label>
              <input id="newPassword" name="newPassword" type="password" required value={formData.newPassword} onChange={handleInputChange} className="mt-1 block w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm" placeholder="Minimum 8 characters" />
            </div>
            <div>
              <label htmlFor="confirmPassword"className="text-sm font-medium text-gray-700 dark:text-gray-300">Confirm New Password</label>
              <input id="confirmPassword" name="confirmPassword" type="password" required value={formData.confirmPassword} onChange={handleInputChange} className="mt-1 block w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm" placeholder="Confirm new password" />
            </div>
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-brand-primary hover:bg-indigo-700">Reset Password</button>
        </form>
    </div>
  );
  
  // Selects which view to render based on the `view` state.
  const getView = () => {
    switch (view) {
      case 'login': return renderLoginView();
      case 'forgotPassword': return renderForgotPasswordView();
      case 'resetPassword': return renderResetPasswordView();
      default: return renderLoginView();
    }
  };
  
  // Renders the modal for selecting a Google account.
  const renderGoogleModal = () => (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-60 z-40 animate-fade-in" onClick={() => setIsGoogleModalOpen(false)}></div>
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-2xl w-full max-w-sm animate-fade-in-down" style={{animationDuration: '0.3s'}}>
          <div className="p-5 border-b border-gray-200 dark:border-gray-700 text-center">
            <GoogleIcon className="h-8 w-8 mx-auto mb-2" />
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Choose an account</h2>
            <p className="text-sm text-gray-500 dark:text-dark-text">to continue to CampusSphere</p>
          </div>
          <div className="p-2">
            {mockGoogleAccounts.map(account => (
                 <button key={account.email} onClick={() => handleGoogleAccountSelect(account.email)} className="w-full text-left flex items-center p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                    <div className="h-10 w-10 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-lg mr-4 overflow-hidden">
                        {account.photoUrl ? <img src={account.photoUrl} alt={account.name} className="h-full w-full object-cover" /> : <span>{account.name.charAt(0)}</span> }
                    </div>
                    <div>
                        <p className="font-semibold text-gray-800 dark:text-white">{account.name}</p>
                        <p className="text-sm text-gray-500 dark:text-dark-text">{account.email}</p>
                    </div>
                </button>
            ))}
          </div>
          {googleModalError && <p className="p-3 text-center text-sm text-red-600">{googleModalError}</p>}
           <div className="p-4 border-t border-gray-200 dark:border-gray-700">
             <button onClick={() => setIsGoogleModalOpen(false)} className="w-full text-sm text-gray-600 dark:text-dark-text hover:text-brand-primary font-medium py-2 rounded-lg transition-colors">Cancel</button>
           </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-brand-light dark:bg-brand-dark flex flex-col items-center justify-center p-4 font-sans transition-colors duration-300">
      {isGoogleModalOpen && renderGoogleModal()}

      <div className="text-center mb-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark dark:text-white tracking-tight animate-fade-in-down" style={{ animationDelay: '0.1s' }}>
          WELCOME TO PARUL UNIVERSITY
        </h1>
        <h2 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-purple-500 to-brand-accent animate-fade-in-down" style={{ animationDelay: '0.3s' }}>
          CAMPUS SPHERE
        </h2>
      </div>

      <div className="text-center mb-8 animate-fade-in-down" style={{ animationDelay: '0.5s' }}>
          <p className="text-sm font-semibold text-gray-600 dark:text-dark-text tracking-wider bg-white/70 dark:bg-dark-card/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
            <span className="font-extrabold text-brand-primary dark:text-indigo-400">PARUL UNIVERSITY</span> | NAAC A++ Accredited
          </p>
      </div>

      <div className="w-full max-w-sm lg:max-w-5xl mx-auto bg-white dark:bg-dark-card rounded-2xl shadow-2xl dark:shadow-black/40 flex flex-col lg:flex-row animate-fade-in" style={{ animationDelay: '0.7s', animationFillMode: 'backwards' }}>
        
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center relative">
            <div className="transition-all duration-300">
              {getView()}
            </div>
            {message && <div className="mt-4 p-3 text-center text-sm text-green-800 bg-green-100 dark:bg-green-900/30 dark:text-green-300 rounded-lg animate-fade-in">{message}</div>}
            {error && <div className="mt-4 p-3 text-center text-sm text-red-800 bg-red-100 dark:bg-red-900/30 dark:text-red-300 rounded-lg animate-fade-in">{error}</div>}
        </div>
        
        <div className="hidden lg:block lg:w-1/2 relative animate-slide-in-right" style={{ animationDelay: '0.9s', animationFillMode: 'backwards' }}>
          <img 
            src="https://picsum.photos/seed/pugate/1600/1200" 
            alt="Parul University Gate" 
            className="w-full h-full object-cover rounded-r-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/10 to-transparent rounded-r-2xl"></div>
        </div>
        
      </div>
    </div>
  );
};

export default Login;