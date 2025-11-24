'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, Typography, Button, Stack } from '@mui/material';
import { Add, Assessment, Event, Description } from '@mui/icons-material';

const MotionButton = motion(Button);

export default function QuickActions() {
  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Quick Actions
        </Typography>
        <Stack spacing={2}>
          <MotionButton
            variant="contained"
            startIcon={<Add />}
            fullWidth
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            Create New Use Case
          </MotionButton>
          <MotionButton
            variant="contained"
            color="secondary"
            startIcon={<Assessment />}
            fullWidth
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            Generate Report
          </MotionButton>
          <MotionButton
            variant="contained"
            color="info"
            startIcon={<Event />}
            fullWidth
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            Schedule Meeting
          </MotionButton>
          <MotionButton
            variant="outlined"
            startIcon={<Description />}
            fullWidth
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.7 }}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            View Documentation
          </MotionButton>
        </Stack>
      </CardContent>
    </Card>
  );
}
