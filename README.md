# FSP Salesforce Master Dashboard

A pixel-perfect recreation of the Salesforce dashboard interface built with React, TypeScript, and Tailwind CSS using the FSP Component Library.

## Features

✨ **Complete Dashboard Recreation**
- Exact match of Salesforce Lightning interface
- All dashboard cards and sections implemented
- Interactive navigation and search

🎨 **Salesforce Design System**
- Authentic Salesforce styling and colors
- Proper spacing and typography
- Responsive layout

📊 **Dashboard Sections**
- **Connect with Your Customers** - Sales activity visualization
- **Manage & Close Deals** - Team pipeline tracking  
- **Build Your Pipeline** - Leads by source analytics
- **Today's Tasks** - Task management interface
- **Today's Events** - Calendar integration
- **My Opportunities** - Opportunity tracking
- **My Leads** - Lead management
- **Recently Viewed** - Quick access to recent items
- **Business Data Management** - Six core business modules

🛠️ **Technical Stack**
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React icons
- Vite for development and building
- FSP Component Library integration

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm run type-check
```

### Development

The development server will start at `http://localhost:3000` with hot reload enabled.

## Project Structure

```
src/
├── components/
│   ├── FSP_Salesforce_Component_Library.tsx  # Your consolidated component library
│   └── SalesforceDashboard.tsx               # Main dashboard implementation
├── App.tsx
├── main.tsx
└── index.css
```

## Dashboard Components

### Header Navigation
- App launcher with CHG ATS branding
- Global search functionality
- Main navigation tabs (Leads, Accounts, Opportunities, etc.)
- User actions and notifications

### Dashboard Cards
Each card matches the original Salesforce interface:

- **Sales Analytics Cards**: Interactive charts and data visualization
- **Activity Cards**: Today's tasks and events with empty states
- **List Cards**: My Opportunities and My Leads with data
- **Recent Items**: Recently viewed opportunities and leads
- **Business Tools**: Six-module business data management section

### Styling
- Uses Salesforce Lightning color palette
- Proper card shadows and borders
- Authentic typography and spacing
- Responsive grid layouts

## Customization

The dashboard is built with your FSP Component Library, making it easy to:
- Swap out icons using your consolidated icon library
- Modify colors using Tailwind CSS classes
- Add new dashboard cards using existing patterns
- Integrate with real data sources

## Contributing

This dashboard serves as a template for building Salesforce-style interfaces. Feel free to extend it with:
- Real data integration
- Additional dashboard cards
- Interactive functionality
- Custom business logic

## License

MIT License - Built with the FSP Salesforce Component Library