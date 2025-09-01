

import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Card, CardContent } from '../../components/ui/Card'

const mockTimesheets = [
  {
    id: 1,
    employee: 'John Doe',
    date: '2025-08-28',
    project: 'Project Alpha',
    hours: 8,
    status: 'Approved',
    notes: 'Worked on frontend features.'
  },
  {
    id: 2,
    employee: 'Jane Smith',
    date: '2025-08-28',
    project: 'Brand Redesign',
    hours: 7.5,
    status: 'Pending',
    notes: 'Prepared campaign assets.'
  },
  {
    id: 3,
    employee: 'Alex Brown',
    date: '2025-08-27',
    project: 'Employee Onboarding',
    hours: 6,
    status: 'Rejected',
    notes: 'Training session.'
  },
]

export function TimesheetsPage() {
  const [timesheets, setTimesheets] = useState(mockTimesheets)
  const [form, setForm] = useState({
    employee: '',
    date: '',
    project: '',
    hours: '',
    notes: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.employee || !form.date || !form.project || !form.hours) return
    setTimesheets([
      {
        ...form,
        id: timesheets.length + 1,
        hours: parseFloat(form.hours),
        status: 'Pending',
      },
      ...timesheets
    ])
    setForm({ employee: '', date: '', project: '', hours: '', notes: '' })
  }

  const totalHours = timesheets.reduce((sum, t) => sum + t.hours, 0)
  const approved = timesheets.filter(t => t.status === 'Approved').reduce((sum, t) => sum + t.hours, 0)
  const pending = timesheets.filter(t => t.status === 'Pending').reduce((sum, t) => sum + t.hours, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Timesheets</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track employee work hours and project time
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Hours</div>
            <div className="text-2xl font-bold">{totalHours}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Approved</div>
            <div className="text-2xl font-bold">{approved}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Pending</div>
            <div className="text-2xl font-bold">{pending}</div>
          </CardContent>
        </Card>
      </div>

      {/* New Timesheet Form */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Log Work Hours</h2>
          <form className="grid grid-cols-1 md:grid-cols-5 gap-4" onSubmit={handleSubmit}>
            <Input name="employee" value={form.employee} onChange={handleChange} placeholder="Employee Name" required />
            <Input name="date" type="date" value={form.date} onChange={handleChange} required />
            <Input name="project" value={form.project} onChange={handleChange} placeholder="Project" required />
            <Input name="hours" type="number" step="0.1" value={form.hours} onChange={handleChange} placeholder="Hours Worked" required />
            <Input name="notes" value={form.notes} onChange={handleChange} placeholder="Notes (optional)" />
            <div className="md:col-span-5">
              <Button type="submit">Log Hours</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Recent Timesheets Table */}
      <Card>
        <CardContent className="p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Recent Timesheets</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-2 py-1 text-left">Employee</th>
                <th className="px-2 py-1 text-left">Date</th>
                <th className="px-2 py-1 text-left">Project</th>
                <th className="px-2 py-1 text-left">Hours</th>
                <th className="px-2 py-1 text-left">Status</th>
                <th className="px-2 py-1 text-left">Notes</th>
              </tr>
            </thead>
            <tbody>
              {timesheets.map(t => (
                <tr key={t.id} className="border-b last:border-0">
                  <td className="px-2 py-1">{t.employee}</td>
                  <td className="px-2 py-1">{t.date}</td>
                  <td className="px-2 py-1">{t.project}</td>
                  <td className="px-2 py-1">{t.hours}</td>
                  <td className="px-2 py-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      t.status === 'Approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      t.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                  <td className="px-2 py-1">{t.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
