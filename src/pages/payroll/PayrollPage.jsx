

import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Card, CardContent } from '../../components/ui/Card'

const mockPayrolls = [
  {
    id: 1,
    employee: 'John Doe',
    period: '2025-08',
    baseSalary: 5000,
    bonus: 500,
    deductions: 200,
    netPay: 5300,
    status: 'Paid',
    payDate: '2025-08-31'
  },
  {
    id: 2,
    employee: 'Jane Smith',
    period: '2025-08',
    baseSalary: 4500,
    bonus: 300,
    deductions: 150,
    netPay: 4650,
    status: 'Paid',
    payDate: '2025-08-31'
  },
  {
    id: 3,
    employee: 'Alex Brown',
    period: '2025-08',
    baseSalary: 4000,
    bonus: 0,
    deductions: 100,
    netPay: 3900,
    status: 'Pending',
    payDate: ''
  },
]

export function PayrollPage() {
  const [payrolls, setPayrolls] = useState(mockPayrolls)
  const [form, setForm] = useState({
    employee: '',
    period: '',
    baseSalary: '',
    bonus: '',
    deductions: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.employee || !form.period || !form.baseSalary) return
    const base = parseFloat(form.baseSalary) || 0
    const bonus = parseFloat(form.bonus) || 0
    const deductions = parseFloat(form.deductions) || 0
    const netPay = base + bonus - deductions
    setPayrolls([
      {
        ...form,
        id: payrolls.length + 1,
        baseSalary: base,
        bonus,
        deductions,
        netPay,
        status: 'Pending',
        payDate: ''
      },
      ...payrolls
    ])
    setForm({ employee: '', period: '', baseSalary: '', bonus: '', deductions: '' })
  }

  const totalPaid = payrolls.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.netPay, 0)
  const totalPending = payrolls.filter(p => p.status === 'Pending').reduce((sum, p) => sum + p.netPay, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payroll</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage employee compensation and payroll processing
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Paid</div>
            <div className="text-2xl font-bold">${totalPaid.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Pending Payroll</div>
            <div className="text-2xl font-bold">${totalPending.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* Payroll Processing Form */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Process Payroll</h2>
          <form className="grid grid-cols-1 md:grid-cols-5 gap-4" onSubmit={handleSubmit}>
            <Input name="employee" value={form.employee} onChange={handleChange} placeholder="Employee Name" required />
            <Input name="period" type="month" value={form.period} onChange={handleChange} required />
            <Input name="baseSalary" type="number" step="0.01" value={form.baseSalary} onChange={handleChange} placeholder="Base Salary" required />
            <Input name="bonus" type="number" step="0.01" value={form.bonus} onChange={handleChange} placeholder="Bonus" />
            <Input name="deductions" type="number" step="0.01" value={form.deductions} onChange={handleChange} placeholder="Deductions" />
            <div className="md:col-span-5">
              <Button type="submit">Add Payroll</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Recent Payroll Table */}
      <Card>
        <CardContent className="p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Recent Payrolls</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-2 py-1 text-left">Employee</th>
                <th className="px-2 py-1 text-left">Period</th>
                <th className="px-2 py-1 text-left">Base Salary</th>
                <th className="px-2 py-1 text-left">Bonus</th>
                <th className="px-2 py-1 text-left">Deductions</th>
                <th className="px-2 py-1 text-left">Net Pay</th>
                <th className="px-2 py-1 text-left">Status</th>
                <th className="px-2 py-1 text-left">Pay Date</th>
              </tr>
            </thead>
            <tbody>
              {payrolls.map(pay => (
                <tr key={pay.id} className="border-b last:border-0">
                  <td className="px-2 py-1">{pay.employee}</td>
                  <td className="px-2 py-1">{pay.period}</td>
                  <td className="px-2 py-1">${pay.baseSalary.toLocaleString()}</td>
                  <td className="px-2 py-1">${pay.bonus.toLocaleString()}</td>
                  <td className="px-2 py-1">${pay.deductions.toLocaleString()}</td>
                  <td className="px-2 py-1">${pay.netPay.toLocaleString()}</td>
                  <td className="px-2 py-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      pay.status === 'Paid' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {pay.status}
                    </span>
                  </td>
                  <td className="px-2 py-1">{pay.payDate || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
