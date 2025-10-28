import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLoginClick: () => void;
  onLogoutClick: () => void;
  onHomeClick: () => void;
  onOpenOnboardingClick: () => void;
  onToggleNotifications: () => void;
  unreadNotificationCount: number;
}

const Header: React.FC<HeaderProps> = ({ user, onLoginClick, onLogoutClick, onHomeClick, onOpenOnboardingClick, onToggleNotifications, unreadNotificationCount }) => {
  return (
    <header className="bg-google-blue shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div 
          className="flex items-center cursor-pointer"
          onClick={onHomeClick}
        >
          <span className="text-xl font-bold text-white tracking-wide">IET ClubHouse</span>
        </div>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <div className="relative">
                <button
                  onClick={onToggleNotifications}
                  className="text-white hover:text-gray-200 transition-colors duration-200"
                  aria-label="Toggle notifications"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  {unreadNotificationCount > 0 && (
                     <span className="absolute -top-1 -right-2 bg-google-red text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {unreadNotificationCount}
                    </span>
                  )}
                </button>
              </div>
              <span className="text-white font-semibold hidden md:block">{user.email.split('@')[0]} ({user.role})</span>
              <button
                onClick={onLogoutClick}
                className="bg-white text-strong-blue font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition duration-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                  onClick={onOpenOnboardingClick}
                  className="text-white hover:text-gray-200 transition-colors duration-200 font-semibold hidden sm:block"
                >
                  How it Works?
                </button>
              <button
                onClick={onLoginClick}
                className="bg-white text-strong-blue font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition duration-200"
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

// fix: Add default export for the Header component.
export default Header;