import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/Tabs'
import { Progress } from '../../components/ui/Progress'
import { 
  Users, 
  Clock, 
  Calendar, 
  FileText, 
  Target, 
  Receipt,
  Cake,
  Gift,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  XCircle,
  BarChart3,
  PieChart,
  RefreshCw
} from 'lucide-react'
import { formatCurrency, formatDate } from '../../lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart as RePieChart, Pie, Cell } from 'recharts'

export function ManagerDashboard() {
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [refreshKey, setRefreshKey] = useState(0)
  
  const [teamStats, setTeamStats] = useState({
    teamSize: 8,
    attendanceRate: 94.2,
    activeLeaves: 2,
    pendingRequests: 5,
    teamPerformance: 87.5,
    projectsOnTrack: 6,
    projectsDelayed: 2,
    totalProjects: 8
  })

  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Sarah Wilson', role: 'Senior Developer', status: 'active', avatar: 'SW', performance: 92, projects: 4 },
    { id: 2, name: 'Mike Johnson', role: 'Developer', status: 'on_leave', avatar: 'MJ', performance: 78, projects: 3 },
    { id: 3, name: 'Emily Davis', role: 'QA Engineer', status: 'active', avatar: 'ED', performance: 88, projects: 5 },
    { id: 4, name: 'Alex Brown', role: 'Developer', status: 'active', avatar: 'AB', performance: 85, projects: 2 },
    { id: 5, name: 'Lisa Chen', role: 'DevOps Engineer', status: 'active', avatar: 'LC', performance: 95, projects: 3 }
  ])

  const [upcomingEvents, setUpcomingEvents] = useState([
    { type: 'birthday', name: 'Sarah Wilson', date: 'Tomorrow', icon: Cake, id: 1 },
    { type: 'anniversary', name: 'Mike Johnson', date: 'Next week', icon: Gift, id: 2 },
    { type: 'review', name: 'Emily Davis', date: 'In 3 days', icon: Target, id: 3 },
    { type: 'meeting', name: 'Team Sprint Planning', date: 'Today, 2:00 PM', icon: Users, id: 4 },
    { type: 'deadline', name: 'Project Alpha Delivery', date: 'Friday, 5:00 PM', icon: Calendar, id: 5 }
  ])

  const [pendingApprovals, setPendingApprovals] = useState([
    { id: 1, type: 'leave', employee: 'Alex Brown', details: 'Vacation - 5 days', submitted: '2 hours ago', status: 'pending' },
    { id: 2, type: 'expense', employee: 'Lisa Chen', details: 'Conference tickets - $450', submitted: '1 day ago', status: 'pending' },
    { id: 3, type: 'timesheet', employee: 'Sarah Wilson', details: 'Week ending Dec 15', submitted: '2 days ago', status: 'pending' },
    { id: 4, type: 'leave', employee: 'Emily Davis', details: 'Sick leave - 2 days', submitted: '3 hours ago', status: 'pending' }
  ])
  
  // Performance data for charts
  const [performanceData] = useState([
    { name: 'Jan', value: 65 },
    { name: 'Feb', value: 72 },
    { name: 'Mar', value: 78 },
    { name: 'Apr', value: 74 },
    { name: 'May', value: 82 },
    { name: 'Jun', value: 85 },
    { name: 'Jul', value: 87.5 }
  ])
  
  const [departmentData] = useState([
    { name: 'Engineering', value: 45 },
    { name: 'Marketing', value: 20 },
    { name: 'Sales', value: 15 },
    { name: 'HR', value: 10 },
    { name: 'Finance', value: 10 }
  ])
  
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']
  
  // Simulate data refresh
  const refreshData = () => {
    setIsLoading(true)
    setTimeout(() => {
      setRefreshKey(prev => prev + 1)
      setIsLoading(false)
    }, 800)
  }
  
  // Handle approval actions
  const handleApproval = (id, action) => {
    setPendingApprovals(prev => 
      prev.map(item => 
        item.id === id ? { ...item, status: action === 'approve' ? 'approved' : 'rejected' } : item
      )
    )
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case 'on_leave': return <Badge className="bg-yellow-100 text-yellow-800">On Leave</Badge>
      case 'approved': return <Badge className="bg-blue-100 text-blue-800">Approved</Badge>
      case 'rejected': return <Badge className="bg-red-100 text-red-800">Rejected</Badge>
      case 'pending': return <Badge className="bg-gray-100 text-gray-800">Pending</Badge>
      default: return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>
    }
  }
  
  const getApprovalIcon = (type) => {
    switch (type) {
      case 'leave': return <Calendar className="h-4 w-4 text-blue-600" />
      case 'expense': return <Receipt className="h-4 w-4 text-green-600" />
      case 'timesheet': return <Clock className="h-4 w-4 text-purple-600" />
      default: return <FileText className="h-4 w-4 text-gray-600" />
    }
  }

  // Effect to simulate data loading
  useEffect(() => {
    // This would typically be an API call in a real application
    const loadData = async () => {
      setIsLoading(true)
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      setIsLoading(false)
    }
    
    loadData()
  }, [refreshKey])

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manager Dashboard</h1>
          <p className="text-muted-foreground">
            Manage your team and stay on top of approvals and performance.
          </p>
        </div>
        <Button 
          onClick={refreshData} 
          variant="outline" 
          size="sm"
          disabled={isLoading}
          className="flex items-center gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh Data
        </Button>
      </div>
      
      <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="w-full">

        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Team Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Team Size</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{teamStats.teamSize}</div>
                <p className="text-xs text-muted-foreground">Total team members</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{teamStats.attendanceRate}%</div>
                <p className="text-xs text-muted-foreground">Average this month</p>
                <Progress value={teamStats.attendanceRate} className="h-2 mt-2" />
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Leaves</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{teamStats.activeLeaves}</div>
                <p className="text-xs text-muted-foreground">Currently on leave</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Team Performance</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{teamStats.teamPerformance}%</div>
                <p className="text-xs text-muted-foreground">+2.5% from last month</p>
                <Progress value={teamStats.teamPerformance} className="h-2 mt-2" />
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            {/* Team Members */}
            <Card className="lg:col-span-3">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle>Team Members</CardTitle>
                  <CardDescription>Your direct reports</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-xs">View All</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamMembers.map(member => (
                    <div key={member.id} className="flex items-center">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium mr-3">
                        {member.avatar}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium leading-none">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        {getStatusBadge(member.status)}
                        <div className="text-xs text-muted-foreground mt-1">{member.performance}% perf.</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle>Upcoming Events</CardTitle>
                  <CardDescription>Team events and milestones</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-xs">Add Event</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => {
                    const Icon = event.icon
                    return (
                      <div key={event.id} className="flex items-start">
                        <div className="mr-3 mt-0.5">
                          <Icon className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{event.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {event.type} • {event.date}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Pending Approvals */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                  <CardTitle>Pending Approvals</CardTitle>
                  <CardDescription>Items requiring your attention</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-xs">View All</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingApprovals.map((item) => (
                    <div key={item.id} className="border-b pb-3 last:border-0 last:pb-0">
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-sm font-medium">{item.employee}</p>
                        <p className="text-xs text-muted-foreground">{item.submitted}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{item.details}</p>
                      {item.status === 'pending' ? (
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-7 text-xs"
                            onClick={() => handleApproval(item.id, 'approve')}
                          >
                            <CheckCircle className="mr-1 h-3 w-3" /> Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="h-7 text-xs text-destructive"
                            onClick={() => handleApproval(item.id, 'reject')}
                          >
                            <XCircle className="mr-1 h-3 w-3" /> Reject
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center">
                          {getStatusBadge(item.status)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="analytics" className="space-y-6">
          {/* Project Status */}
          <Card>
            <CardHeader>
              <CardTitle>Project Status</CardTitle>
              <CardDescription>Current project distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <div className="text-sm font-medium">Projects On Track</div>
                      <div className="text-2xl font-bold">{teamStats.projectsOnTrack}/{teamStats.totalProjects}</div>
                    </div>
                    <div className="text-green-500 flex items-center">
                      <CheckCircle className="h-5 w-5 mr-1" />
                      <span>{Math.round((teamStats.projectsOnTrack / teamStats.totalProjects) * 100)}%</span>
                    </div>
                  </div>
                  <Progress value={(teamStats.projectsOnTrack / teamStats.totalProjects) * 100} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <div className="text-sm font-medium">Projects Delayed</div>
                      <div className="text-2xl font-bold">{teamStats.projectsDelayed}/{teamStats.totalProjects}</div>
                    </div>
                    <div className="text-red-500 flex items-center">
                      <AlertCircle className="h-5 w-5 mr-1" />
                      <span>{Math.round((teamStats.projectsDelayed / teamStats.totalProjects) * 100)}%</span>
                    </div>
                  </div>
                  <Progress value={(teamStats.projectsDelayed / teamStats.totalProjects) * 100} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Team Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Team Performance Trend</CardTitle>
              <CardDescription>Monthly performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 100]} />
                    <RechartsTooltip formatter={(value) => [`${value}%`, 'Performance']} />
                    <Bar dataKey="value" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          
          {/* Department Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Department Distribution</CardTitle>
              <CardDescription>Employee allocation by department</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RePieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip formatter={(value) => [`${value}%`, 'Percentage']} />
                  </RePieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
