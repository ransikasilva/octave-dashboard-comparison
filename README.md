# OCTAVE Analytics Dashboard - UI Framework Comparison

A comprehensive comparison project showcasing the same analytics dashboard built three times using different UI frameworks: **Tailwind CSS**, **Material UI (MUI)**, and **Ant Design**.

![Dashboard Preview](./logo.png)

## 📋 Project Overview

This project demonstrates how the same functional requirements can be implemented using three popular UI frameworks, allowing for direct comparison of:
- Development experience
- Code structure and complexity
- Performance metrics
- Customization capabilities
- Modern animations and micro-interactions

**Built for:** OCTAVE - Data and Advanced Analytics Centre of Excellence at John Keells Holdings (JKH), Sri Lanka

## 🚀 Live Demos

- **Tailwind CSS:** [Coming Soon]
- **Material UI:** [Coming Soon]
- **Ant Design:** [Coming Soon]

## 📁 Repository Structure

```
octave-dashboard-comparison/
├── dashboard-tailwind/     # Version 1: Tailwind CSS v4
├── dashboard-mui/          # Version 2: Material UI v7
├── dashboard-antd/         # Version 3: Ant Design v6
├── logo.png                # OCTAVE logo
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## 🛠️ Tech Stack

### Common Technologies (All Versions)
- **Next.js** 16.0.3 (App Router)
- **React** 19.2.0
- **TypeScript** 5.x
- **Recharts** 3.5.0 (Data visualization)
- **Framer Motion** (Animations)

### Version-Specific

#### 1. Tailwind CSS Dashboard
- **Tailwind CSS** v4 (latest)
- **Lucide React** (icons)
- Modern CSS-first configuration

#### 2. Material UI Dashboard
- **@mui/material** v7.3.5
- **@mui/icons-material** v7.3.5
- **Emotion** for styling

#### 3. Ant Design Dashboard
- **antd** v6.0.0
- **@ant-design/icons** v6.1.0
- ConfigProvider for theming

## ✨ Features

All three versions include identical functionality:

### Dashboard Components
- 📊 **4 Metric Cards** - Total Use Cases, Active Projects, Data Sources, Team Members
- 📈 **Revenue Impact Chart** - Area chart showing 6-month trends
- 📉 **Industry Distribution Chart** - Bar chart across 7 industry verticals
- 🎯 **Model Performance Chart** - Pie chart with performance distribution
- 📋 **Use Cases Table** - Sortable, paginated table with 10 sample entries
- ⚡ **Quick Actions Panel** - 4 action buttons
- 🕒 **Recent Activity Feed** - Latest 5 activities with timestamps
- 🌓 **Dark/Light Mode** - Full theme support
- 📱 **Responsive Design** - Mobile, tablet, and desktop layouts

### Modern Animations (2025 Design Trends)
- ✨ **Stagger entrance animations** for metric cards
- ✨ **Smooth hover effects** with scale and lift
- ✨ **Chart entrance animations** with delays
- ✨ **Button micro-interactions** (scale, slide)
- ✨ **Continuous pulse** on notification badges
- ✨ **Bouncing trend icons**
- ✨ **Table row stagger** animations
- ✨ **Activity feed hover** effects

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

Clone the repository:
```bash
git clone https://github.com/ransikasilva/octave-dashboard-comparison.git
cd octave-dashboard-comparison
```

### Run Each Dashboard

#### Tailwind CSS Version
```bash
cd dashboard-tailwind
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

#### Material UI Version
```bash
cd dashboard-mui
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

#### Ant Design Version
```bash
cd dashboard-antd
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## 📦 Deployment on Vercel

### Monorepo Deployment

This project uses a monorepo structure. Deploy all three dashboards separately on Vercel:

1. **Import Repository**
   - Go to [Vercel](https://vercel.com)
   - Import `octave-dashboard-comparison` from GitHub

2. **Create Three Projects**

**Project 1: Tailwind Dashboard**
- Project Name: `octave-tailwind`
- Framework Preset: Next.js
- Root Directory: `dashboard-tailwind`
- Build Command: `npm run build`
- Output Directory: `.next`

**Project 2: MUI Dashboard**
- Project Name: `octave-mui`
- Framework Preset: Next.js
- Root Directory: `dashboard-mui`
- Build Command: `npm run build`
- Output Directory: `.next`

**Project 3: Ant Design Dashboard**
- Project Name: `octave-antd`
- Framework Preset: Next.js
- Root Directory: `dashboard-antd`
- Build Command: `npm run build`
- Output Directory: `.next`

### Expected URLs
- `https://octave-tailwind.vercel.app`
- `https://octave-mui.vercel.app`
- `https://octave-antd.vercel.app`

## 📊 Comparison Metrics

### Build Performance
| Framework | Build Time | Bundle Size | Page Load |
|-----------|-----------|-------------|-----------|
| Tailwind  | TBD       | TBD         | TBD       |
| MUI       | TBD       | TBD         | TBD       |
| Ant Design| TBD       | TBD         | TBD       |

### Development Experience
- **Setup Time:** How long to get started?
- **Learning Curve:** Ease of use for new developers
- **Documentation:** Quality and completeness
- **Customization:** Ease of styling and theming
- **TypeScript Support:** Type safety and IntelliSense

### Key Findings
*To be updated after deployment and testing*

## 🎨 Design System

### Color Palette
```css
Primary:   #1976D2  /* Blue */
Secondary: #DC004E  /* Pink/Red */
Success:   #2E7D32  /* Green */
Warning:   #ED6C02  /* Orange */
Error:     #D32F2F  /* Red */
Info:      #0288D1  /* Light Blue */
```

### Mock Data
All dashboards use identical mock data:
- 48 total use cases
- 23 active projects
- 156 data sources
- 89 team members
- 10 sample use cases across 7 industry verticals

## 📝 License

This project is created for educational and comparison purposes.

## 👥 Credits

**Company:** OCTAVE - John Keells Holdings
**Project Type:** UI Framework Comparison
**Built With:** Next.js + React 19 + TypeScript

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Material UI](https://mui.com)
- [Ant Design](https://ant.design)
- [Framer Motion](https://www.framer.com/motion/)

---

**Last Updated:** November 2024
**Version:** 1.0.0
