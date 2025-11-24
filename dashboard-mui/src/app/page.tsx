'use client';

import { useState } from 'react';
import { Box, Toolbar } from '@mui/material';
import { TrackChanges, FolderOpen, Storage, People } from '@mui/icons-material';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import MetricCard from '@/components/MetricCard';
import RevenueChart from '@/components/Charts/RevenueChart';
import IndustryChart from '@/components/Charts/IndustryChart';
import PerformanceChart from '@/components/Charts/PerformanceChart';
import UseCasesTable from '@/components/UseCasesTable';
import QuickActions from '@/components/QuickActions';
import ActivityFeed from '@/components/ActivityFeed';
import Footer from '@/components/Footer';
import { metricsData } from '@/lib/mockData';

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header onMenuClick={handleDrawerToggle} />
      <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerToggle} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Toolbar />
        <Box sx={{ p: 3, flexGrow: 1 }}>
          {/* Metric Cards Row */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 3, mb: 3 }}>
            <Box>
              <MetricCard
                title="Total Use Cases"
                value={metricsData.totalUseCases.value}
                change={metricsData.totalUseCases.change}
                icon={TrackChanges}
              />
            </Box>
            <Box>
              <MetricCard
                title="Active Projects"
                value={metricsData.activeProjects.value}
                change={metricsData.activeProjects.change}
                icon={FolderOpen}
              />
            </Box>
            <Box>
              <MetricCard
                title="Data Sources"
                value={metricsData.dataSources.value}
                change={metricsData.dataSources.change}
                icon={Storage}
              />
            </Box>
            <Box>
              <MetricCard
                title="Team Members"
                value={metricsData.teamMembers.value}
                change={metricsData.teamMembers.change}
                icon={People}
              />
            </Box>
          </Box>

          {/* Charts Row 1: Revenue + Industry */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' }, gap: 3, mb: 3 }}>
            <RevenueChart />
            <IndustryChart />
          </Box>

          {/* Charts Row 2: Performance + Quick Actions */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 3, mb: 3 }}>
            <PerformanceChart />
            <QuickActions />
          </Box>

          {/* Table and Activity */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' }, gap: 3 }}>
            <UseCasesTable />
            <ActivityFeed />
          </Box>
        </Box>
        <Footer />
      </Box>
    </Box>
  );
}
