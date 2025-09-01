import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/Select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/Tabs'
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/Avatar'
import { Checkbox } from '../../components/ui/Checkbox'
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Edit, 
  Trash2, 
  Eye,
  Users,
  Building2,
  Mail,
  Phone,
  Calendar,
  MoreHorizontal,
  UserPlus,
  FileText,
  RefreshCw,
  CheckCircle,
  XCircle,
  AlertCircle,
  Star
} from 'lucide-react'
import { formatDate, getInitials } from '../../lib/utils'

export function EmployeesPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedEmployees, setSelectedEmployees] = useState([])
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [currentEmployee, setCurrentEmployee] = useState(null)
  const [refreshKey, setRefreshKey] = useState(0)
  
  // Add more employee data for a better demo
  const [employees, setEmployees] = useState([
    {
      id: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      phone: '+1-555-0123',
      department: 'Engineering',
      position: 'Senior Developer',
      manager: 'Sarah Wilson',
      hireDate: '2023-01-15',
      salary: 85000,
      status: 'active',
      avatar: 'JD',
      address: '123 Main St, City, State 12345',
      performance: 4.5,
      projects: ['Project Alpha', 'Project Beta'],
      skills: ['JavaScript', 'React', 'Node.js']
    },
    {
      id: 2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@company.com',
      phone: '+1-555-0124',
      department: 'Marketing',
      position: 'Marketing Manager',
      manager: 'Mike Johnson',
      hireDate: '2023-02-20',
      salary: 75000,
      status: 'active',
      avatar: 'JS',
      address: '456 Oak St, City, State 12345',
      performance: 4.2,
      projects: ['Brand Redesign', 'Q3 Campaign'],
      skills: ['Marketing Strategy', 'Social Media', 'Content Creation']
    },
    {
      id: 3,
      firstName: 'Mike',
      lastName: 'Johnson',
      email: 'mike.johnson@company.com',
      phone: '+1-555-0125',
      department: 'Sales',
      position: 'Sales Director',
      manager: 'David Brown',
      hireDate: '2023-03-10',
      salary: 95000,
      status: 'on_leave',
      avatar: 'MJ',
      address: '789 Pine St, City, State 12345',
      performance: 4.8,
      projects: ['Enterprise Accounts', 'Partner Program'],
      skills: ['Negotiation', 'Client Relations', 'Sales Strategy']
    },
    {
      id: 4,
      firstName: 'Sarah',
      lastName: 'Wilson',
      email: 'sarah.wilson@company.com',
      phone: '+1-555-0126',
      department: 'Engineering',
      position: 'Engineering Manager',
      manager: 'David Brown',
      hireDate: '2023-04-05',
      salary: 90000,
      status: 'active',
      address: '101 Maple St, City, State 12345',
      performance: 4.6,
      projects: ['System Architecture', 'Team Leadership'],
      skills: ['Team Management', 'System Design', 'Code Review']
    },
    {
      id: 5,
      firstName: 'Alex',
      lastName: 'Brown',
      email: 'alex.brown@company.com',
      phone: '+1-555-0127',
      department: 'HR',
      position: 'HR Specialist',
      manager: 'Emily Davis',
      hireDate: '2023-05-15',
      salary: 65000,
      status: 'active',
      avatar: 'AB',
      address: '202 Elm St, City, State 12345',
      performance: 4.0,
      projects: ['Employee Onboarding', 'Benefits Administration'],
      skills: ['Recruitment', 'Employee Relations', 'HR Policies']
    },
    {
      id: 6,
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@company.com',
      phone: '+1-555-0128',
      department: 'HR',
      position: 'HR Director',
      manager: 'David Brown',
      hireDate: '2023-01-20',
      salary: 85000,
      status: 'active',
      avatar: 'ED',
      address: '303 Cedar St, City, State 12345',
      performance: 4.7,
      projects: ['Company Culture', 'Performance Management'],
      skills: ['Leadership', 'Conflict Resolution', 'Strategic Planning']
    },
    {
      id: 7,
      firstName: 'David',
      lastName: 'Brown',
      email: 'david.brown@company.com',
      phone: '+1-555-0129',
      department: 'Executive',
      position: 'CTO',
      manager: null,
      hireDate: '2022-10-10',
      salary: 150000,
      status: 'active',
      avatar: 'DB',
      address: '404 Birch St, City, State 12345',
      performance: 4.9,
      projects: ['Company Strategy', 'Technology Roadmap'],
      skills: ['Executive Leadership', 'Strategic Vision', 'Technology Innovation']
    },
    {
      id: 8,
      firstName: 'Lisa',
      lastName: 'Taylor',
      email: 'lisa.taylor@company.com',
      phone: '+1-555-0130',
      department: 'Finance',
      position: 'Financial Analyst',
      manager: 'Robert Miller',
      hireDate: '2023-06-01',
      salary: 70000,
      status: 'inactive',
      avatar: 'LT',
      address: '505 Walnut St, City, State 12345',
      performance: 3.8,
      projects: ['Budget Analysis', 'Financial Reporting'],
      skills: ['Financial Analysis', 'Budgeting', 'Excel']
     }
  ])

  // Define constants for departments and statuses
  const departments = ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Executive']
  const statuses = ['active', 'inactive', 'terminated', 'on_leave']
  
  // Form state for adding/editing employees
  const [newEmployee, setNewEmployee] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    position: '',
    manager: '',
    hireDate: '',
    salary: '',
    status: 'active'
  })
  
  // Utility functions for employee management
  const refreshEmployeeData = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setRefreshKey(prev => prev + 1)
      setIsLoading(false)
    }, 800)
  }

  const handleViewEmployee = (employee) => {
    setCurrentEmployee(employee)
    setIsViewModalOpen(true)
  }

  const handleEditModalOpen = (employee) => {
    setCurrentEmployee(employee)
    setNewEmployee({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      position: employee.position,
      manager: employee.manager,
      hireDate: employee.hireDate,
      salary: employee.salary,
      status: employee.status
    })
    setIsEditModalOpen(true)
  }

  const handleDeleteEmployeeModal = (employee) => {
    setCurrentEmployee(employee)
    setIsDeleteModalOpen(true)
  }

  const handleOpenAddModal = () => {
    setNewEmployee({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      department: '',
      position: '',
      manager: '',
      hireDate: '',
      salary: '',
      status: 'active'
    })
    setIsAddModalOpen(true)
  }

  const handleSaveEmployee = () => {
    if (currentEmployee) {
      // Edit existing employee
      setEmployees(prev => 
        prev.map(emp => 
          emp.id === currentEmployee.id 
            ? { ...emp, ...newEmployee } 
            : emp
        )
      )
    } else {
      // Add new employee
      const newId = Math.max(...employees.map(emp => emp.id)) + 1
      const avatar = getInitials(newEmployee.firstName, newEmployee.lastName)
      setEmployees(prev => [
        ...prev,
        { 
          id: newId, 
          ...newEmployee, 
          avatar,
          performance: 4.0,
          projects: [],
          skills: []
        }
      ])
    }
    setIsAddModalOpen(false)
    setIsEditModalOpen(false)
    setCurrentEmployee(null)
  }

  const handleDeleteConfirm = () => {
    if (currentEmployee) {
      setEmployees(prev => prev.filter(emp => emp.id !== currentEmployee.id))
      setIsDeleteModalOpen(false)
      setCurrentEmployee(null)
    }
  }

  const handleSelectEmployee = (employeeId) => {
    setSelectedEmployees(prev => {
      if (prev.includes(employeeId)) {
        return prev.filter(id => id !== employeeId)
      } else {
        return [...prev, employeeId]
      }
    })
  }

  const handleSelectAllEmployees = (checked) => {
    if (checked) {
      setSelectedEmployees(filteredEmployees.map(emp => emp.id))
    } else {
      setSelectedEmployees([])
    }
  }
  
  // Load employee data on component mount and when refreshKey changes
  useEffect(() => {
    refreshEmployeeData()
  }, [])

  // Filter employees based on search term and filters
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = 
      employee.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.position.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesDepartment = !departmentFilter || employee.department === departmentFilter
    const matchesStatus = !statusFilter || employee.status === statusFilter
    
    // Filter by tab
    const matchesTab = 
      activeTab === 'all' || 
      (activeTab === 'active' && employee.status === 'active') ||
      (activeTab === 'inactive' && employee.status === 'inactive') ||
      (activeTab === 'on_leave' && employee.status === 'on_leave')
    
    return matchesSearch && matchesDepartment && matchesStatus && matchesTab
  })
  
  // Helper function to get status badge
  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case 'inactive':
        return <Badge className="bg-red-100 text-red-800">Inactive</Badge>
      case 'on_leave':
        return <Badge className="bg-yellow-100 text-yellow-800">On Leave</Badge>
      case 'terminated':
        return <Badge className="bg-gray-100 text-gray-800">Terminated</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const handleAddEmployee = () => {
    if (newEmployee.firstName && newEmployee.lastName && newEmployee.email) {
      const employee = {
        id: Date.now(),
        ...newEmployee,
        status: 'active',
        avatar: getInitials(newEmployee.firstName + ' ' + newEmployee.lastName),
        salary: parseFloat(newEmployee.salary)
      }
      setEmployees([...employees, employee])
      setNewEmployee({
        firstName: '', lastName: '', email: '', phone: '', department: '', position: '', manager: '', hireDate: '', salary: ''
      })
      setIsAddModalOpen(false)
    }
  }

  const handleEditEmployee = () => {
    if (selectedEmployee) {
      setEmployees(employees.map(emp => 
        emp.id === selectedEmployee.id ? { ...selectedEmployee } : emp
      ))
      setIsEditModalOpen(false)
      setSelectedEmployee(null)
    }
  }

  const handleDeleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id))
    }
  }

  const openEditModal = (employee) => {
    setSelectedEmployee({ ...employee })
    setIsEditModalOpen(true)
  }

  const openViewModal = (employee) => {
    setSelectedEmployee(employee)
    setIsViewModalOpen(true)
  }

  const exportEmployees = () => {
    const csvContent = [
      ['ID', 'First Name', 'Last Name', 'Email', 'Department', 'Position', 'Status'],
      ...filteredEmployees.map(emp => [
        emp.id, emp.firstName, emp.lastName, emp.email, emp.department, emp.position, emp.status
      ])
    ].map(row => row.join(',')).join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'employees.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  // This function is already defined above, removing duplicate

  if (user?.role !== 'admin') {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
            <p className="text-muted-foreground">You don't have permission to view this page.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Employee Management</h1>
          <p className="text-muted-foreground">
            Manage your organization's workforce, departments, and employee information.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={exportEmployees}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Employee
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employees.length}</div>
            <p className="text-xs text-muted-foreground">
              +2 from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employees.filter(e => e.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground">
              95% of total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{departments.length}</div>
            <p className="text-xs text-muted-foreground">
              Across organization
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New This Month</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              Recent hires
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for quick filtering */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all" className="flex items-center">
            <Users className="mr-2 h-4 w-4" />
            All Employees
          </TabsTrigger>
          <TabsTrigger value="active" className="flex items-center">
            <CheckCircle className="mr-2 h-4 w-4" />
            Active
          </TabsTrigger>
          <TabsTrigger value="on_leave" className="flex items-center">
            <AlertCircle className="mr-2 h-4 w-4" />
            On Leave
          </TabsTrigger>
          <TabsTrigger value="inactive" className="flex items-center">
            <XCircle className="mr-2 h-4 w-4" />
            Inactive
          </TabsTrigger>
        </TabsList>
      </Tabs>
      
      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filters</CardTitle>
          <CardDescription>Find specific employees or filter by criteria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)}>
              <option value="">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </Select>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Statuses</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status.replace('_', ' ')}</option>
              ))}
            </Select>
            <Button variant="outline" onClick={() => {
              setSearchTerm('')
              setDepartmentFilter('')
              setStatusFilter('')
              setActiveTab('all')
            }}>
              <Filter className="mr-2 h-4 w-4" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Employees Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Employees ({filteredEmployees.length})</CardTitle>
            <CardDescription>Manage employee information and status</CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            {isLoading ? (
              <Button variant="outline" disabled>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Refreshing...
              </Button>
            ) : (
              <Button variant="outline" onClick={refreshEmployeeData}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
            )}
          </div>
        </CardHeader>
        
        {/* Bulk Actions Toolbar - Only visible when items are selected */}
        {selectedEmployees.length > 0 && (
          <div className="bg-muted/50 p-2 flex items-center justify-between">
            <div className="text-sm">
              {selectedEmployees.length} {selectedEmployees.length === 1 ? 'employee' : 'employees'} selected
            </div>
            <div className="flex space-x-2">
              <Button size="sm" variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                Export Selected
              </Button>
              <Button size="sm" variant="outline">
                <Mail className="mr-2 h-4 w-4" />
                Email Selected
              </Button>
              <Button size="sm" variant="destructive" onClick={() => {
                if (window.confirm(`Are you sure you want to delete ${selectedEmployees.length} employees?`)) {
                  setEmployees(prev => prev.filter(emp => !selectedEmployees.includes(emp.id)))
                  setSelectedEmployees([])
                }
              }}>
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Selected
              </Button>
            </div>
          </div>
        )}
        
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">
                  <Checkbox 
                    checked={filteredEmployees.length > 0 && selectedEmployees.length === filteredEmployees.length}
                    onCheckedChange={handleSelectAllEmployees}
                  />
                </TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Manager</TableHead>
                <TableHead>Hire Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id} className={selectedEmployees.includes(employee.id) ? "bg-muted/50" : ""}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedEmployees.includes(employee.id)}
                      onCheckedChange={() => handleSelectEmployee(employee.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {employee.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{employee.firstName} {employee.lastName}</div>
                        <div className="text-sm text-muted-foreground">ID: {employee.id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="mr-2 h-3 w-3 text-muted-foreground" />
                        {employee.email}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Phone className="mr-2 h-3 w-3" />
                        {employee.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell>{employee.position}</TableCell>
                  <TableCell>{employee.manager || '-'}</TableCell>
                  <TableCell>{formatDate(employee.hireDate)}</TableCell>
                  <TableCell>{getStatusBadge(employee.status)}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={() => handleViewEmployee(employee)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleEditEmployee(employee)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleDeleteEmployee(employee)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filteredEmployees.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-6 text-muted-foreground">
                    No employees found matching your filters
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Employee Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Employee"
        size="lg"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">First Name *</label>
            <Input
              placeholder="John"
              value={newEmployee.firstName}
              onChange={(e) => setNewEmployee({...newEmployee, firstName: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Last Name *</label>
            <Input
              placeholder="Doe"
              value={newEmployee.lastName}
              onChange={(e) => setNewEmployee({...newEmployee, lastName: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Email *</label>
            <Input
              placeholder="john.doe@company.com"
              type="email"
              value={newEmployee.email}
              onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Phone *</label>
            <Input
              placeholder="+1-555-0123"
              value={newEmployee.phone}
              onChange={(e) => setNewEmployee({...newEmployee, phone: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Department *</label>
            <Select value={newEmployee.department} onChange={(e) => setNewEmployee({...newEmployee, department: e.target.value})}>
              <option value="">Select Department</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Position *</label>
            <Input
              placeholder="Senior Developer"
              value={newEmployee.position}
              onChange={(e) => setNewEmployee({...newEmployee, position: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Manager</label>
            <Input
              placeholder="Sarah Wilson"
              value={newEmployee.manager}
              onChange={(e) => setNewEmployee({...newEmployee, manager: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Hire Date *</label>
            <Input
              type="date"
              value={newEmployee.hireDate}
              onChange={(e) => setNewEmployee({...newEmployee, hireDate: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Salary *</label>
            <Input
              placeholder="85000"
              type="number"
              value={newEmployee.salary}
              onChange={(e) => setNewEmployee({...newEmployee, salary: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>
            <Select value={newEmployee.status} onChange={(e) => setNewEmployee({...newEmployee, status: e.target.value})}>
              {statuses.map(status => (
                <option key={status} value={status}>{status.replace('_', ' ')}</option>
              ))}
            </Select>
          </div>
        </div>
        <div className="flex justify-end space-x-2 mt-6">
          <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSaveEmployee} disabled={!newEmployee.firstName || !newEmployee.lastName || !newEmployee.email || !newEmployee.department || !newEmployee.position || !newEmployee.hireDate}>
            Add Employee
          </Button>
        </div>
      </Modal>

      {/* Edit Employee Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Employee"
        size="lg"
      >
        {currentEmployee && (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">First Name *</label>
                <Input
                  placeholder="John"
                  value={newEmployee.firstName}
                  onChange={(e) => setNewEmployee({...newEmployee, firstName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last Name *</label>
                <Input
                  placeholder="Doe"
                  value={newEmployee.lastName}
                  onChange={(e) => setNewEmployee({...newEmployee, lastName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email *</label>
                <Input
                  placeholder="john.doe@company.com"
                  type="email"
                  value={newEmployee.email}
                  onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone *</label>
                <Input
                  placeholder="+1-555-0123"
                  value={newEmployee.phone}
                  onChange={(e) => setNewEmployee({...newEmployee, phone: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Department *</label>
                <Select value={newEmployee.department} onChange={(e) => setNewEmployee({...newEmployee, department: e.target.value})}>
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Position *</label>
                <Input
                  placeholder="Senior Developer"
                  value={newEmployee.position}
                  onChange={(e) => setNewEmployee({...newEmployee, position: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Manager</label>
                <Input
                  placeholder="Sarah Wilson"
                  value={newEmployee.manager}
                  onChange={(e) => setNewEmployee({...newEmployee, manager: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Hire Date *</label>
                <Input
                  type="date"
                  value={newEmployee.hireDate}
                  onChange={(e) => setNewEmployee({...newEmployee, hireDate: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Salary *</label>
                <Input
                  placeholder="85000"
                  type="number"
                  value={newEmployee.salary}
                  onChange={(e) => setNewEmployee({...newEmployee, salary: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select value={newEmployee.status} onChange={(e) => setNewEmployee({...newEmployee, status: e.target.value})}>
                  {statuses.map(status => (
                    <option key={status} value={status}>{status.replace('_', ' ')}</option>
                  ))}
                </Select>
              </div>
            </div>
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveEmployee} disabled={!newEmployee.firstName || !newEmployee.lastName || !newEmployee.email || !newEmployee.department || !newEmployee.position || !newEmployee.hireDate}>
                Save Changes
              </Button>
            </div>
          </>
        )}
      </Modal>

      {/* View Employee Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Employee Details"
        size="xl"
      >
        {selectedEmployee && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-start gap-6 mb-6">
              <div className="flex-shrink-0">
                <Avatar className="h-24 w-24 text-2xl">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {selectedEmployee.avatar || `${selectedEmployee.firstName?.[0]}${selectedEmployee.lastName?.[0]}`}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="flex-grow space-y-2">
                <h3 className="text-2xl font-bold">{selectedEmployee.firstName} {selectedEmployee.lastName}</h3>
                <div className="flex items-center">
                  <Badge variant="outline" className="mr-2">{selectedEmployee.position}</Badge>
                  {getStatusBadge(selectedEmployee.status)}
                </div>
                <p className="text-muted-foreground">Employee ID: {selectedEmployee.id}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Button size="sm" variant="outline" onClick={() => {
                    setIsViewModalOpen(false);
                    openEditModal(selectedEmployee);
                  }}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline">
                    <FileText className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => {
                    setIsViewModalOpen(false);
                    handleDeleteEmployee(selectedEmployee);
                  }}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </div>
            </div>
            
            <Tabs defaultValue="info" className="mt-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="info">Basic Info</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="projects">Projects</TabsTrigger>
              </TabsList>
              
              <TabsContent value="info" className="space-y-4 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium">Email</p>
                        <p className="flex items-center">
                          <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                          {selectedEmployee.email}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Phone</p>
                        <p className="flex items-center">
                          <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                          {selectedEmployee.phone}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Department</p>
                        <p>{selectedEmployee.department}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Manager</p>
                        <p>{selectedEmployee.manager || '-'}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Hire Date</p>
                        <p>{formatDate(selectedEmployee.hireDate)}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Salary</p>
                        <p>${selectedEmployee.salary?.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Address</p>
                        <p>{selectedEmployee.address || 'Not provided'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Skills & Expertise</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedEmployee.skills && selectedEmployee.skills.length > 0 ? (
                        selectedEmployee.skills.map((skill, index) => (
                          <Badge key={index} variant="secondary">{skill}</Badge>
                        ))
                      ) : (
                        <p className="text-muted-foreground">No skills listed</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="performance" className="space-y-4 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedEmployee.performance ? (
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm font-medium">Last Review Date</p>
                          <p>{selectedEmployee.performance.lastReviewDate || 'Not available'}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Rating</p>
                          <div className="flex items-center">
                            {Array(5).fill(0).map((_, i) => (
                              <Star key={i} className={`h-5 w-5 ${i < (selectedEmployee.performance.rating || 0) ? 'text-yellow-500 fill-yellow-500' : 'text-muted-foreground'}`} />
                            ))}
                            <span className="ml-2">{selectedEmployee.performance.rating || 0}/5</span>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Notes</p>
                          <p>{selectedEmployee.performance.notes || 'No notes available'}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No performance data available</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="projects" className="space-y-4 pt-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Current Projects</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {selectedEmployee.projects && selectedEmployee.projects.length > 0 ? (
                      <div className="space-y-4">
                        {selectedEmployee.projects.map((project, index) => (
                          <div key={index} className="border rounded-lg p-4">
                            <h4 className="font-medium">{project.name}</h4>
                            <p className="text-sm text-muted-foreground">{project.description}</p>
                            <div className="flex items-center mt-2">
                              <p className="text-sm">Role: {project.role}</p>
                              <Badge className="ml-auto" variant={project.status === 'completed' ? 'success' : project.status === 'in_progress' ? 'default' : 'outline'}>
                                {project.status.replace('_', ' ')}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No projects assigned</p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
            
            <div className="flex justify-end space-x-2 mt-6">
              <Button onClick={() => setIsViewModalOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
