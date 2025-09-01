# Employee Management System (EMS)

A modern, full-stack Employee Management System built with React, featuring a clean dashboard UI, role-based access control, and comprehensive employee management features.

## 🚀 Features

### Core Functionality
- **Employee Management**: CRUD operations for employee records
- **Attendance Tracking**: Clock in/out, daily attendance monitoring
- **Leave Management**: Request, approve, and track employee leave
- **Timesheets**: Track work hours and project time
- **Payroll Management**: Compensation tracking and processing
- **Performance Management**: Goals, reviews, and feedback systems
- **Asset Management**: Track company equipment and assignments
- **Expense Management**: Employee expense submissions and approvals
- **Reports & Analytics**: Comprehensive reporting and insights

### Technical Features
- **Modern UI/UX**: Clean, responsive design with dark/light mode
- **Role-Based Access Control (RBAC)**: Admin, HR, Manager, Employee roles
- **Global Search**: Command palette (⌘+K) for quick navigation
- **Real-time Updates**: Optimistic UI updates and real-time notifications
- **Responsive Design**: Mobile-first approach with desktop optimization
- **Accessibility**: WCAG AA compliant with keyboard navigation

## 🛠️ Tech Stack

### Frontend
- **React 18** with JSX
- **Vite** for fast development and building
- **React Router v6** for routing
- **React Query (TanStack)** for server state management
- **Zustand** for client state management
- **Tailwind CSS** for styling
- **Lucide React** for icons

### Development Tools
- **ESLint** + **Prettier** for code quality
- **Vitest** + **React Testing Library** for testing
- **MSW** for API mocking during development

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ems
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 🔐 Demo Accounts

The system comes with pre-configured demo accounts for testing different roles:

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@ems.com | admin123 |
| **HR Manager** | hr@ems.com | hr123 |
| **Team Manager** | manager@ems.com | manager123 |
| **Employee** | employee@ems.com | employee123 |

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components
│   ├── common/         # Shared components
│   ├── forms/          # Form components
│   ├── layout/         # Layout components
│   └── auth/           # Authentication components
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # Dashboard and overview
│   ├── employees/      # Employee management
│   ├── attendance/     # Attendance tracking
│   ├── leave/          # Leave management
│   ├── timesheets/     # Time tracking
│   ├── payroll/        # Payroll management
│   ├── performance/    # Performance tracking
│   ├── assets/         # Asset management
│   ├── expenses/       # Expense management
│   ├── announcements/  # Company communications
│   ├── reports/        # Reports and analytics
│   └── settings/       # System configuration
├── hooks/              # Custom React hooks
├── store/              # Zustand state management
├── services/           # API services and utilities
├── lib/                # Utility functions and constants
└── test/               # Test setup and utilities
```

## 🚀 Available Scripts

- **`npm run dev`** - Start development server
- **`npm run build`** - Build for production
- **`npm run preview`** - Preview production build
- **`npm run test`** - Run tests
- **`npm run test:ui`** - Run tests with UI
- **`npm run test:coverage`** - Run tests with coverage
- **`npm run lint`** - Run ESLint
- **`npm run format`** - Format code with Prettier

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# API Configuration
VITE_API_URL=http://localhost:3001/api

# Feature Flags
VITE_ENABLE_MOCK_DATA=true
VITE_DEBUG_MODE=true
```

### Tailwind CSS

The project uses Tailwind CSS with custom design tokens. Configuration is in `tailwind.config.js`.

### ESLint & Prettier

Code quality is enforced with ESLint and Prettier. Configuration files:
- `.eslintrc.cjs` - ESLint rules
- `.prettierrc` - Prettier formatting rules

## 🧪 Testing

The project includes comprehensive testing setup:

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### Test Structure
- **Unit Tests**: Component and utility function tests
- **Integration Tests**: Page and feature tests
- **E2E Tests**: End-to-end user flow tests (coming soon)

## 📱 Responsive Design

The application is built with a mobile-first approach:
- **Mobile**: Optimized for touch interactions
- **Tablet**: Adaptive layouts for medium screens
- **Desktop**: Full-featured desktop experience

## ♿ Accessibility

- **WCAG AA Compliance**: Meets accessibility standards
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Clear focus indicators and logical tab order

## 🌙 Dark Mode

The application supports both light and dark themes:
- **System Preference**: Automatically follows OS theme
- **User Override**: Manual theme toggle with persistence
- **Consistent Design**: All components support both themes

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access**: Granular permission system
- **Input Validation**: Client and server-side validation
- **XSS Protection**: Built-in React security features

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deployment Options

- **Vercel**: Zero-config deployment
- **Netlify**: Drag and drop deployment
- **AWS S3**: Static hosting with CloudFront
- **Docker**: Containerized deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the code examples

## 🔮 Roadmap

### Phase 1 (Current)
- ✅ Core employee management
- ✅ Authentication and authorization
- ✅ Basic dashboard and navigation

### Phase 2 (Next)
- 🔄 Advanced reporting and analytics
- 🔄 Document management system
- 🔄 Email notifications
- 🔄 Mobile app

### Phase 3 (Future)
- 📋 Advanced workflow automation
- 📋 Integration with third-party services
- 📋 Multi-tenant architecture
- 📋 Advanced analytics and AI insights

---

Built with ❤️ using modern web technologies
