'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { industryData } from '@/lib/mockData';
import { useTheme } from '@mui/material/styles';

export default function IndustryChart() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      whileHover={{ boxShadow: isDark ? '0 10px 30px rgba(0, 0, 0, 0.5)' : '0 10px 30px rgba(0, 0, 0, 0.15)' }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Use Cases by Industry Vertical
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={industryData}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#E0E0E0'} />
            <XAxis
              dataKey="vertical"
              stroke={theme.palette.text.secondary}
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke={theme.palette.text.secondary}
              style={{ fontSize: '12px' }}
              label={{ value: 'Number of Use Cases', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? '#1F2937' : '#fff',
                border: `1px solid ${isDark ? '#374151' : '#e0e0e0'}`,
                borderRadius: '8px',
                color: isDark ? '#F3F4F6' : '#000',
              }}
            />
            <Bar dataKey="count" fill={theme.palette.primary.main} radius={[8, 8, 0, 0]} animationDuration={1500} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
