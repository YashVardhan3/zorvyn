# Zorvyn Finance Dashboard

A modern, interactive finance dashboard for tracking and understanding personal financial activity. Built with **Angular 21** and **Tailwind CSS 4**.

![Angular](https://img.shields.io/badge/Angular-21-red?logo=angular)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Chart.js](https://img.shields.io/badge/Chart.js-4.5-FF6384?logo=chartdotjs)

## ✨ Features

| Feature | Description |
|---------|-------------|
| **📊 Dashboard Overview** | Summary cards showing Total Balance, Income, and Expenses |
| **📈 Balance Trend** | Interactive line chart showing balance changes over time |
| **🍩 Spending Breakdown** | Doughnut chart visualizing expenses by category |
| **💳 Transactions** | View all transactions with date, amount, category & type |
| **🔐 Role-Based Access** | Admin can add transactions; Viewer has read-only access |
| **🔄 Role Switching** | Admins can toggle to Viewer mode for demonstration |
| **📱 Responsive Design** | Works seamlessly on mobile, tablet, and desktop |
| **🌐 Mock API** | Integrates with SwaggerHub API for transaction data |

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Open in browser
# http://localhost:4200
```

## 🔑 Demo Credentials

| Role | Email | Features |
|------|-------|----------|
| **Admin** | `admin@zorvyn.com` | Full access - add transactions, view all data, switch roles |
| **Viewer** | `viewer@zorvyn.com` | Read-only access - view dashboard and transactions |

> Password is pre-filled for demo purposes.

## 🏗️ Project Structure

```
src/app/
├── core/
│   ├── guards/         # Route guards (auth-guard, login-guard)
│   ├── interceptors/   # HTTP interceptors
│   └── services/       # Finance & Auth services
├── layout/
│   └── dashboard-layout/  # Main layout with sidebar & header
├── pages/
│   ├── login/          # Login page
│   ├── dashboard/      # Main dashboard with charts
│   └── admin/          # Add transaction form (Admin only)
└── app.routes.ts       # Route configuration
```

## 🛠️ Tech Stack

- **Framework**: Angular 21 (standalone components)
- **Styling**: Tailwind CSS 4
- **Charts**: Chart.js + ng2-charts
- **State Management**: RxJS BehaviorSubjects
- **HTTP Client**: Angular HttpClient with Mock API
- **Routing**: Angular Router with Guards

## 📖 Documentation

| Document | Description |
|----------|-------------|
| [QUICKSTART.md](./QUICKSTART.md) | Step-by-step setup and testing guide |
| [README_DASHBOARD.md](./README_DASHBOARD.md) | Complete feature documentation |
| [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) | Common issues and solutions |

## 📝 Scripts

```bash
npm start       # Start dev server at http://localhost:4200
npm run build   # Production build to dist/zorvyn/browser
npm run test    # Run unit tests with Vitest
npm run watch   # Build in watch mode
```

## 🎯 Core Requirements Fulfilled

- ✅ Summary cards (Total Balance, Income, Expenses)
- ✅ Time-based visualization (Balance trend line chart)
- ✅ Categorical visualization (Spending breakdown doughnut chart)
- ✅ Transaction list with filtering capabilities
- ✅ Role-based UI (Admin/Viewer with toggle)
- ✅ Financial insights (transaction count, running balance)
- ✅ Responsive design (mobile-first approach)
- ✅ Clean state management with RxJS

## 📄 License

MIT License - feel free to use this project for learning or assessment purposes.

---

**Built with ❤️ using Angular 21**
