import { Card, CardContent } from '../../components/ui/Card'
import { useParams } from 'react-router-dom'

// For demo: static employee data (should be fetched from API or context in real app)
const employees = [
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
  // ...add more employees as needed
]

export function EmployeeDetailPage() {
  const { id } = useParams()
  const employee = employees.find(e => String(e.id) === String(id))

  if (!employee) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Employee Not Found</h1>
        <p className="text-gray-600 dark:text-gray-400">No employee found for ID: {id}</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{employee.firstName} {employee.lastName}</h1>
        <p className="text-gray-600 dark:text-gray-400">{employee.position} in {employee.department}</p>
      </div>
      <Card>
        <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="text-lg font-semibold mb-2">Personal Info</div>
            <div><span className="font-medium">Email:</span> {employee.email}</div>
            <div><span className="font-medium">Phone:</span> {employee.phone}</div>
            <div><span className="font-medium">Address:</span> {employee.address}</div>
            <div><span className="font-medium">Status:</span> {employee.status}</div>
            <div><span className="font-medium">Hire Date:</span> {employee.hireDate}</div>
            <div><span className="font-medium">Manager:</span> {employee.manager || 'N/A'}</div>
          </div>
          <div>
            <div className="text-lg font-semibold mb-2">Job & Performance</div>
            <div><span className="font-medium">Department:</span> {employee.department}</div>
            <div><span className="font-medium">Position:</span> {employee.position}</div>
            <div><span className="font-medium">Salary:</span> ${employee.salary.toLocaleString()}</div>
            <div><span className="font-medium">Performance:</span> {employee.performance} / 5</div>
            <div><span className="font-medium">Projects:</span> {employee.projects?.join(', ')}</div>
            <div><span className="font-medium">Skills:</span> {employee.skills?.join(', ')}</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
