// src/data/dashboardData.js
export const initialDashboardData = {
  categories: [
    {
      id: "cspm",
      name: "CSPM Executive Dashboard",
      widgets: [
        {
          id: "widget-1",
          name: "Cloud Accounts",
          type: "donut",
          data: {
            total: 2,
            connected: 2,
            notConnected: 0,
          },
        },
        {
          id: "widget-2",
          name: "Cloud Account Risk Assessment",
          type: "donut",
          data: {
            total: 9659,
            failed: 1689,
            warning: 681,
            notAvailable: 36,
            passed: 7253,
          },
        },
      ],
    },
    {
      id: "cwpp",
      name: "CWPP Dashboard",
      widgets: [
        {
          id: "widget-3",
          name: "Top 5 Namespace Specific Alerts",
          type: "empty",
          data: { message: "No Graph data available!" },
        },
        {
          id: "widget-4",
          name: "Workload Alerts",
          type: "empty",
          data: { message: "No Graph data available!" },
        },
      ],
    },
    {
      id: "registry",
      name: "Registry Scan",
      widgets: [
        {
          id: "widget-5",
          name: "Image Risk Assessment",
          type: "progress",
          data: {
            total: 1470,
            critical: 4,
            high: 150,
            medium: 316,
            low: 1000,
          },
        },
        {
          id: "widget-6",
          name: "Image Security Issues",
          type: "progress",
          data: {
            total: 2,
            critical: 2,
            high: 2,
          },
        },
      ],
    },
  ],
};
