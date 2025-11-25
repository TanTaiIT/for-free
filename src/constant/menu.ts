export const MENU = {
  SALES: {
    label: 'SALES',
    children: [
      {
        label: 'SALES REPORT',
        children: [
          {
            label: 'Overall Sales',
            link: '/sales/report/overall',
          },
          {
            label: 'Sales By Staff',
            link: '/sales/report/by-staff',
          },
          {
            label: 'Sales By Item',
            link: '/sales/report/by-item',
          },
        ],
      },
      {
        label: 'SALES HISTORY',
        children: [
          {
            label: 'Sales History',
            link: '/sales/history/sales',
          },
          {
            label: 'Outstanding',
            link: '/sales/history/outstanding',
          },
          {
            label: 'Sales Transfer History',
            link: '/sales/history/sales-transfer',
          },
        ],
      },

      {
        label: 'EDIT AND DELETE HISTORY',
        children: [
          {
            label: 'Edit and Delete History',
            link: '/sales/history/edit-and-delete',
          },
        ],
      },
    ],
  },

  CLIENTS: {
    label: 'CLIENTS',
    children: [
      {
        label: 'CLIENTS',
        children: [
          {
            label: 'Clients',
            link: '/clients/clients',
          },
          {
            label: 'Families',
            link: '/clients/families',
          },
          {
            label: 'Duplicated Clients',
            link: '/clients/duplicated',
          },
          {
            label: 'Deleted Clients',
            link: '/clients/deleted',
          },
        ],
      },
      {
        label: 'CLIENT MANAGEMENT',
        children: [
          {
            label: 'Client Management',
            link: '/clients/management',
          },
          {
            label: 'Client Transfer',
            link: '/clients/transfer',
          },
        ],
      },
      {
        label: 'MESSAGES',
        children: [
          {
            label: 'Messages History',
            link: '/clients/messages/history',
          },
          {
            label: 'Setup Automatic Messaging',
            link: '/clients/messages/setup-automatic',
          },
          {
            label: 'Sender Number Setup',
            link: '/clients/messages/sender-number',
          },
          {
            label: 'Setup KakaoTalk',
            link: '/clients/messages/setup-kakaotalk',
          },
        ],
      },
    ],
  },

  STAFF: {
    label: 'STAFF',
    children: [
      {
        label: 'STAFF',
        children: [
          {
            label: 'Time Clock',
            link: '/staff/time-clock',
          },
          {
            label: 'Staff Goal',
            link: '/staff/goal',
          },
          {
            label: 'Payslips',
            link: '/staff/payslips',
          },
          {
            label: 'Staffs',
            link: '/staff/list',
          },
        ],
      },
    ],
  },

  INVENTORY: {
    label: 'INVENTORY',
    children: [
      {
        label: 'STOCK MANAGEMENT',
        children: [
          {
            label: 'Stock Internal Use',
            link: '/inventory/stock/internal-use',
          },
          {
            label: 'Stock Adjustment',
            link: '/inventory/stock/adjustment',
          },
          {
            label: 'Stock History',
            link: '/inventory/stock/history',
          },
          {
            label: 'Stock Status',
            link: '/inventory/stock/status',
          },
        ],
      },
      {
        label: 'RECEIVINGS',
        children: [
          {
            label: 'Receivings',
            link: '/inventory/receivings',
          },
          {
            label: 'Suppliers',
            link: '/inventory/suppliers',
          },
        ],
      },
    ],
  },

  EXPENDITURE: {
    label: 'EXPENDITURE',
    children: [
      {
        label: 'EXPENDITURE',
        children: [
          {
            label: 'Expenditure History',
            link: '/expenditure/history',
          },
          {
            label: 'Expenditure Summary',
            link: '/expenditure/summary',
          },
          {
            label: 'Expenditure Items',
            link: '/expenditure/items',
          },
        ],
      },
    ],
  },

  REPORT: {
    label: 'REPORT',
    children: [
      {
        label: 'REPORTS',
        children: [
          {
            label: 'Reports',
            link: '/report/list',
          },
        ],
      },
    ],
  },

  SETUP: {
    label: 'SETUP',
    children: [
      {
        label: 'SERVICE & PRODUCT',
        children: [
          {
            label: 'Services',
            link: '/setup/services',
          },
          {
            label: 'Prepaid Cards',
            link: '/setup/prepaid-cards',
          },
          {
            label: 'Packages',
            link: '/setup/packages',
          },
          {
            label: 'Products',
            link: '/setup/products',
          },
          {
            label: 'Product Categories',
            link: '/setup/product-categories',
          },
        ],
      },
      {
        label: 'BASIC SETUP',
        children: [
          {
            label: 'Misc Codes',
            link: '/setup/misc-codes',
          },
          {
            label: 'Loyalty Points Setup',
            link: '/setup/loyalty-points',
          },
          {
            label: 'Consent Management',
            link: '/setup/consent-management',
          },
          {
            label: 'Sales Statement Setup',
            link: '/setup/sales-statement',
          },
          {
            label: 'Environment Setup',
            link: '/setup/environment',
          },
        ],
      },
      {
        label: 'EXTRA SERVICES',
        children: [
          {
            label: 'AhaCall Service',
            link: '/setup/ahacall-service',
          },
        ],
      },
    ],
  },

  SUPPORT: {
    label: 'SUPPORT',
    children: [
      {
        label: 'SUPPORT',
        children: [
          {
            label: 'Notices',
            link: '/support/notices',
          },
          {
            label: 'Contact Chat',
            link: '/support/contact-chat',
          },
          {
            label: 'Headquarters Notice',
            link: '/support/headquarters-notice',
          },
          {
            label: 'Branch Board',
            link: '/support/branch-board',
          },
          {
            label: 'Remote Support',
            link: '/support/remote-support',
          },
          {
            label: 'Help Center Information',
            link: '/support/help-center',
          },
        ],
      },
    ],
  },

  HELP: {
    label: 'HELP',
    children: [
      {
        label: 'HELP',
        children: [
          {
            label: 'Help',
            link: '/help',
          },
        ],
      },
    ],
  },
}
