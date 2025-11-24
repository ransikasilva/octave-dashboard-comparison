'use client';

import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import MetricCard from '@/components/MetricCard';
import RevenueChart from '@/components/Charts/RevenueChart';
import IndustryChart from '@/components/Charts/IndustryChart';
import PerformanceChart from '@/components/Charts/PerformanceChart';
import UseCasesTable from '@/components/UseCasesTable';
import QuickActions from '@/components/QuickActions';
import ActivityFeed from '@/components/ActivityFeed';
import Footer from '@/components/Footer';
import { metricsData } from '@/lib/mockData';
import { Target, Briefcase, Database, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Header */}
        <Header />

        {/* Dashboard Content */}
        <main className="flex-1 p-4 lg:p-6 space-y-6">
          {/* Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <MetricCard
              title="Total Use Cases"
              value={metricsData.totalUseCases.value}
              change={metricsData.totalUseCases.change}
              trend={metricsData.totalUseCases.trend as 'up' | 'down'}
              icon={Target}
              index={0}
            />
            <MetricCard
              title="Active Projects"
              value={metricsData.activeProjects.value}
              change={metricsData.activeProjects.change}
              trend={metricsData.activeProjects.trend as 'up' | 'down'}
              icon={Briefcase}
              index={1}
            />
            <MetricCard
              title="Data Sources"
              value={metricsData.dataSources.value}
              change={metricsData.dataSources.change}
              trend={metricsData.dataSources.trend as 'up' | 'down'}
              icon={Database}
              index={2}
            />
            <MetricCard
              title="Team Members"
              value={metricsData.teamMembers.value}
              change={metricsData.teamMembers.change}
              trend={metricsData.teamMembers.trend as 'up' | 'down'}
              icon={Users}
              index={3}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueChart />
            <IndustryChart />
          </div>

          {/* Performance Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <PerformanceChart />
            </div>
            <QuickActions />
          </div>

          {/* Table and Activity Feed */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <UseCasesTable />
            </div>
            <ActivityFeed />
          </div>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
