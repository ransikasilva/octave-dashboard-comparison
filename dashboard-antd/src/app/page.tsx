'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Card, Statistic, Row, Col, Table, Button, Avatar, Typography, ConfigProvider, theme as antTheme } from 'antd';
import {
  DashboardOutlined,
  LineChartOutlined,
  FileTextOutlined,
  AimOutlined,
  TeamOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  NotificationOutlined,
  UserOutlined,
  BulbOutlined,
  FolderOutlined,
  DatabaseOutlined,
  PlusOutlined,
  BarChartOutlined,
  CalendarOutlined,
  FileSearchOutlined,
  ArrowUpOutlined,
  EyeOutlined,
  EditOutlined,
} from '@ant-design/icons';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { metricsData, revenueData, industryData, performanceData, useCasesData, recentActivities } from '@/lib/mockData';
import Image from 'next/image';

const MotionCard = motion(Card);
const MotionButton = motion(Button);

const { Header, Sider, Content, Footer } = Layout;
const { Title, Text } = Typography;

const COLORS = ['#2E7D32', '#1976D2', '#ED6C02', '#D32F2F'];

export default function Home() {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const menuItems = [
    { key: '1', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '2', icon: <LineChartOutlined />, label: 'Analytics' },
    { key: '3', icon: <FileTextOutlined />, label: 'Reports' },
    { key: '4', icon: <AimOutlined />, label: 'Use Cases' },
    { key: '5', icon: <TeamOutlined />, label: 'Team' },
    { key: '6', icon: <SettingOutlined />, label: 'Settings' },
  ];

  const tableColumns = [
    {
      title: 'Use Case Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Industry Vertical',
      dataIndex: 'vertical',
      key: 'vertical',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colors: Record<string, string> = {
          'Deployed': 'green',
          'In Progress': 'blue',
          'Planning': 'orange',
        };
        return (
          <span style={{
            padding: '2px 8px',
            borderRadius: '4px',
            backgroundColor: colors[status] + '20',
            color: colors[status],
            fontWeight: 500,
          }}>
            {status}
          </span>
        );
      },
    },
    {
      title: 'Impact',
      dataIndex: 'impact',
      key: 'impact',
      render: (impact: string) => {
        const colors: Record<string, string> = {
          'High': 'red',
          'Medium': 'orange',
          'Low': 'green',
        };
        return (
          <span style={{
            padding: '2px 8px',
            borderRadius: '4px',
            border: `1px solid ${colors[impact]}`,
            color: colors[impact],
            fontWeight: 500,
          }}>
            {impact}
          </span>
        );
      },
    },
    {
      title: 'Last Updated',
      dataIndex: 'lastUpdated',
      key: 'lastUpdated',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <>
          <Button type="link" icon={<EyeOutlined />} />
          <Button type="link" icon={<EditOutlined />} />
        </>
      ),
    },
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm: darkMode ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
        token: {
          colorPrimary: '#1976D2',
        },
      }}
    >
      <Layout style={{ minHeight: '100vh' }}>
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          breakpoint="lg"
          theme={darkMode ? 'dark' : 'light'}
          style={{
            overflow: 'auto',
            height: '100vh',
            position: 'fixed',
            left: 0,
            top: 0,
            bottom: 0,
            backgroundColor: darkMode ? '#141414' : '#fff',
          }}
        >
          <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)' }}>
            <Image
              src="/logo.png"
              alt="OCTAVE Logo"
              width={collapsed ? 40 : 120}
              height={40}
              style={{ objectFit: 'contain' }}
            />
          </div>
          <div style={{ marginTop: 16 }}>
            {menuItems.map((item, index) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ x: 5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: '12px 24px',
                  cursor: 'pointer',
                  color: item.key === '1' ? '#1976D2' : (darkMode ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.85)'),
                  backgroundColor: item.key === '1' ? 'rgba(25, 118, 210, 0.15)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                {item.icon}
                {!collapsed && <span>{item.label}</span>}
              </motion.div>
            ))}
          </div>
        </Sider>

        <Layout style={{ marginLeft: collapsed ? 80 : 200, transition: 'all 0.2s' }}>
          <Header style={{ padding: '0 24px', background: darkMode ? '#141414' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #f0f0f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                style={{ fontSize: 16, width: 64, height: 64 }}
              />
              <Title level={4} style={{ margin: 0 }}>Analytics Dashboard</Title>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <Text>{currentDate} {currentTime}</Text>
              <MotionButton
                type="text"
                icon={<BulbOutlined />}
                onClick={() => setDarkMode(!darkMode)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.3 }}
              />
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Button type="text" icon={<NotificationOutlined />} />
              </motion.div>
              <Avatar icon={<UserOutlined />} />
            </div>
          </Header>

          <Content style={{ margin: 24 }}>
            <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
              <Col xs={24} sm={12} lg={6}>
                <MotionCard
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' }}
                >
                  <Statistic
                    title="Total Use Cases"
                    value={metricsData.totalUseCases.value}
                    prefix={<AimOutlined style={{ color: '#1976D2' }} />}
                    suffix={<Text type="success" style={{ fontSize: 14 }}><ArrowUpOutlined /> {metricsData.totalUseCases.change}%</Text>}
                  />
                  <Text type="secondary" style={{ fontSize: 12 }}>from last month</Text>
                </MotionCard>
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <MotionCard
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' }}
                >
                  <Statistic
                    title="Active Projects"
                    value={metricsData.activeProjects.value}
                    prefix={<FolderOutlined style={{ color: '#1976D2' }} />}
                    suffix={<Text type="success" style={{ fontSize: 14 }}><ArrowUpOutlined /> {metricsData.activeProjects.change}%</Text>}
                  />
                  <Text type="secondary" style={{ fontSize: 12 }}>from last month</Text>
                </MotionCard>
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <MotionCard
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' }}
                >
                  <Statistic
                    title="Data Sources"
                    value={metricsData.dataSources.value}
                    prefix={<DatabaseOutlined style={{ color: '#1976D2' }} />}
                    suffix={<Text type="success" style={{ fontSize: 14 }}><ArrowUpOutlined /> {metricsData.dataSources.change}%</Text>}
                  />
                  <Text type="secondary" style={{ fontSize: 12 }}>from last month</Text>
                </MotionCard>
              </Col>
              <Col xs={24} sm={12} lg={6}>
                <MotionCard
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' }}
                >
                  <Statistic
                    title="Team Members"
                    value={metricsData.teamMembers.value}
                    prefix={<TeamOutlined style={{ color: '#1976D2' }} />}
                    suffix={<Text type="success" style={{ fontSize: 14 }}><ArrowUpOutlined /> {metricsData.teamMembers.change}%</Text>}
                  />
                  <Text type="secondary" style={{ fontSize: 12 }}>from last month</Text>
                </MotionCard>
              </Col>
            </Row>

            <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
              <Col xs={24} lg={12}>
                <MotionCard
                  title="Revenue Impact (Last 6 Months)"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  whileHover={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' }}
                >
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1976D2" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#1976D2" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="revenue" stroke="#1976D2" fillOpacity={1} fill="url(#colorRevenue)" animationDuration={1500} />
                    </AreaChart>
                  </ResponsiveContainer>
                </MotionCard>
              </Col>
              <Col xs={24} lg={12}>
                <MotionCard
                  title="Use Cases by Industry Vertical"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  whileHover={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' }}
                >
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={industryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="vertical" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#1976D2" radius={[8, 8, 0, 0]} animationDuration={1500} />
                    </BarChart>
                  </ResponsiveContainer>
                </MotionCard>
              </Col>
            </Row>

            <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
              <Col xs={24} lg={16}>
                <MotionCard
                  title="Model Performance Distribution"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  whileHover={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)' }}
                >
                  <ResponsiveContainer width="100%" height={350}>
                    <PieChart>
                      <Pie
                        data={performanceData}
                        cx="50%"
                        cy="45%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
                        outerRadius={100}
                        innerRadius={0}
                        fill="#8884d8"
                        dataKey="value"
                        animationDuration={1500}
                        animationBegin={700}
                      >
                        {performanceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </MotionCard>
              </Col>
              <Col xs={24} lg={8}>
                <MotionCard
                  title="Quick Actions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <MotionButton
                    type="primary"
                    icon={<PlusOutlined />}
                    block
                    style={{ marginBottom: 12 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Create New Use Case
                  </MotionButton>
                  <MotionButton
                    danger
                    icon={<BarChartOutlined />}
                    block
                    style={{ marginBottom: 12 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Generate Report
                  </MotionButton>
                  <MotionButton
                    type="primary"
                    ghost
                    icon={<CalendarOutlined />}
                    block
                    style={{ marginBottom: 12 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.6 }}
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Schedule Meeting
                  </MotionButton>
                  <MotionButton
                    icon={<FileSearchOutlined />}
                    block
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.7 }}
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Documentation
                  </MotionButton>
                </MotionCard>
              </Col>
            </Row>

            <Row gutter={[24, 24]}>
              <Col xs={24} lg={16}>
                <MotionCard
                  title="Recent Use Cases"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <Table
                    columns={tableColumns}
                    dataSource={useCasesData}
                    pagination={{ pageSize: 5 }}
                    rowKey="id"
                    onRow={(record, index) => ({
                      style: {
                        animation: `fadeInUp 0.3s ease-out ${(index || 0) * 0.05}s both`,
                      },
                    })}
                  />
                </MotionCard>
              </Col>
              <Col xs={24} lg={8}>
                <MotionCard
                  title="Recent Activity"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {recentActivities.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                        whileHover={{ x: 5, backgroundColor: 'rgba(25, 118, 210, 0.05)' }}
                        style={{
                          display: 'flex',
                          gap: 12,
                          padding: '12px 0',
                          borderBottom: index < recentActivities.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                          borderRadius: 4,
                          transition: 'background-color 0.3s'
                        }}
                      >
                        <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#1976D2', flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                          <Text strong style={{ display: 'block' }}>{item.user}</Text>
                          <Text style={{ display: 'block' }}>{item.action}</Text>
                          <Text type="secondary" style={{ fontSize: 12 }}>{item.timestamp}</Text>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </MotionCard>
              </Col>
            </Row>
          </Content>

          <Footer style={{ textAlign: 'center' }}>
            <Text type="secondary">© 2024 OCTAVE - John Keells Holdings. All rights reserved.</Text>
          </Footer>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}
