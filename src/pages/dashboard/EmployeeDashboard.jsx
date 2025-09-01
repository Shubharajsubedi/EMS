import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Modal } from '../../components/ui/Modal'
import { 
  Clock, 
  Calendar, 
  Target, 
  DollarSign, 
  Briefcase, 
  Receipt,
  FileText,
  Bell,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  User,
  Users,
  Plus
} from 'lucide-react'
import { formatCurrency, formatDate } from '../../lib/utils'
import { useStore } from '../../store/useStore'

export function EmployeeDashboard() {
  const { addExpense } = useStore()
  
  const [personalStats] = useState({
    attendanceStreak: 15,
    remainingLeave: 18,
    upcomingShift: '9:00 AM - 6:00 PM',
    pendingRequests: 2,
    performanceScore: 4.2
  })

  const [quickActions] = useState([
    { name: 'Clock In/Out', icon: Clock, action: 'clock', variant: 'default' },
    { name: 'Submit Leave', icon: Calendar, action: 'leave', variant: 'secondary' },
    { name: 'Submit Timesheet', icon: FileText, action: 'timesheet', variant: 'outline' },
    { name: 'Submit Expense', icon: Receipt, action: 'expense', variant: 'outline' }
  ])
  
  // Modal states
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false)
  const [isTimesheetModalOpen, setIsTimesheetModalOpen] = useState(false)
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false)
  
  // Form states
  const [newLeave, setNewLeave] = useState({
    type: '',
    startDate: '',
    endDate: '',
    reason: ''
  })
  
  const [newTimesheet, setNewTimesheet] = useState({
    weekEnding: '',
    regularHours: '',
    overtimeHours: '',
    notes: ''
  })
  
  const [newExpense, setNewExpense] = useState({
    date: '',
    category: '',
    amount: '',
    description: ''
  })

  const [recentAnnouncements] = useState([
    { 
      title: 'Company Holiday Schedule 2024', 
      content: 'Updated holiday calendar for the upcoming year...',
      priority: 'high',
      time: '2 hours ago',
      read: false
    },
    { 
      title: 'New Health Benefits Package', 
      content: 'We\'re excited to announce enhanced health benefits...',
      priority: 'medium',
      time: '1 day ago',
      read: true
    },
    { 
      title: 'Office Renovation Update', 
      content: 'Phase 2 of office renovation will begin next week...',
      priority: 'low',
      time: '3 days ago',
      read: true
    }
  ])

  const [upcomingEvents] = useState([
    { type: 'shift', time: 'Today, 9:00 AM', description: 'Start of work day' },
    { type: 'meeting', time: 'Today, 2:00 PM', description: 'Team standup' },
    { type: 'deadline', time: 'Tomorrow, 5:00 PM', description: 'Project submission' }
  ])

  const handleQuickAction = (action) => {
    switch (action) {
      case 'clock':
        // Mock clock in/out functionality
        const now = new Date()
        alert(`Clocked ${Math.random() > 0.5 ? 'in' : 'out'} at ${now.toLocaleTimeString()}`)
        break
      case 'leave':
        setIsLeaveModalOpen(true)
        break
      case 'timesheet':
        setIsTimesheetModalOpen(true)
        break
      case 'expense':
        setIsExpenseModalOpen(true)
        break
      default:
        break
    }
  }
  
  // Form submission handlers
  const handleSubmitLeave = () => {
    if (newLeave.type && newLeave.startDate && newLeave.endDate && newLeave.reason) {
      const start = new Date(newLeave.startDate)
      const end = new Date(newLeave.endDate)
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
      
      // In a real app, this would call an API
      alert(`Leave request submitted: ${newLeave.type} leave for ${days} days`)
      
      // Reset form and close modal
      setNewLeave({ type: '', startDate: '', endDate: '', reason: '' })
      setIsLeaveModalOpen(false)
    }
  }
  
  const handleSubmitTimesheet = () => {
    if (newTimesheet.weekEnding && newTimesheet.regularHours) {
      // In a real app, this would call an API
      alert(`Timesheet submitted for week ending ${newTimesheet.weekEnding}`)
      
      // Reset form and close modal
      setNewTimesheet({ weekEnding: '', regularHours: '', overtimeHours: '', notes: '' })
      setIsTimesheetModalOpen(false)
    }
  }
  
  const handleSubmitExpense = () => {
    if (newExpense.date && newExpense.category && newExpense.amount) {
      const expense = {
        id: Date.now(),
        ...newExpense,
        status: 'pending',
        submittedDate: new Date().toISOString().split('T')[0]
      }
      
      // Add to store (in a real app, this would call an API)
      addExpense(expense)
      alert(`Expense submitted: ${newExpense.category} - ${formatCurrency(parseFloat(newExpense.amount))}`)
      
      // Reset form and close modal
      setNewExpense({ date: '', category: '', amount: '', description: '' })
      setIsExpenseModalOpen(false)
    }
  }

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high': return <Badge variant="destructive">High</Badge>
      case 'medium': return <Badge variant="warning">Medium</Badge>
      case 'low': return <Badge variant="success">Low</Badge>
      default: return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getEventIcon = (type) => {
    switch (type) {
      case 'shift': return <Clock className="h-4 w-4 text-blue-600" />
      case 'meeting': return <Users className="h-4 w-4 text-green-600" />
      case 'deadline': return <AlertCircle className="h-4 w-4 text-orange-600" />
      default: return <Calendar className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Employee Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your personal overview and quick actions.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline" 
            onClick={() => window.location.href = '/profile'}
          >
            <User className="mr-2 h-4 w-4" />
            View Profile
          </Button>
          <Button
            onClick={() => handleQuickAction('clock')}
          >
            <Clock className="mr-2 h-4 w-4" />
            Clock In
          </Button>
        </div>
      </div>
      
      {/* Modals */}
      <Modal isOpen={isLeaveModalOpen} onClose={() => setIsLeaveModalOpen(false)} title="Submit Leave Request">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Leave Type</label>
            <Select 
              value={newLeave.type}
              onChange={(e) => setNewLeave({...newLeave, type: e.target.value})}
              required
            >
              <option value="">Select leave type</option>
              <option value="annual">Annual Leave</option>
              <option value="sick">Sick Leave</option>
              <option value="personal">Personal Leave</option>
              <option value="unpaid">Unpaid Leave</option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Start Date</label>
            <Input 
              type="date" 
              value={newLeave.startDate}
              onChange={(e) => setNewLeave({...newLeave, startDate: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">End Date</label>
            <Input 
              type="date" 
              value={newLeave.endDate}
              onChange={(e) => setNewLeave({...newLeave, endDate: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Reason</label>
            <Input 
              value={newLeave.reason}
              onChange={(e) => setNewLeave({...newLeave, reason: e.target.value})}
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsLeaveModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitLeave}>Submit Request</Button>
          </div>
        </div>
      </Modal>
      
      <Modal isOpen={isTimesheetModalOpen} onClose={() => setIsTimesheetModalOpen(false)} title="Submit Timesheet">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Week Ending</label>
            <Input 
              type="date" 
              value={newTimesheet.weekEnding}
              onChange={(e) => setNewTimesheet({...newTimesheet, weekEnding: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Regular Hours</label>
            <Input 
              type="number" 
              value={newTimesheet.regularHours}
              onChange={(e) => setNewTimesheet({...newTimesheet, regularHours: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Overtime Hours</label>
            <Input 
              type="number" 
              value={newTimesheet.overtimeHours}
              onChange={(e) => setNewTimesheet({...newTimesheet, overtimeHours: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Notes</label>
            <Input 
              value={newTimesheet.notes}
              onChange={(e) => setNewTimesheet({...newTimesheet, notes: e.target.value})}
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsTimesheetModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitTimesheet}>Submit Timesheet</Button>
          </div>
        </div>
      </Modal>
      
      <Modal isOpen={isExpenseModalOpen} onClose={() => setIsExpenseModalOpen(false)} title="Submit Expense">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <Input 
              type="date" 
              value={newExpense.date}
              onChange={(e) => setNewExpense({...newExpense, date: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <Select 
              value={newExpense.category}
              onChange={(e) => setNewExpense({...newExpense, category: e.target.value})}
              required
            >
              <option value="">Select category</option>
              <option value="travel">Travel</option>
              <option value="meals">Meals & Entertainment</option>
              <option value="supplies">Office Supplies</option>
              <option value="training">Training & Development</option>
              <option value="other">Other</option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Amount</label>
            <div className="relative">
              <DollarSign className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                type="number" 
                className="pl-8"
                value={newExpense.amount}
                onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <Input 
              value={newExpense.description}
              onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
              required
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setIsExpenseModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmitExpense}>Submit Expense</Button>
          </div>
        </div>
      </Modal>

      {/* Personal Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Streak</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{personalStats.attendanceStreak}</div>
            <p className="text-xs text-muted-foreground">
              Consecutive days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Leave Balance</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{personalStats.remainingLeave}</div>
            <p className="text-xs text-muted-foreground">
              Days remaining
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Shift</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-bold">{personalStats.upcomingShift}</div>
            <p className="text-xs text-muted-foreground">
              Today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{personalStats.pendingRequests}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting approval
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Performance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{personalStats.performanceScore}/5</div>
            <p className="text-xs text-muted-foreground">
              Current rating
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks and self-service options
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              <Button
                key={action.name}
                variant={action.variant}
                className="h-auto p-4 flex-col space-y-2"
                onClick={() => handleQuickAction(action.action)}
              >
                <action.icon className="h-6 w-6" />
                <span>{action.name}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Your current details and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Department</span>
                <span className="text-sm text-muted-foreground">Engineering</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Manager</span>
                <span className="text-sm text-muted-foreground">John Smith</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Hire Date</span>
                <span className="text-sm text-muted-foreground">March 15, 2022</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Employment Type</span>
                <span className="text-sm text-muted-foreground">Full-time</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Work Location</span>
                <span className="text-sm text-muted-foreground">Office</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>Your schedule and deadlines</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-center space-x-3">
                  {getEventIcon(event.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{event.time}</p>
                    <p className="text-xs text-muted-foreground">{event.description}</p>
                  </div>
                  <Badge variant="outline" className="text-xs capitalize">
                    {event.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Announcements */}
      <Card>
        <CardHeader>
          <CardTitle>Company Announcements</CardTitle>
          <CardDescription>Latest updates and important information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAnnouncements.map((announcement, index) => (
              <div key={index} className={`p-3 border rounded-lg ${!announcement.read ? 'bg-blue-50 border-blue-200' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-sm font-medium">{announcement.title}</h4>
                      {!announcement.read && (
                        <Badge variant="info" className="text-xs">New</Badge>
                      )}
                      {getPriorityBadge(announcement.priority)}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{announcement.content}</p>
                    <p className="text-xs text-muted-foreground">{announcement.time}</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Bell className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest actions and updates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">Timesheet submitted for week ending Dec 15</p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
              <Badge variant="success">Completed</Badge>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="h-4 w-4 text-blue-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">Clocked in at 9:02 AM</p>
                <p className="text-xs text-muted-foreground">Today</p>
              </div>
              <Badge variant="info">On Time</Badge>
            </div>
            <div className="flex items-center space-x-3">
              <Calendar className="h-4 w-4 text-purple-600" />
              <div className="flex-1">
                <p className="text-sm font-medium">Leave request approved for Dec 25-27</p>
                <p className="text-xs text-muted-foreground">Yesterday</p>
              </div>
              <Badge variant="success">Approved</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Links</CardTitle>
          <CardDescription>Access your documents and resources</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-3">
            <Button variant="outline" className="justify-start">
              <FileText className="mr-2 h-4 w-4" />
              View Payslips
            </Button>
            <Button variant="outline" className="justify-start">
              <Briefcase className="mr-2 h-4 w-4" />
              Asset Inventory
            </Button>
            <Button variant="outline" className="justify-start">
              <Target className="mr-2 h-4 w-4" />
              Performance Goals
            </Button>
            <Button variant="outline" className="justify-start">
              <Receipt className="mr-2 h-4 w-4" />
              Expense History
            </Button>
            <Button variant="outline" className="justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              Leave Calendar
            </Button>
            <Button variant="outline" className="justify-start">
              <User className="mr-2 h-4 w-4" />
              Update Profile
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
