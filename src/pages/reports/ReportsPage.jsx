

import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Card, CardContent } from '../../components/ui/Card'

const mockReports = [
  {
    id: 1,
    title: 'Monthly Payroll Summary',
    type: 'Payroll',
    created: '2025-08-31',
    author: 'Admin',
    status: 'Completed',
    description: 'Summary of payroll for August 2025.'
  },
  {
    id: 2,
    title: 'Expense Breakdown',
    type: 'Expenses',
    created: '2025-08-28',
    author: 'Jane Smith',
    status: 'Completed',
    description: 'Detailed breakdown of expenses for August.'
  },
  {
    id: 3,
    title: 'Performance Review Stats',
    type: 'Performance',
    created: '2025-08-25',
    author: 'Sarah Wilson',
    status: 'In Progress',
    description: 'Aggregate performance review scores.'
  },
]

export function ReportsPage() {
  const [reports, setReports] = useState(mockReports)
  const [form, setForm] = useState({
    title: '',
    type: '',
    description: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title || !form.type) return
    setReports([
      {
        ...form,
        id: reports.length + 1,
        created: new Date().toISOString().slice(0, 10),
        author: 'You',
        status: 'In Progress',
      },
      ...reports
    ])
    setForm({ title: '', type: '', description: '' })
  }

  // Example analytics (static for demo)
  const totalReports = reports.length
  const completed = reports.filter(r => r.status === 'Completed').length
  const inProgress = reports.filter(r => r.status === 'In Progress').length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Reports & Analytics</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Generate reports and view analytics
        </p>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Reports</div>
            <div className="text-2xl font-bold">{totalReports}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Completed</div>
            <div className="text-2xl font-bold">{completed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">In Progress</div>
            <div className="text-2xl font-bold">{inProgress}</div>
          </CardContent>
        </Card>
      </div>

      {/* New Report Form */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Create New Report</h2>
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={handleSubmit}>
            <Input name="title" value={form.title} onChange={handleChange} placeholder="Report Title" required />
            <Input name="type" value={form.type} onChange={handleChange} placeholder="Type (e.g. Payroll, Expenses)" required />
            <Input name="description" value={form.description} onChange={handleChange} placeholder="Description (optional)" />
            <div className="md:col-span-3">
              <Button type="submit">Create Report</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Recent Reports Table */}
      <Card>
        <CardContent className="p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Recent Reports</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-2 py-1 text-left">Title</th>
                <th className="px-2 py-1 text-left">Type</th>
                <th className="px-2 py-1 text-left">Created</th>
                <th className="px-2 py-1 text-left">Author</th>
                <th className="px-2 py-1 text-left">Status</th>
                <th className="px-2 py-1 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              {reports.map(r => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="px-2 py-1">{r.title}</td>
                  <td className="px-2 py-1">{r.type}</td>
                  <td className="px-2 py-1">{r.created}</td>
                  <td className="px-2 py-1">{r.author}</td>
                  <td className="px-2 py-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      r.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-2 py-1">{r.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
