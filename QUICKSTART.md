# Finance Dashboard - Quick Start Guide

Get the Zorvyn Finance Dashboard running in under 5 minutes.

## 📋 Prerequisites

| Requirement | Version | Check Command |
|-------------|---------|---------------|
| Node.js | 18+ | `node --version` |
| npm | 9+ | `npm --version` |

## 🚀 Installation

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Development Server

```bash
npm start
```

### Step 3: Open in Browser

Navigate to **http://localhost:4200**

---

## 🔑 Login

Use one of these demo accounts:

| Role | Email | Access Level |
|------|-------|--------------|
| **Admin** | `admin@zorvyn.com` | Full access (add transactions, switch roles) |
| **Viewer** | `viewer@zorvyn.com` | Read-only (view dashboard & transactions) |

> The password field is pre-filled — just click **Sign In**.

---

## 🎮 Testing the Features

### 1. Dashboard Overview

After logging in, you'll see:

- **Summary Cards** — Total Balance, Total Income, Total Expenses
- **Balance Trend Chart** — Line chart showing balance over time
- **Spending Breakdown** — Doughnut chart showing expenses by category
- **Recent Transactions** — Table with all transaction details

### 2. Role-Based Access

**As Admin:**
- See the "Admin Panel" link in the sidebar
- Click it to access the **Add Transaction** form
- Use "Switch to Viewer View" button in header to test Viewer perspective

**As Viewer:**
- Admin Panel is hidden from sidebar
- Can only view data, cannot add transactions

### 3. Adding a Transaction (Admin Only)

1. Log in as `admin@zorvyn.com`
2. Click **Admin Panel** in sidebar
3. Fill out the form:
   - Select **Type** (Income/Expense)
   - Enter **Amount**
   - Pick a **Date**
   - Enter **Category** (e.g., Food, Salary)
   - Add optional **Description**
4. Click **Save Transaction**
5. View updates instantly on the Dashboard!

### 4. Role Switching Demo

1. Log in as Admin
2. Click "**Switch to Viewer View**" in header
3. Notice:
   - Admin Panel link disappears from sidebar
   - Role indicator shows "Viewing as: Viewer"
4. Click "**Switch to Admin View**" to restore access

---

## 📁 Project Structure

```
src/app/
├── core/
│   ├── guards/           # Route protection
│   │   ├── auth-guard.ts     # Admin-only routes
│   │   └── login-guard.ts    # Authentication check
│   └── services/
│       ├── auth.ts           # User & role management
│       └── finance.ts        # Transaction data & calculations
├── layout/
│   └── dashboard-layout/     # Sidebar + header wrapper
├── pages/
│   ├── login/                # Login page
│   ├── dashboard/            # Main dashboard with charts
│   └── admin/                # Add transaction form
└── app.routes.ts             # Route definitions
```

---

## 🔧 Commands Reference

| Command | Description |
|---------|-------------|
| `npm start` | Start dev server at localhost:4200 |
| `npm run build` | Production build → `dist/zorvyn/browser` |
| `npm run test` | Run unit tests with Vitest |
| `npm run watch` | Build with file watching |

---

## 🌐 API Integration

The app connects to a SwaggerHub mock API:

```
https://virtserver.swaggerhub.com/naa-4ab/test/1.0.0
```

**Endpoints used:**
- `GET /transactions` — Load initial transaction data
- `POST /transactions` — Add new transaction (for API demonstration)

> Note: New transactions are stored locally in BehaviorSubject for real-time updates.

---

## ✅ Feature Checklist

| Feature | Status | Notes |
|---------|--------|-------|
| Summary Cards | ✅ | Balance, Income, Expenses |
| Line Chart | ✅ | Balance trend over time |
| Doughnut Chart | ✅ | Spending by category |
| Transaction List | ✅ | With date, description, amount |
| Add Transaction | ✅ | Admin role only |
| Role Toggle | ✅ | Admin can switch to Viewer view |
| Route Guards | ✅ | Protect admin routes |
| Mock API | ✅ | SwaggerHub integration |
| Responsive UI | ✅ | Mobile-friendly layout |

---

## 🐛 Quick Fixes

**Charts not showing?**
→ Check browser console for errors. Ensure `npm install` completed successfully.

**Can't access Admin Panel?**
→ Make sure you're logged in as `admin@zorvyn.com` and viewing as Admin (check header).

**Transactions not loading?**
→ The mock API may have rate limits. Refresh the page or check network tab.

---

## 📚 More Documentation

- [README.md](./README.md) — Project overview
- [README_DASHBOARD.md](./README_DASHBOARD.md) — Detailed feature documentation
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) — Common issues & solutions

---

**Ready to explore? Start with `npm start` 🚀**
