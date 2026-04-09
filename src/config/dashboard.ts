import type { DashboardConfig } from '@/types/dashboard';

const config: DashboardConfig = {
  "clientId": "181bacf9b107ad81ea20791c1d0b91db",
  "clientName": "Eric Phifer LLC",
  "clientDomain": "ericphifer.com",
  "clientEmail": "eric@ericphifer.tech",
  "enabledWidgets": [
    "quickActions",
    "siteAnalytics",
    "helpfulLinks"
  ],
  "quickActions": [
    {
      "label": "View Live Site",
      "url": "https://ericphifer.com",
      "icon": "Globe"
    },
    {
      "label": "Open Studio",
      "url": "https://studio.ericphiferllc.com",
      "icon": "PencilLine"
    }
  ],
  "tutorialVideos": [],
  "helpfulLinks": [
    {
      "label": "Live Site",
      "url": "https://ericphifer.com",
      "description": "View your published website"
    },
    {
      "label": "Sanity Studio",
      "url": "https://studio.ericphifer.com",
      "description": "Edit your site content"
    }
  ],
  "contentEditors": [],
  "analytics": {
    "provider": "simple-analytics",
    "simpleAnalyticsId": "ericphifer.com",
    "internalRoutes": [
      "/analytics",
      "/billing",
      "/content-kit",
      "/support"
    ],
    "conversionPage": "/contact"
  },
  "contentKit": {
    "enabled": true,
    "sections": [
      {
        "id": "your_business",
        "label": "Your Business",
        "description": "Business name, tagline, industry, location, years in business",
        "enabled": true,
        "required": true
      },
      {
        "id": "services_products",
        "label": "Services / Products",
        "description": "What you offer — repeatable entries with name, description, price range",
        "enabled": true,
        "required": true
      },
      {
        "id": "your_story",
        "label": "Your Story",
        "description": "Origin story, mission statement, values, team members",
        "enabled": true,
        "required": false
      },
      {
        "id": "your_customers",
        "label": "Your Customers",
        "description": "Testimonials, client logos, case studies",
        "enabled": true,
        "required": false
      },
      {
        "id": "brand_style",
        "label": "Brand & Style",
        "description": "Logo upload, brand personality, inspiration photos",
        "enabled": true,
        "required": true
      },
      {
        "id": "practical_details",
        "label": "Practical Details",
        "description": "Phone, email, address, hours, social links",
        "enabled": true,
        "required": true
      },
      {
        "id": "your_goals",
        "label": "Your Goals",
        "description": "Primary website goal, secondary goals, target audience",
        "enabled": true,
        "required": true
      }
    ],
    "maxPersonalityPicks": 4,
    "welcomeMessage": "",
    "completionEmailNotify": true
  }
};

export default config;
