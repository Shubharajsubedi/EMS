
import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

const mockAnnouncements = [
  {
    id: 1,
    title: 'Office Closed for Holiday',
    date: '2025-08-30',
    author: 'HR',
    content: 'The office will be closed on September 2nd for Labor Day.'
  },
  {
    id: 2,
    title: 'New Health Benefits Plan',
    date: '2025-08-28',
    author: 'Admin',
    content: 'We are excited to announce a new health benefits plan for all employees.'
  },
  {
    id: 3,
    title: 'Quarterly Town Hall',
    date: '2025-08-25',
    author: 'CEO',
    content: 'Join us for the quarterly town hall meeting on September 5th.'
  },
]

export function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState(mockAnnouncements)
  const [form, setForm] = useState({
    title: '',
    content: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title || !form.content) return
    setAnnouncements([
      {
        ...form,
        id: announcements.length + 1,
        date: new Date().toISOString().slice(0, 10),
        author: 'You',
      },
      ...announcements
    ])
    setForm({ title: '', content: '' })
  }

  // Example analytics (static for demo)
  const total = announcements.length
  const recent = announcements.filter(a => new Date(a.date) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Announcements</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Company-wide communications and announcements
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Announcements</div>
            <div className="text-2xl font-bold">{total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">This Week</div>
            <div className="text-2xl font-bold">{recent}</div>
          </CardContent>
        </Card>
      </div>

      {/* New Announcement Form */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Post New Announcement</h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
            <Input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
            <Input name="content" value={form.content} onChange={handleChange} placeholder="Content" required />
            <div className="md:col-span-2">
              <Button type="submit">Post Announcement</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Recent Announcements Table */}
      <Card>
        <CardContent className="p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Recent Announcements</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-2 py-1 text-left">Title</th>
                <th className="px-2 py-1 text-left">Date</th>
                <th className="px-2 py-1 text-left">Author</th>
                <th className="px-2 py-1 text-left">Content</th>
              </tr>
            </thead>
            <tbody>
              {announcements.map(a => (
                <tr key={a.id} className="border-b last:border-0">
                  <td className="px-2 py-1 font-medium">{a.title}</td>
                  <td className="px-2 py-1">{a.date}</td>
                  <td className="px-2 py-1">{a.author}</td>
                  <td className="px-2 py-1">{a.content}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
