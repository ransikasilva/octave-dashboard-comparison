'use client';

import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';

interface MetricCardProps {
  title: string;
  value: number;
  change: number;
  trend: 'up' | 'down';
  icon: LucideIcon;
  index?: number;
}

export default function MetricCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  index = 0,
}: MetricCardProps) {
  const isPositive = trend === 'up';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-colors cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.2 }}
            className="text-sm text-gray-600 dark:text-gray-400 mb-1"
          >
            {title}
          </motion.p>
          <motion.h3
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 + 0.3, type: 'spring', stiffness: 200 }}
            className="text-3xl font-bold text-gray-800 dark:text-white mb-2"
          >
            {value}
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.4 }}
            className="flex items-center space-x-1"
          >
            <motion.div
              animate={{
                y: isPositive ? [0, -3, 0] : [0, 3, 0]
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
                ease: "easeInOut"
              }}
            >
              {isPositive ? (
                <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
              )}
            </motion.div>
            <span
              className={`text-sm font-medium ${
                isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}
            >
              {change}%
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">from last month</span>
          </motion.div>
        </div>
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
          className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg"
        >
          <Icon className="w-8 h-8 text-blue-600" />
        </motion.div>
      </div>
    </motion.div>
  );
}
