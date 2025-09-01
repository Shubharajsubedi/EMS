import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set, get) => ({
      // UI State
      sidebarOpen: true,
      commandPaletteOpen: false,
      notifications: [],
      modals: {},
      
      // Data State
      employees: [],
      departments: [],
      attendance: [],
      leaves: [],
      timesheets: [],
      payroll: [],
      assets: [],
      expenses: [],
      announcements: [],
      
      // Filters and Views
      filters: {
        employees: {},
        attendance: {},
        leaves: {},
        timesheets: {},
        payroll: {},
        assets: {},
        expenses: {},
      },
      
      // Actions
      toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
      
      setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
      
      addNotification: (notification) => set(state => ({
        notifications: [...state.notifications, { ...notification, id: Date.now() }]
      })),
      
      removeNotification: (id) => set(state => ({
        notifications: state.notifications.filter(n => n.id !== id)
      })),
      
      openModal: (modalId, props = {}) => set(state => ({
        modals: { ...state.modals, [modalId]: { open: true, props } }
      })),
      
      closeModal: (modalId) => set(state => ({
        modals: { ...state.modals, [modalId]: { open: false, props: {} } }
      })),
      
      // Data Actions
      setEmployees: (employees) => set({ employees }),
      addEmployee: (employee) => set(state => ({
        employees: [...state.employees, employee]
      })),
      updateEmployee: (id, updates) => set(state => ({
        employees: state.employees.map(emp => 
          emp.id === id ? { ...emp, ...updates } : emp
        )
      })),
      removeEmployee: (id) => set(state => ({
        employees: state.employees.filter(emp => emp.id !== id)
      })),
      
      setDepartments: (departments) => set({ departments }),
      addDepartment: (department) => set(state => ({
        departments: [...state.departments, department]
      })),
      updateDepartment: (id, updates) => set(state => ({
        departments: state.departments.map(dept => 
          dept.id === id ? { ...dept, ...updates } : dept
        )
      })),
      
      setAttendance: (attendance) => set({ attendance }),
      addAttendance: (record) => set(state => ({
        attendance: [...state.attendance, record]
      })),
      
      setLeaves: (leaves) => set({ leaves }),
      addLeave: (leave) => set(state => ({
        leaves: [...state.leaves, leave]
      })),
      updateLeave: (id, updates) => set(state => ({
        leaves: state.leaves.map(l => 
          l.id === id ? { ...l, ...updates } : l
        )
      })),
      
      setTimesheets: (timesheets) => set({ timesheets }),
      addTimesheet: (timesheet) => set(state => ({
        timesheets: [...state.timesheets, timesheet]
      })),
      
      setPayroll: (payroll) => set({ payroll }),
      addPayrollRun: (run) => set(state => ({
        payroll: [...state.payroll, run]
      })),
      
      setAssets: (assets) => set({ assets }),
      addAsset: (asset) => set(state => ({
        assets: [...state.assets, asset]
      })),
      updateAsset: (id, updates) => set(state => ({
        assets: state.assets.map(a => 
          a.id === id ? { ...a, ...updates } : a
        )
      })),
      
      setExpenses: (expenses) => set({ expenses }),
      addExpense: (expense) => set(state => ({
        expenses: [...state.expenses, expense]
      })),
      updateExpense: (id, updates) => set(state => ({
        expenses: state.expenses.map(e => 
          e.id === id ? { ...e, ...updates } : e
        )
      })),
      
      setAnnouncements: (announcements) => set({ announcements }),
      addAnnouncement: (announcement) => set(state => ({
        announcements: [...state.announcements, announcement]
      })),
      
      // Filter Actions
      setFilter: (section, filters) => set(state => ({
        filters: { ...state.filters, [section]: filters }
      })),
      
      clearFilters: (section) => set(state => ({
        filters: { ...state.filters, [section]: {} }
      })),
      
      // Computed Values
      getEmployeeById: (id) => get().employees.find(emp => emp.id === id),
      getDepartmentById: (id) => get().departments.find(dept => dept.id === id),
      getEmployeesByDepartment: (deptId) => get().employees.filter(emp => emp.departmentId === deptId),
      getPendingApprovals: () => get().leaves.filter(l => l.status === 'pending'),
      getActiveAssets: () => get().assets.filter(a => a.status === 'assigned'),
      getExpensesByStatus: (status) => get().expenses.filter(e => e.status === status),
    }),
    {
      name: 'ems-store',
      partialize: (state) => ({
        sidebarOpen: state.sidebarOpen,
        filters: state.filters,
      }),
    }
  )
)
