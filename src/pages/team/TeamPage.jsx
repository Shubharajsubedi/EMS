import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table'
import { Badge } from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { 
  Users, 
  Clock, 
  Calendar, 
  Target, 
  MessageSquare, 
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Mail,
  Phone,
  Building2,
  TrendingUp
} from 'lucide-react'
import { formatDate, getInitials } from '../../lib/utils'

export function TeamPage() {
  const { user } = useAuth()
  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      firstName: 'Sarah',
      lastName: 'Wilson',
      email: 'sarah.wilson@company.com',
      phone: '+1-555-0126',
      department: 'Engineering',
      position: 'Senior Developer',
      hireDate: '2022-08-15',
      status: 'active',
      avatar: 'SW',
      performance: 4.2,
      attendance: 95.8,
      leaveBalance: 12,
      lastReview: '2023-12-01'
    },
    {
      id: 2,
      firstName: 'Mike',
      lastName: 'Johnson',
      email: 'mike.johnson@company.com',
      phone: '+1-555-0125',
      department: 'Engineering',
      position: 'Developer',
      hireDate: '2023-03-10',
      status: 'on_leave',
      avatar: 'MJ',
      performance: 3.8,
      attendance: 92.1,
      leaveBalance: 8,
      lastReview: '2023-11-15'
    },
    {
      id: 3,
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@company.com',
      phone: '+1-555-0128',
      department: 'Engineering',
      position: 'QA Engineer',
      hireDate: '2023-05-20',
      status: 'active',
      avatar: 'ED',
      performance: 4.0,
      attendance: 97.3,
      leaveBalance: 15,
      lastReview: '2023-12-10'
    },
    {
      id: 4,
      firstName: 'Alex',
      lastName: 'Brown',
      email: 'alex.brown@company.com',
      phone: '+1-555-0129',
      department: 'Engineering',
      position: 'Developer',
      hireDate: '2023-07-12',
      status: 'active',
      avatar: 'AB',
      performance: 3.9,
      attendance: 94.7,
      leaveBalance: 18,
      lastReview: '2023-11-30'
    },
    {
      id: 5,
      firstName: 'Lisa',
      lastName: 'Chen',
      email: 'lisa.chen@company.com',
      phone: '+1-555-0130',
      department: 'Engineering',
      position: 'DevOps Engineer',
      hireDate: '2022-11-08',
      status: 'active',
      avatar: 'LC',
      performance: 4.1,
      attendance: 96.2,
      leaveBalance: 10,
      lastReview: '2023-12-05'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [isAddNoteModalOpen, setIsAddNoteModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)
  const [newNote, setNewNote] = useState('')
  const [memberNotes, setMemberNotes] = useState({})

  const statuses = ['active', 'on_leave', 'offline', 'terminated']

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = 
      member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.position.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = !statusFilter || member.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const activeMembers = teamMembers.filter(m => m.status === 'active')
  const onLeaveMembers = teamMembers.filter(m => m.status === 'on_leave')
  const avgPerformance = teamMembers.reduce((sum, m) => sum + m.performance, 0) / teamMembers.length
  const avgAttendance = teamMembers.reduce((sum, m) => sum + m.attendance, 0) / teamMembers.length

  const handleAddNote = () => {
    if (selectedMember && newNote.trim()) {
      const memberId = selectedMember.id
      const currentNotes = memberNotes[memberId] || []
      setMemberNotes({
        ...memberNotes,
        [memberId]: [...currentNotes, {
          id: Date.now(),
          text: newNote,
          date: new Date().toISOString(),
          author: user.firstName + ' ' + user.lastName
        }]
      })
      setNewNote('')
      setIsAddNoteModalOpen(false)
    }
  }

  const openViewModal = (member) => {
    setSelectedMember(member)
    setIsViewModalOpen(true)
  }

  const openAddNoteModal = (member) => {
    setSelectedMember(member)
    setIsAddNoteModalOpen(true)
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return <Badge variant="success">Active</Badge>
      case 'on_leave': return <Badge variant="warning">On Leave</Badge>
      case 'offline': return <Badge variant="secondary">Offline</Badge>
      case 'terminated': return <Badge variant="destructive">Terminated</Badge>
      default: return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getPerformanceColor = (score) => {
    if (score >= 4.0) return 'text-green-600'
    if (score >= 3.5) return 'text-blue-600'
    if (score >= 3.0) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (user?.role !== 'admin' && user?.role !== 'manager') {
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
          <h1 className="text-3xl font-bold tracking-tight">Team Management</h1>
          <p className="text-muted-foreground">
            Manage your team members, track performance, and maintain communication.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Users className="mr-2 h-4 w-4" />
            Team Report
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Schedule 1:1
          </Button>
        </div>
      </div>

      {/* Team Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Size</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teamMembers.length}</div>
            <p className="text-xs text-muted-foreground">
              {activeMembers.length} active, {onLeaveMembers.length} on leave
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Performance</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgPerformance.toFixed(1)}/5</div>
            <p className="text-xs text-muted-foreground">
              Team average rating
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Attendance</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgAttendance.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">2</div>
            <p className="text-xs text-muted-foreground">
              Due this month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filters</CardTitle>
          <CardDescription>Find specific team members or filter by criteria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search team members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Statuses</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status.replace('_', ' ')}</option>
              ))}
            </Select>
            <Button variant="outline" onClick={() => {
              setSearchTerm('')
              setStatusFilter('')
            }}>
              <Filter className="mr-2 h-4 w-4" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Team Members Table */}
      <Card>
        <CardHeader>
          <CardTitle>Team Members ({filteredMembers.length})</CardTitle>
          <CardDescription>Your direct reports and their current status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Team Member</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Performance</TableHead>
                <TableHead>Attendance</TableHead>
                <TableHead>Leave Balance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMembers.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium">
                        {member.avatar}
                      </div>
                      <div>
                        <div className="font-medium">{member.firstName} {member.lastName}</div>
                        <div className="text-sm text-muted-foreground">ID: {member.id}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="mr-2 h-3 w-3 text-muted-foreground" />
                        {member.email}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Phone className="mr-2 h-3 w-3" />
                        {member.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{member.position}</div>
                      <div className="text-sm text-muted-foreground">{member.department}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className={`font-medium ${getPerformanceColor(member.performance)}`}>
                      {member.performance}/5
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Last: {formatDate(member.lastReview)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span>{member.attendance}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-center">
                      <div className="font-medium">{member.leaveBalance}</div>
                      <div className="text-xs text-muted-foreground">days</div>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(member.status)}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={() => openViewModal(member)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => openAddNoteModal(member)}>
                        <MessageSquare className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common management tasks for your team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Calendar className="h-6 w-6" />
              <span>Schedule Team Meeting</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Target className="h-6 w-6" />
              <span>Start Performance Review</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
              <Users className="h-6 w-6" />
              <span>Team Building Event</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col space-y-2">
              <TrendingUp className="h-6 w-6" />
              <span>Generate Team Report</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Add Note Modal */}
      <Modal
        isOpen={isAddNoteModalOpen}
        onClose={() => setIsAddNoteModalOpen(false)}
        title="Add Note"
        size="md"
      >
        {selectedMember && (
          <>
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                Adding a note for <strong>{selectedMember.firstName} {selectedMember.lastName}</strong>
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">Note</label>
              <textarea
                className="w-full mt-1 p-3 border rounded-md resize-none"
                rows={4}
                placeholder="Enter your note about this team member..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
              />
            </div>
            <div className="flex justify-end space-x-2 mt-6">
              <Button variant="outline" onClick={() => setIsAddNoteModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddNote}>
                Add Note
              </Button>
            </div>
          </>
        )}
      </Modal>

      {/* View Member Details Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Team Member Details"
        size="lg"
      >
        {selectedMember && (
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="h-20 w-20 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
                {selectedMember.avatar}
              </div>
              <div>
                <h3 className="text-xl font-semibold">{selectedMember.firstName} {selectedMember.lastName}</h3>
                <p className="text-muted-foreground">{selectedMember.position}</p>
                <p className="text-sm text-muted-foreground">Employee ID: {selectedMember.id}</p>
              </div>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <p className="text-sm text-muted-foreground">{selectedMember.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Phone</label>
                  <p className="text-sm text-muted-foreground">{selectedMember.phone}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Department</label>
                  <p className="text-sm text-muted-foreground">{selectedMember.department}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Hire Date</label>
                  <p className="text-sm text-muted-foreground">{formatDate(selectedMember.hireDate)}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Performance Rating</label>
                  <div className={`text-lg font-bold ${getPerformanceColor(selectedMember.performance)}`}>
                    {selectedMember.performance}/5
                  </div>
                  <p className="text-xs text-muted-foreground">Last review: {formatDate(selectedMember.lastReview)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Attendance</label>
                  <div className="text-lg font-bold">{selectedMember.attendance}%</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Leave Balance</label>
                  <div className="text-lg font-bold">{selectedMember.leaveBalance} days</div>
                  <p className="text-xs text-muted-foreground">Remaining</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <div className="mt-1">{getStatusBadge(selectedMember.status)}</div>
                </div>
              </div>
            </div>

            {/* Notes Section */}
            <div>
              <label className="text-sm font-medium">Manager Notes</label>
              <div className="mt-2 space-y-2 max-h-32 overflow-y-auto">
                {(memberNotes[selectedMember.id] || []).map((note) => (
                  <div key={note.id} className="p-2 bg-muted rounded-md">
                    <p className="text-sm">{note.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatDate(note.date)} by {note.author}
                    </p>
                  </div>
                ))}
                {(!memberNotes[selectedMember.id] || memberNotes[selectedMember.id].length === 0) && (
                  <p className="text-sm text-muted-foreground">No notes yet</p>
                )}
              </div>
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => {
                setIsViewModalOpen(false)
                openAddNoteModal(selectedMember)
              }}>
                Add Note
              </Button>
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
