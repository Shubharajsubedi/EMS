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
  Plus, 
  Calendar, 
  Clock, 
  FileText, 
  Download,
  CheckCircle,
  XCircle,
  Clock as ClockIcon,
  User,
  AlertCircle
} from 'lucide-react'
import { formatDate } from '../../lib/utils'

export function LeavePage() {
  const { user } = useAuth()
  const [leaves, setLeaves] = useState([
    {
      id: 1,
      employeeId: 1,
      employeeName: 'John Doe',
      type: 'Annual',
      startDate: '2024-01-20',
      endDate: '2024-01-22',
      days: 3,
      reason: 'Family vacation',
      status: 'approved',
      submittedDate: '2024-01-10',
      approvedBy: 'Sarah Wilson',
      approvedDate: '2024-01-12'
    },
    {
      id: 2,
      employeeId: 2,
      employeeName: 'Jane Smith',
      type: 'Sick',
      startDate: '2024-01-18',
      endDate: '2024-01-18',
      days: 1,
      reason: 'Not feeling well',
      status: 'approved',
      submittedDate: '2024-01-17',
      approvedBy: 'Mike Johnson',
      approvedDate: '2024-01-17'
    },
    {
      id: 3,
      employeeId: 3,
      employeeName: 'Mike Johnson',
      type: 'Personal',
      startDate: '2024-01-25',
      endDate: '2024-01-25',
      days: 1,
      reason: 'Doctor appointment',
      status: 'pending',
      submittedDate: '2024-01-20',
      approvedBy: null,
      approvedDate: null
    }
  ])

  const [isNewLeaveModalOpen, setIsNewLeaveModalOpen] = useState(false)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [selectedLeave, setSelectedLeave] = useState(null)
  const [newLeave, setNewLeave] = useState({
    type: '',
    startDate: '',
    endDate: '',
    reason: '',
    attachment: null
  })

  const leaveTypes = ['Annual', 'Sick', 'Personal', 'Maternity', 'Paternity', 'Bereavement', 'Unpaid']
  const statuses = ['pending', 'approved', 'denied', 'cancelled']

  const userLeaves = user?.role === 'employee' 
    ? leaves.filter(leave => leave.employeeId === user.id)
    : user?.role === 'manager'
    ? leaves.filter(leave => leave.employeeId !== user.id) // Manager sees team leaves
    : leaves // Admin sees all

  const pendingLeaves = userLeaves.filter(leave => leave.status === 'pending')
  const approvedLeaves = userLeaves.filter(leave => leave.status === 'approved')
  const deniedLeaves = userLeaves.filter(leave => leave.status === 'denied')

  const handleSubmitLeave = () => {
    if (newLeave.type && newLeave.startDate && newLeave.endDate && newLeave.reason) {
      const start = new Date(newLeave.startDate)
      const end = new Date(newLeave.endDate)
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
      
      const leave = {
        id: Date.now(),
        employeeId: user.id,
        employeeName: `${user.firstName} ${user.lastName}`,
        ...newLeave,
        days,
        status: 'pending',
        submittedDate: new Date().toISOString().split('T')[0],
        approvedBy: null,
        approvedDate: null
      }
      
      setLeaves([...leaves, leave])
      setNewLeave({ type: '', startDate: '', endDate: '', reason: '', attachment: null })
      setIsNewLeaveModalOpen(false)
    }
  }

  const handleApproveLeave = (leaveId) => {
    setLeaves(leaves.map(leave => 
      leave.id === leaveId 
        ? { ...leave, status: 'approved', approvedBy: user.firstName + ' ' + user.lastName, approvedDate: new Date().toISOString().split('T')[0] }
        : leave
    ))
  }

  const handleDenyLeave = (leaveId) => {
    setLeaves(leaves.map(leave => 
      leave.id === leaveId 
        ? { ...leave, status: 'denied', approvedBy: user.firstName + ' ' + user.lastName, approvedDate: new Date().toISOString().split('T')[0] }
        : leave
    ))
  }

  const openViewModal = (leave) => {
    setSelectedLeave(leave)
    setIsViewModalOpen(true)
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending': return <Badge variant="warning">Pending</Badge>
      case 'approved': return <Badge variant="success">Approved</Badge>
      case 'denied': return <Badge variant="destructive">Denied</Badge>
      case 'cancelled': return <Badge variant="secondary">Cancelled</Badge>
      default: return <Badge variant="outline">Unknown</Badge>
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Annual': return <Calendar className="h-4 w-4 text-blue-600" />
      case 'Sick': return <AlertCircle className="h-4 w-4 text-red-600" />
      case 'Personal': return <User className="h-4 w-4 text-green-600" />
      default: return <Calendar className="h-4 w-4 text-gray-600" />
    }
  }

  const canApprove = user?.role === 'admin' || user?.role === 'manager'
  const canSubmit = user?.role === 'employee'

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {user?.role === 'admin' ? 'Leave Management' : 
             user?.role === 'manager' ? 'Leave Approvals' : 'Leave Requests'}
          </h1>
          <p className="text-muted-foreground">
            {user?.role === 'admin' ? 'Manage all leave requests across the organization' :
             user?.role === 'manager' ? 'Review and approve leave requests from your team' :
             'Submit and track your leave requests'}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {canSubmit && (
            <Button onClick={() => setIsNewLeaveModalOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Submit Leave Request
            </Button>
          )}
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userLeaves.length}</div>
            <p className="text-xs text-muted-foreground">
              All time
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <ClockIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingLeaves.length}</div>
            <p className="text-xs text-muted-foreground">
              Awaiting approval
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{approvedLeaves.length}</div>
            <p className="text-xs text-muted-foreground">
              Confirmed leaves
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Denied</CardTitle>
            <XCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{deniedLeaves.length}</div>
            <p className="text-xs text-muted-foreground">
              Rejected requests
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Leave Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle>Leave Requests ({userLeaves.length})</CardTitle>
          <CardDescription>
            {user?.role === 'admin' ? 'All leave requests in the system' :
             user?.role === 'manager' ? 'Leave requests from your team members' :
             'Your submitted leave requests'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Submitted</TableHead>
                {canApprove && <TableHead>Actions</TableHead>}
                <TableHead>View</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userLeaves.map((leave) => (
                <TableRow key={leave.id}>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(leave.type)}
                      <span className="font-medium">{leave.employeeName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{leave.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{formatDate(leave.startDate)}</div>
                      <div className="text-muted-foreground">to {formatDate(leave.endDate)}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{leave.days} day{leave.days > 1 ? 's' : ''}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-xs truncate" title={leave.reason}>
                      {leave.reason}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(leave.status)}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{formatDate(leave.submittedDate)}</div>
                      {leave.approvedBy && (
                        <div className="text-xs text-muted-foreground">
                          by {leave.approvedBy}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  {canApprove && leave.status === 'pending' && (
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" onClick={() => handleApproveLeave(leave.id)}>
                          <CheckCircle className="mr-1 h-3 w-3" />
                          Approve
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDenyLeave(leave.id)}>
                          <XCircle className="mr-1 h-3 w-3" />
                          Deny
                        </Button>
                      </div>
                    </TableCell>
                  )}
                  {canApprove && leave.status !== 'pending' && (
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {leave.status === 'approved' ? 'Approved' : 'Denied'}
                      </span>
                    </TableCell>
                  )}
                  <TableCell>
                    <Button size="sm" variant="outline" onClick={() => openViewModal(leave)}>
                      <FileText className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Submit Leave Request Modal */}
      <Modal
        isOpen={isNewLeaveModalOpen}
        onClose={() => setIsNewLeaveModalOpen(false)}
        title="Submit Leave Request"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Select value={newLeave.type} onChange={(e) => setNewLeave({...newLeave, type: e.target.value})}>
              <option value="">Select Leave Type</option>
              {leaveTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </Select>
            <Input
              placeholder="Start Date"
              type="date"
              value={newLeave.startDate}
              onChange={(e) => setNewLeave({...newLeave, startDate: e.target.value})}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              placeholder="End Date"
              type="date"
              value={newLeave.endDate}
              onChange={(e) => setNewLeave({...newLeave, endDate: e.target.value})}
            />
            <Input
              placeholder="Attachment (optional)"
              type="file"
              onChange={(e) => setNewLeave({...newLeave, attachment: e.target.files[0]})}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Reason</label>
            <textarea
              className="w-full mt-1 p-3 border rounded-md resize-none"
              rows={3}
              placeholder="Please provide a reason for your leave request..."
              value={newLeave.reason}
              onChange={(e) => setNewLeave({...newLeave, reason: e.target.value})}
            />
          </div>
        </div>
        <div className="flex justify-end space-x-2 mt-6">
          <Button variant="outline" onClick={() => setIsNewLeaveModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmitLeave}>
            Submit Request
          </Button>
        </div>
      </Modal>

      {/* View Leave Details Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Leave Request Details"
        size="lg"
      >
        {selectedLeave && (
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              {getTypeIcon(selectedLeave.type)}
              <div>
                <h3 className="text-lg font-semibold">{selectedLeave.type} Leave</h3>
                <p className="text-sm text-muted-foreground">Requested by {selectedLeave.employeeName}</p>
              </div>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Start Date</label>
                  <p className="text-sm text-muted-foreground">{formatDate(selectedLeave.startDate)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">End Date</label>
                  <p className="text-sm text-muted-foreground">{formatDate(selectedLeave.endDate)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Duration</label>
                  <p className="text-sm text-muted-foreground">{selectedLeave.days} day{selectedLeave.days > 1 ? 's' : ''}</p>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <div className="mt-1">{getStatusBadge(selectedLeave.status)}</div>
                </div>
                <div>
                  <label className="text-sm font-medium">Submitted</label>
                  <p className="text-sm text-muted-foreground">{formatDate(selectedLeave.submittedDate)}</p>
                </div>
                {selectedLeave.approvedBy && (
                  <div>
                    <label className="text-sm font-medium">Processed By</label>
                    <p className="text-sm text-muted-foreground">{selectedLeave.approvedBy}</p>
                  </div>
                )}
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium">Reason</label>
              <p className="text-sm text-muted-foreground mt-1 p-3 bg-muted rounded-md">
                {selectedLeave.reason}
              </p>
            </div>
            
            {canApprove && selectedLeave.status === 'pending' && (
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => handleDenyLeave(selectedLeave.id)}>
                  <XCircle className="mr-2 h-4 w-4" />
                  Deny
                </Button>
                <Button onClick={() => handleApproveLeave(selectedLeave.id)}>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Approve
                </Button>
              </div>
            )}
            
            <div className="flex justify-end">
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
