'use client';

import { motion } from 'framer-motion';
import { Plus, FileText, Calendar, BookOpen } from 'lucide-react';

const actions = [
  {
    icon: Plus,
    label: 'Create New Use Case',
    color: 'bg-blue-600 hover:bg-blue-700',
  },
  {
    icon: FileText,
    label: 'Generate Report',
    color: 'bg-green-600 hover:bg-green-700',
  },
  {
    icon: Calendar,
    label: 'Schedule Meeting',
    color: 'bg-purple-600 hover:bg-purple-700',
  },
  {
    icon: BookOpen,
    label: 'View Documentation',
    color: 'bg-orange-600 hover:bg-orange-700',
  },
];

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Quick Actions</h3>
      <div className="space-y-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-white transition-colors ${action.color}`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{action.label}</span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
