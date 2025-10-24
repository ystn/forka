# Admin Feature

This feature provides a comprehensive admin dashboard for managing a restaurant's operations.

## Components

### AdminSidebar
A navigation sidebar component with the following menu items:
- **Orders**: Manage restaurant orders
- **PoS**: Point of Sale interface for in-store transactions
- **Products**: Manage menu items
  - Categories: Organize products into categories
  - Products: Add, edit, and manage individual products
- **Customers**: Customer management
  - Customers: View and manage customer profiles
  - Email Marketing: Send email campaigns
  - SMS Marketing: Send SMS campaigns
- **Configuration**: Restaurant settings and preferences

### AdminLayout
The main layout component that provides:
- Sidebar navigation
- Top header with page title
- User profile indicator
- Main content area

## Pages

### AdminDashboardPage
Main dashboard with overview statistics and recent orders.

### OrdersPage
Complete order management interface with:
- Order listing and filtering
- Status management
- Customer information
- Order details

### PosPage
Point of Sale interface for in-store transactions:
- Product selection by category
- Order building and management
- Payment processing
- Receipt printing

### ProductsPage
Product management interface:
- Product listing and search
- Category filtering
- Stock management
- Sales analytics

### CustomersPage
Customer management system:
- Customer profiles and contact information
- Order history and spending analytics
- Loyalty program management
- Marketing campaign tools

### ConfigurationPage
Restaurant configuration settings:
- Basic restaurant information
- Operating hours
- Branding and visual customization
- Security settings
- Payment configuration

## Features

- Responsive design for all screen sizes
- Consistent UI using Tailwind CSS and Shadcn components
- Quick statistics and analytics
- Search and filtering capabilities
- Modern, clean interface
- Role-based access considerations

## Usage

```tsx
import { AdminDashboardPage } from "@/features/admin";

export default function AdminPage() {
  return <AdminDashboardPage />;
}
```

## Navigation

The sidebar supports nested navigation with expandable submenus. Navigation state is managed internally with visual indicators for active pages.

## Styling

The admin interface uses a clean, professional design with:
- White backgrounds with subtle borders
- Blue accent colors for interactive elements
- Gray text hierarchy
- Consistent spacing and typography
- Hover states and transitions