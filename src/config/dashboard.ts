import type { DashboardConfig } from '@/types/dashboard';

const config: DashboardConfig = {
  "clientId": "181bacf9b107ad81ea20791c1d0b91db",
  "clientName": "Eric Phifer LLC",
  "clientDomain": "ericphifer.com",
  "clientEmail": "eric@ericphifer.tech",
  "enabledWidgets": [
    "siteAnalytics"
  ],
  "tutorialVideos": [],
  "links": [
    {
      "label": "View Live Site",
      "url": "https://ericphifer.com"
    },
    {
      "label": "Open Studio",
      "url": "https://adminep.netlify.app"
    }
  ],
  "contentEditors": [],
  "billing": {
    "enabled": false,
    "showPendingCharges": false,
    "showOfflineInvoices": false
  },
  "submissionKinds": [
    {
      "kind": "contact",
      "one": "inquiry",
      "many": "inquiries",
      "match": "contact|sales|inquir|enquir|quote|message"
    }
  ],
  "reports": {
    "reviewCadence": "annual"
  },
  "analytics": {
    "provider": "simple-analytics",
    "simpleAnalyticsId": "ericphifer.com",
    "internalRoutes": [
      "/reports",
      "/analytics",
      "/help"
    ],
    "conversionPage": "/contact"
  }
};

export default config;
