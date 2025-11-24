'use client';

import { motion } from 'framer-motion';
import { User, Users, Calendar, Database, FileText } from 'lucide-react';
import { recentActivities } from '@/lib/mockData';

const getIcon = (user: string) => {
  switch (user) {
    case 'Team':
      return Users;
    case 'System':
      return Database;
    default:
      return User;
  }
};

const getAvatarColor = (user: string) => {
  switch (user) {
    case 'John Doe':
      return 'bg-blue-600';
    case 'Sarah Silva':
      return 'bg-purple-600';
    case 'Team':
      return 'bg-green-600';
    case 'System':
      return 'bg-orange-600';
    default:
      return 'bg-gray-600';
  }
};

export default function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Recent Activity
      </h3>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {recentActivities.map((activity, index) => {
          const Icon = getIcon(activity.user);
          const avatarColor = getAvatarColor(activity.user);

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              whileHover={{ x: 5, backgroundColor: 'rgba(59, 130, 246, 0.05)' }}
              className="flex space-x-3 p-2 rounded-lg transition-colors"
            >
              <div
                className={`flex-shrink-0 w-10 h-10 ${avatarColor} rounded-full flex items-center justify-center`}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 dark:text-gray-100">
                  <span className="font-medium">{activity.user}</span>{' '}
                  {activity.action}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">
                  {activity.timestamp}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
