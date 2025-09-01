

import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Card, CardContent } from '../../components/ui/Card'

const mockExpenses = [
  {
    id: 1,
    employee: 'John Doe',
    date: '2025-08-25',
    category: 'Travel',
    amount: 120.5,
    status: 'Approved',
    description: 'Taxi from airport to hotel'
  },
  {
    id: 2,
    employee: 'Jane Smith',
    date: '2025-08-27',
    category: 'Meals',
    amount: 45.0,
    status: 'Pending',
    description: 'Client lunch meeting'
  },
  {
    id: 3,
    employee: 'Alex Brown',
    date: '2025-08-29',
    category: 'Supplies',
    amount: 80.75,
    status: 'Rejected',
    description: 'Office supplies purchase'
  },
]

export function ExpensesPage() {
  const [expenses, setExpenses] = useState(mockExpenses)
  const [form, setForm] = useState({
    employee: '',
    date: '',
    category: '',
    amount: '',
    description: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.employee || !form.date || !form.category || !form.amount) return
    setExpenses([
      {
        ...form,
        id: expenses.length + 1,
        status: 'Pending',
        amount: parseFloat(form.amount)
      },
      ...expenses
    ])
    setForm({ employee: '', date: '', category: '', amount: '', description: '' })
  }

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  const approved = expenses.filter(e => e.status === 'Approved').reduce((sum, exp) => sum + exp.amount, 0)
  const pending = expenses.filter(e => e.status === 'Pending').reduce((sum, exp) => sum + exp.amount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Expense Management</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage employee expense submissions and approvals
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Expenses</div>
            <div className="text-2xl font-bold">${total.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Approved</div>
            <div className="text-2xl font-bold">${approved.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Pending</div>
            <div className="text-2xl font-bold">${pending.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* New Expense Form */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Submit New Expense</h2>
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={handleSubmit}>
            <Input name="employee" value={form.employee} onChange={handleChange} placeholder="Employee Name" required />
            <Input name="date" type="date" value={form.date} onChange={handleChange} required />
            <Input name="category" value={form.category} onChange={handleChange} placeholder="Category" required />
            <Input name="amount" type="number" step="0.01" value={form.amount} onChange={handleChange} placeholder="Amount" required />
            <Input name="description" value={form.description} onChange={handleChange} placeholder="Description (optional)" />
            <div className="md:col-span-3">
              <Button type="submit">Submit Expense</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Recent Expenses Table */}
      <Card>
        <CardContent className="p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Recent Expenses</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-2 py-1 text-left">Employee</th>
                <th className="px-2 py-1 text-left">Date</th>
                <th className="px-2 py-1 text-left">Category</th>
                <th className="px-2 py-1 text-left">Amount</th>
                <th className="px-2 py-1 text-left">Status</th>
                <th className="px-2 py-1 text-left">Description</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map(exp => (
                <tr key={exp.id} className="border-b last:border-0">
                  <td className="px-2 py-1">{exp.employee}</td>
                  <td className="px-2 py-1">{exp.date}</td>
                  <td className="px-2 py-1">{exp.category}</td>
                  <td className="px-2 py-1">${exp.amount.toFixed(2)}</td>
                  <td className="px-2 py-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      exp.status === 'Approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      exp.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    }`}>
                      {exp.status}
                    </span>
                  </td>
                  <td className="px-2 py-1">{exp.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
