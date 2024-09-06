export const sidebarMenu = [
  [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: 'home',
    },
  ],
  [
    {
      id: 'ap',
      title: 'Bills/Payables',
      icon: 'payables',
      counter: 12,
    },
    {
      id: 'vendors',
      title: 'Vendors',
      icon: 'truck',
    },
  ],
  [
    {
      id: 'ar',
      title: 'Invoices/Receivables',
      icon: 'receivables',
      counter: 3,
    },
    {
      id: 'customers',
      title: 'Customers',
      icon: 'briefcase',
    },
  ],
  [
    {
      id: 'configurator',
      title: 'Configurator',
      icon: 'adjustments',
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: 'cog',
      childrens: [
        {
          id: 'business-details',
          title: 'Business details',
          icon: 'office-building',
        },
        {
          id: 'user-management',
          title: 'User management',
          icon: 'users',
        },
      ],
    },
  ],
] as const
