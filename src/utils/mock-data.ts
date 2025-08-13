export const mockSidebarLinks = [
  {
    icon: "globe",
    title: "Get Started",
    route: "/dashboard/get-started",
  },
  {
    icon: "dashboard",
    title: "Dashboard",
    route: "/dashboard",
  },
  {
    icon: "account",
    title: "Accounts",
    route: "/dashboard/accounts",
  },
];

export const mockUser = {
  name: "John Doe",
  email: "john@example.com",
  avatar: "GA",
};

export const mockTransactions = [
  {
    id: 1,
    type: "credit",
    amount: 1000,
    description: "Salary deposit",
    date: "2024-01-15",
  },
  {
    id: 2,
    type: "debit",
    amount: 250,
    description: "Grocery shopping",
    date: "2024-01-14",
  },
];

export const mockFinancialData = {
  totalBalance: 5000,
  monthlyIncome: 4000,
  monthlyExpenses: 2500,
  transactions: mockTransactions,
};