

import React from 'react';
import { Link } from 'react-router-dom';
import type { Notification } from '../types';
import { CalendarIcon, PresentationChartBarIcon, CodeBracketIcon } from '../constants';

interface NotificationPanelProps {
  isOpen: boolean;
  notifications: Notification[];
}

const iconMap: { [key in Notification['type']]: React.ElementType } = {
  Fest: CalendarIcon,
  Seminar: PresentationChartBarIcon,
  Tech: CodeBracketIcon,
};

const NotificationPanel = ({ isOpen, notifications }: NotificationPanelProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="origin-top-right absolute right-0 mt-2 w-80 max-w-sm rounded-lg shadow-2xl bg-white dark:bg-dark-card ring-1 ring-black/5 dark:ring-white/10 z-30 animate-fade-in-down"
      style={{ animationDuration: '0.2s' }}
    >
      <div className="p-4 border-b border-gray-200 dark:border-gray-700/50">
        <h3 className="font-semibold text-gray-800 dark:text-white">Recent Activity</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">Latest updates from campus.</p>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {notifications.length > 0 ? (
          notifications.map((notification) => {
            const Icon = iconMap[notification.type];
            return (
              <Link
                key={notification.id}
                to={notification.path}
                className="flex items-start p-4 space-x-4 hover:bg-gray-100/50 dark:hover:bg-white/10 transition-colors duration-150"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-primary/10 dark:bg-indigo-500/20 flex items-center justify-center">
                   <Icon className="h-5 w-5 text-brand-primary dark:text-indigo-300" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-tight">
                    {notification.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {notification.type} &middot; {notification.date}
                  </p>
                </div>
              </Link>
            );
          })
        ) : (
          <div className="p-8 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">No new notifications.</p>
          </div>
        )}
      </div>
      
      {notifications.length > 0 && (
         <div className="p-2 border-t border-gray-200 dark:border-gray-700/50">
            <Link to="/" className="block w-full text-center text-sm font-medium text-brand-primary dark:text-indigo-400 hover:bg-gray-100 dark:hover:bg-white/5 py-2 rounded-md transition-colors">
                View All
            </Link>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;
