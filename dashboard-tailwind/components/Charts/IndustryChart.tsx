'use client';

import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { industryData } from '@/lib/mockData';
import { useTheme } from '../ThemeProvider';

const COLORS = ['#1976D2', '#DC004E', '#2E7D32', '#ED6C02', '#9C27B0', '#00897B', '#F57C00'];

export default function IndustryChart() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      whileHover={{ boxShadow: isDark ? '0 10px 30px rgba(0, 0, 0, 0.5)' : '0 10px 30px rgba(0, 0, 0, 0.15)' }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6"
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Use Cases by Industry Vertical
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={industryData}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#f0f0f0'} />
          <XAxis
            dataKey="vertical"
            stroke={isDark ? '#9CA3AF' : '#757575'}
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke={isDark ? '#9CA3AF' : '#757575'}
            style={{ fontSize: '12px' }}
            label={{
              value: 'Number of Use Cases',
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
          <Bar
            dataKey="count"
            fill="#1976D2"
            radius={[8, 8, 0, 0]}
            animationDuration={1500}
          />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
