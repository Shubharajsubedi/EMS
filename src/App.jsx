import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './hooks/useTheme.jsx'
import { Toaster } from './components/ui/Toaster.jsx'
import { CommandPalette } from './components/common/CommandPalette.jsx'
import { AuthGuard } from './components/auth/AuthGuard.jsx'
import { RequireRole } from './components/auth/RequireRole.jsx'
import { Layout } from './components/layout/Layout.jsx'
import { LoginPage } from './pages/auth/LoginPage.jsx'
import { DashboardPage } from './pages/dashboard/DashboardPage.jsx'
import { EmployeesPage } from './pages/employees/EmployeesPage.jsx'
import { EmployeeDetailPage } from './pages/employees/EmployeeDetailPage.jsx'
import { AttendancePage } from './pages/attendance/AttendancePage.jsx'
import { LeavePage } from './pages/leave/LeavePage.jsx'
import { TimesheetsPage } from './pages/timesheets/TimesheetsPage.jsx'
import { PayrollPage } from './pages/payroll/PayrollPage.jsx'
import { PerformancePage } from './pages/performance/PerformancePage.jsx'
import { AssetsPage } from './pages/assets/AssetsPage.jsx'
import { ExpensesPage } from './pages/expenses/ExpensesPage.jsx'
import { AnnouncementsPage } from './pages/announcements/AnnouncementsPage.jsx'
import { ReportsPage } from './pages/reports/ReportsPage.jsx'
import { SettingsPage } from './pages/settings/SettingsPage.jsx'
import { ProfilePage } from './pages/profile/ProfilePage.jsx'
import { TeamPage } from './pages/team/TeamPage.jsx'
import { DocumentsPage } from './pages/documents/DocumentsPage.jsx'

// Simple fallback component for debugging
function FallbackPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Route Not Found</h1>
        <p className="text-muted-foreground">This page is not implemented yet.</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          
          {/* Redirect root to dashboard */}
          <Route path="/" element={<AuthGuard><Navigate to="/dashboard" replace /></AuthGuard>} />
          
          {/* Protected routes */}
          <Route path="/" element={<AuthGuard><Layout /></AuthGuard>}>
            <Route path="dashboard" element={<DashboardPage />} />
            
            {/* Admin-only routes */}
            <Route path="employees" element={<RequireRole roles="admin"><EmployeesPage /></RequireRole>} />
            <Route path="employees/:id" element={<RequireRole roles="admin"><EmployeeDetailPage /></RequireRole>} />
            <Route path="payroll" element={<RequireRole roles="admin"><PayrollPage /></RequireRole>} />
            <Route path="reports" element={<RequireRole roles={["admin", "manager"]}><ReportsPage /></RequireRole>} />
            <Route path="settings" element={<RequireRole roles="admin"><SettingsPage /></RequireRole>} />
            
            {/* Manager routes */}
            <Route path="team" element={<RequireRole roles={["admin", "manager"]}><TeamPage /></RequireRole>} />
            
            {/* Shared routes */}
            <Route path="attendance" element={<AttendancePage />} />
            <Route path="leave" element={<LeavePage />} />
            <Route path="timesheets" element={<TimesheetsPage />} />
            <Route path="performance" element={<PerformancePage />} />
            <Route path="assets" element={<AssetsPage />} />
            <Route path="expenses" element={<ExpensesPage />} />
            <Route path="announcements" element={<AnnouncementsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="documents" element={<DocumentsPage />} />
          </Route>
          
          {/* Fallback route */}
          <Route path="*" element={<FallbackPage />} />
        </Routes>
        
        <CommandPalette />
        <Toaster />
      </div>
    </ThemeProvider>
  )
}

export default App
