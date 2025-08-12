type SidebarLink = {
  icon: string;
  title: string;
  route: string;
};

export const sidebarLinks: SidebarLink[] = [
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
  {
    icon: "transfer",
    title: "Transfers",
    route: "/dashboard/transfers",
  },
  {
    icon: "transaction",
    title: "Transactions",
    route: "/dashboard/transactions",
  },
  {
    icon: "settings",
    title: "Settings",
    route: "/dashboard/settings",
  },
];
