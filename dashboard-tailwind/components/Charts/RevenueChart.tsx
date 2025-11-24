'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { revenueData } from '@/lib/mockData';
import { useTheme } from '../ThemeProvider';
import { motion } from 'framer-motion';

export default function RevenueChart() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      whileHover={{ boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-shadow"
    >
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-lg font-semibold text-gray-800 dark:text-white mb-4"
      >
        Revenue Impact (Last 6 Months)
      </motion.h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={revenueData}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1976D2" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#1976D2" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#f0f0f0'} />
          <XAxis
            dataKey="month"
            stroke={isDark ? '#9CA3AF' : '#757575'}
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke={isDark ? '#9CA3AF' : '#757575'}
            style={{ fontSize: '12px' }}
            label={{
              value: 'LKR Millions',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: '12px', fill: isDark ? '#9CA3AF' : '#757575' },
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: isDark ? '#1F2937' : '#fff',
              border: isDark ? '1px solid #374151' : '1px solid #e0e0e0',
              borderRadius: '8px',
              color: isDark ? '#F3F4F6' : '#000',
            }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#1976D2"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorRevenue)"
            animationDuration={1500}
            animationBegin={600}
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
