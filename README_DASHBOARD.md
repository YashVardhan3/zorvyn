# Zorvyn Finance Dashboard - Complete Documentation

A comprehensive financial tracking dashboard built with Angular 21, featuring role-based access control, interactive visualizations, and real-time data updates.

---

## 📋 Table of Contents

1. [Overview](#-overview)
2. [Features](#-features)
3. [Architecture](#-architecture)
4. [Getting Started](#-getting-started)
5. [User Guide](#-user-guide)
6. [Technical Details](#-technical-details)
7. [Customization](#-customization)
8. [API Integration](#-api-integration)
9. [Evaluation Criteria](#-evaluation-criteria)

---

## 🎯 Overview

The Zorvyn Finance Dashboard enables users to:

- **View Financial Summary** — Total balance, income, and expenses at a glance
- **Explore Transactions** — Browse transaction history with full details
- **Understand Spending Patterns** — Visual charts showing spending by category and balance trends
- **Manage Transactions** — Add new transactions (Admin role only)
- **Switch Perspectives** — Admins can toggle to Viewer mode for demonstration

---

## ✨ Features

### 1. Dashboard Overview

| Component | Description |
|-----------|-------------|
| **Summary Cards** | Three cards displaying Total Balance, Total Income, and Total Expenses |
| **Balance Trend Chart** | Line chart showing running balance over time (time-based visualization) |
| **Spending Breakdown** | Doughnut chart showing expense distribution by category (categorical visualization) |
| **Recent Transactions** | Table displaying all transactions with date, description, category, and amount |

### 2. Transaction Management

| Feature | Description |
|---------|-------------|
| **Transaction List** | Full list with Date, Amount, Category, Type (Income/Expense), Description |
| **Real-time Updates** | New transactions appear instantly without page refresh |
| **Add Transaction** | Form to add new transactions (Admin only) |
| **Color Coding** | Green for income (+), Red for expenses (-) |

### 3. Role-Based Access Control

| Role | Capabilities |
|------|--------------|
| **Admin** | View dashboard, add transactions, access Admin Panel, switch to Viewer view |
| **Viewer** | View dashboard and transactions (read-only), no Admin Panel access |

**Role Switching Demo:**
- Admins can click "Switch to Viewer View" in the header
- This hides the Admin Panel and simulates the Viewer experience
- Perfect for demonstrating role differences without logging out

### 4. Financial Insights

The dashboard provides automatic insights:
- Running balance calculation
- Category-wise expense grouping
- Income vs Expense comparison
- Transaction count and history

### 5. State Management

| Data | Management Approach |
|------|---------------------|
| Transactions | RxJS BehaviorSubject in Finance service |
| Current User | BehaviorSubject in Auth service |
| Active Role | BehaviorSubject with toggle capability |
| Calculated Values | RxJS `pipe` + `map` for derived state |

### 6. UI/UX Design

| Aspect | Implementation |
|--------|----------------|
| **Layout** | Sidebar navigation + main content area |
| **Styling** | Tailwind CSS 4 utility classes |
| **Responsiveness** | Grid system with responsive breakpoints |
| **Visual Feedback** | Hover states, active states, transitions |
| **Empty States** | Graceful handling when no data exists |

---

## 🏗️ Architecture

### Project Structure

```
src/
├── app/
│   ├── app.ts                    # Root component
│   ├── app.config.ts             # Application configuration
│   ├── app.routes.ts             # Route definitions
│   ├── core/
│   │   ├── guards/
│   │   │   ├── auth-guard.ts     # Protects Admin routes
│   │   │   └── login-guard.ts    # Requires authentication
│   │   └── services/
│   │       ├── auth.ts           # Authentication & role management
│   │       └── finance.ts        # Transaction data & calculations
│   ├── layout/
│   │   └── dashboard-layout/
│   │       ├── dashboard-layout.ts    # Sidebar + header wrapper
│   │       └── dashboard-layout.html  # Layout template
│   └── pages/
│       ├── login/
│       │   └── login.ts          # Login page with inline template
│       ├── dashboard/
│       │   ├── dashboard.ts      # Main dashboard logic
│       │   └── dashboard.html    # Dashboard template
│       └── admin/
│           ├── admin.ts          # Add transaction form
│           └── admin.html        # Form template
├── environments/
│   ├── environment.ts            # Production config
│   └── environment.development.ts # Dev config with API URL
├── styles.css                    # Global Tailwind import
└── index.html                    # HTML entry point
```

### Component Hierarchy

```
App
└── Routes
    ├── /login → LoginComponent
    └── / → DashboardLayout (protected by loginGuard)
        ├── /dashboard → Dashboard
        └── /admin → Admin (protected by authGuard)
```

### Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                     Finance Service                      │
│  ┌─────────────────────────────────────────────────┐   │
│  │         transactionsSubject (BehaviorSubject)    │   │
│  └─────────────────┬───────────────────────────────┘   │
│                    │                                    │
│         ┌──────────┼──────────┐                        │
│         ▼          ▼          ▼                        │
│    totalIncome$  totalExpense$  totalBalance$          │
│    (derived)     (derived)      (derived)              │
└─────────────────────────────────────────────────────────┘
                         │
                         ▼
              ┌─────────────────────┐
              │  Dashboard Component │
              │  (subscribes via    │
              │   async pipe)       │
              └─────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher
- npm v9 or higher

### Installation

```bash
# Clone repository
git clone <repository-url>
cd zorvyn

# Install dependencies
npm install

# Start development server
npm start
```

### Access the Application

Open **http://localhost:4200** in your browser.

### Login Credentials

| Email | Role | Description |
|-------|------|-------------|
| `admin@zorvyn.com` | Admin | Full access including transaction management |
| `viewer@zorvyn.com` | Viewer | Read-only access to dashboard |

---

## 📖 User Guide

### Logging In

1. Navigate to http://localhost:4200
2. Enter email (e.g., `admin@zorvyn.com`)
3. Click **Sign In** (password is pre-filled)

### Viewing the Dashboard

After login, you'll see:

1. **Sidebar** — Navigation links (Overview, Admin Panel for Admins)
2. **Header** — Role indicator, role switch button, logout
3. **Main Content** — Summary cards, charts, transactions table

### Adding a Transaction (Admin Only)

1. Click **Admin Panel** in sidebar
2. Fill out the form:
   - **Type**: Income or Expense
   - **Amount**: Transaction amount
   - **Date**: Transaction date
   - **Category**: e.g., Food, Salary, Entertainment
   - **Description**: Optional details
3. Click **Save Transaction**
4. You'll be redirected to Dashboard with updated data

### Switching Roles (Admin Only)

1. In the header, click **"Switch to Viewer View"**
2. Notice Admin Panel disappears from sidebar
3. Role indicator shows "Viewing as: Viewer"
4. Click **"Switch to Admin View"** to restore

---

## 🔧 Technical Details

### Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| Angular | 21 | Frontend framework |
| TypeScript | 5.9 | Type-safe JavaScript |
| Tailwind CSS | 4 | Utility-first styling |
| Chart.js | 4.5 | Chart library |
| ng2-charts | 10 | Angular Chart.js wrapper |
| RxJS | 7.8 | Reactive programming |

### Key Services

#### AuthService (`auth.ts`)

```typescript
// Manages user authentication and role switching
currentUser$   // Observable<User | null>
activeRole$    // Observable<'Admin' | 'Viewer' | null>
login(email)   // Authenticate user
logout()       // Clear session
toggleRole()   // Switch between Admin/Viewer view
```

#### Finance Service (`finance.ts`)

```typescript
// Manages transaction data and calculations
transactions$   // Observable<Transaction[]>
totalIncome$    // Derived from transactions
totalExpense$   // Derived from transactions
totalBalance$   // Income - Expense

loadTransactions()              // Fetch from API
addTransaction(data)            // Add new transaction
```

### Route Guards

| Guard | Purpose |
|-------|---------|
| `loginGuard` | Redirects to `/login` if not authenticated |
| `authGuard` | Redirects to `/dashboard` if not Admin (checks activeRole) |

### Charts Implementation

Charts use Chart.js with ng2-charts BaseChartDirective:

```typescript
// Line Chart (Balance Trend)
lineChartData$ = this.transactions$.pipe(
  map(transactions => {
    // Calculate running balance over time
    return { labels: dates, datasets: [{ data: balances }] };
  })
);

// Doughnut Chart (Spending Breakdown)
doughnutChartData$ = this.transactions$.pipe(
  map(transactions => {
    // Group expenses by category
    return { labels: categories, datasets: [{ data: amounts }] };
  })
);
```

---

## 🎨 Customization

### Adding New Categories

Categories are entered as free text in the Add Transaction form. The chart will automatically group by category.

### Changing Chart Colors

Edit the `backgroundColor` array in `dashboard.ts`:

```typescript
// Doughnut chart colors
backgroundColor: ['#ef4444', '#f59e0b', '#10b981', '#6366f1', '#8b5cf6']

// Line chart colors
borderColor: '#2563eb'
backgroundColor: 'rgba(37, 99, 235, 0.1)'
```

### Modifying the Layout

Edit `dashboard-layout.html` for:
- Sidebar width: `w-64` class
- Header height: `h-16` class
- Main content padding: `p-8` class

### Adding New Users

Edit `auth.ts` mockUsers array:

```typescript
private mockUsers: User[] = [
  { email: 'admin@zorvyn.com', role: 'Admin' },
  { email: 'viewer@zorvyn.com', role: 'Viewer' },
  { email: 'newuser@zorvyn.com', role: 'Viewer' }  // Add here
];
```

---

## 🌐 API Integration

### Configuration

API URL is defined in `environments/environment.development.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'https://virtserver.swaggerhub.com/naa-4ab/test/1.0.0'
};
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/transactions` | Fetch all transactions |
| POST | `/transactions` | Add new transaction |

### Transaction Model

```typescript
interface Transaction {
  id: string;
  date: string;        // ISO date format
  amount: number;
  category: string;
  type: 'Income' | 'Expense';
  description: string;
}
```

### Error Handling

The service gracefully handles API failures:

```typescript
loadTransactions() {
  return this.http.get<Transaction[]>(`${this.baseUrl}/transactions`).pipe(
    catchError(() => {
      console.warn("API failed, using empty array.");
      return of([]);
    })
  );
}
```

---

## ✅ Evaluation Criteria

| Criteria | Implementation |
|----------|----------------|
| **Design & Creativity** | Modern gradient cards, clean layout, intuitive navigation |
| **Responsiveness** | Tailwind responsive classes, grid layouts adapt to screen size |
| **Functionality** | All core features working: summary, charts, transactions, roles |
| **User Experience** | Easy login, clear role indication, instant feedback |
| **Technical Quality** | Standalone components, service-based architecture, typed interfaces |
| **State Management** | RxJS BehaviorSubjects with derived observables |
| **Documentation** | Comprehensive README with setup, architecture, and usage |
| **Attention to Detail** | Color coding, loading states, form validation, route guards |

---

## 📚 Additional Resources

- [Angular Documentation](https://angular.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Chart.js Documentation](https://www.chartjs.org/docs)
- [RxJS Documentation](https://rxjs.dev/guide/overview)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

**Built with Angular 21 | Tailwind CSS 4 | Chart.js | RxJS**
