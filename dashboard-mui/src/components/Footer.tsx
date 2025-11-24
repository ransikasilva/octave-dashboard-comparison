'use client';

import { Box, Typography, Link, IconButton } from '@mui/material';
import { LinkedIn, Article } from '@mui/icons-material';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        borderTop: 1,
        borderColor: 'divider',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          © 2024 OCTAVE - John Keells Holdings. All rights reserved.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Link href="#" color="text.secondary" underline="hover" variant="body2">
            About
          </Link>
          <Link href="#" color="text.secondary" underline="hover" variant="body2">
            Contact
          </Link>
          <Link href="#" color="text.secondary" underline="hover" variant="body2">
            Documentation
          </Link>
          <Link href="#" color="text.secondary" underline="hover" variant="body2">
            Privacy Policy
          </Link>
          <IconButton size="small" color="primary">
            <LinkedIn fontSize="small" />
          </IconButton>
          <IconButton size="small" color="primary">
            <Article fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
