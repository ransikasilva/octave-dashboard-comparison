'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, Typography, List, ListItem, ListItemAvatar, ListItemText, Avatar } from '@mui/material';
import { Person, Group, Storage, Description } from '@mui/icons-material';
import { recentActivities } from '@/lib/mockData';

const getIcon = (user: string) => {
  if (user === 'Team') return <Group />;
  if (user === 'System') return <Storage />;
  return <Person />;
};

const getAvatarColor = (user: string) => {
  if (user === 'Team') return 'secondary';
  if (user === 'System') return 'info';
  return 'primary';
};

const MotionListItem = motion(ListItem);

export default function ActivityFeed() {
  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Recent Activity
        </Typography>
        <List>
          {recentActivities.map((activity, index) => (
            <MotionListItem
              key={activity.id}
              alignItems="flex-start"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              whileHover={{ x: 5, backgroundColor: 'rgba(25, 118, 210, 0.05)' }}
            >
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: `${getAvatarColor(activity.user)}.main` }}>
                  {getIcon(activity.user)}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={
                  <Typography variant="body2">
                    <strong>{activity.user}</strong> {activity.action}
                  </Typography>
                }
                secondary={
                  <Typography variant="caption" color="text.secondary">
                    {activity.timestamp}
                  </Typography>
                }
              />
            </MotionListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
