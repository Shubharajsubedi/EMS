

import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import { Card, CardContent } from '../../components/ui/Card'

const mockReviews = [
  {
    id: 1,
    employee: 'John Doe',
    reviewer: 'Sarah Wilson',
    date: '2025-08-20',
    score: 4.5,
    comments: 'Consistently exceeds expectations and delivers high-quality work.'
  },
  {
    id: 2,
    employee: 'Jane Smith',
    reviewer: 'Mike Johnson',
    date: '2025-08-22',
    score: 4.2,
    comments: 'Strong leadership in marketing campaigns.'
  },
  {
    id: 3,
    employee: 'Alex Brown',
    reviewer: 'Emily Davis',
    date: '2025-08-25',
    score: 3.8,
    comments: 'Good team player, needs to improve punctuality.'
  },
]

export function PerformancePage() {
  const [reviews, setReviews] = useState(mockReviews)
  const [form, setForm] = useState({
    employee: '',
    reviewer: '',
    date: '',
    score: '',
    comments: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.employee || !form.reviewer || !form.date || !form.score) return
    setReviews([
      {
        ...form,
        id: reviews.length + 1,
        score: parseFloat(form.score)
      },
      ...reviews
    ])
    setForm({ employee: '', reviewer: '', date: '', score: '', comments: '' })
  }

  const avgScore = reviews.length ? (reviews.reduce((sum, r) => sum + r.score, 0) / reviews.length).toFixed(2) : 'N/A'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Performance Management</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track employee performance, goals, and reviews
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Average Score</div>
            <div className="text-2xl font-bold">{avgScore}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Reviews</div>
            <div className="text-2xl font-bold">{reviews.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* New Review Form */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Add Performance Review</h2>
          <form className="grid grid-cols-1 md:grid-cols-5 gap-4" onSubmit={handleSubmit}>
            <Input name="employee" value={form.employee} onChange={handleChange} placeholder="Employee Name" required />
            <Input name="reviewer" value={form.reviewer} onChange={handleChange} placeholder="Reviewer Name" required />
            <Input name="date" type="date" value={form.date} onChange={handleChange} required />
            <Input name="score" type="number" step="0.1" min="1" max="5" value={form.score} onChange={handleChange} placeholder="Score (1-5)" required />
            <Input name="comments" value={form.comments} onChange={handleChange} placeholder="Comments (optional)" />
            <div className="md:col-span-5">
              <Button type="submit">Add Review</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Recent Reviews Table */}
      <Card>
        <CardContent className="p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Recent Reviews</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-2 py-1 text-left">Employee</th>
                <th className="px-2 py-1 text-left">Reviewer</th>
                <th className="px-2 py-1 text-left">Date</th>
                <th className="px-2 py-1 text-left">Score</th>
                <th className="px-2 py-1 text-left">Comments</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map(r => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="px-2 py-1">{r.employee}</td>
                  <td className="px-2 py-1">{r.reviewer}</td>
                  <td className="px-2 py-1">{r.date}</td>
                  <td className="px-2 py-1">{r.score}</td>
                  <td className="px-2 py-1">{r.comments}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
