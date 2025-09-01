
import { useState } from 'react'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'

const mockAssets = [
  {
    id: 1,
    name: 'Dell XPS 13',
    type: 'Laptop',
    assignedTo: 'John Doe',
    status: 'In Use',
    purchaseDate: '2024-09-01',
    value: 1200,
    notes: 'For remote work.'
  },
  {
    id: 2,
    name: 'iPhone 14',
    type: 'Phone',
    assignedTo: 'Jane Smith',
    status: 'In Use',
    purchaseDate: '2025-01-15',
    value: 900,
    notes: 'Company phone.'
  },
  {
    id: 3,
    name: 'HP LaserJet Pro',
    type: 'Printer',
    assignedTo: '',
    status: 'Available',
    purchaseDate: '2023-06-10',
    value: 350,
    notes: 'Shared office printer.'
  },
]

export function AssetsPage() {
  const [assets, setAssets] = useState(mockAssets)
  const [form, setForm] = useState({
    name: '',
    type: '',
    assignedTo: '',
    status: 'Available',
    purchaseDate: '',
    value: '',
    notes: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.type || !form.purchaseDate || !form.value) return
    setAssets([
      {
        ...form,
        id: assets.length + 1,
        value: parseFloat(form.value),
      },
      ...assets
    ])
    setForm({ name: '', type: '', assignedTo: '', status: 'Available', purchaseDate: '', value: '', notes: '' })
  }

  const totalAssets = assets.length
  const inUse = assets.filter(a => a.status === 'In Use').length
  const available = assets.filter(a => a.status === 'Available').length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Asset Management</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track company assets and equipment assignments
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Assets</div>
            <div className="text-2xl font-bold">{totalAssets}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">In Use</div>
            <div className="text-2xl font-bold">{inUse}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Available</div>
            <div className="text-2xl font-bold">{available}</div>
          </CardContent>
        </Card>
      </div>

      {/* New Asset Form */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold mb-4">Add New Asset</h2>
          <form className="grid grid-cols-1 md:grid-cols-4 gap-4" onSubmit={handleSubmit}>
            <Input name="name" value={form.name} onChange={handleChange} placeholder="Asset Name" required />
            <Input name="type" value={form.type} onChange={handleChange} placeholder="Type (e.g. Laptop, Phone)" required />
            <Input name="assignedTo" value={form.assignedTo} onChange={handleChange} placeholder="Assigned To (optional)" />
            <Input name="status" value={form.status} onChange={handleChange} placeholder="Status" />
            <Input name="purchaseDate" type="date" value={form.purchaseDate} onChange={handleChange} required />
            <Input name="value" type="number" step="0.01" value={form.value} onChange={handleChange} placeholder="Value ($)" required />
            <Input name="notes" value={form.notes} onChange={handleChange} placeholder="Notes (optional)" />
            <div className="md:col-span-4">
              <Button type="submit">Add Asset</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Recent Assets Table */}
      <Card>
        <CardContent className="p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">Recent Assets</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-2 py-1 text-left">Name</th>
                <th className="px-2 py-1 text-left">Type</th>
                <th className="px-2 py-1 text-left">Assigned To</th>
                <th className="px-2 py-1 text-left">Status</th>
                <th className="px-2 py-1 text-left">Purchase Date</th>
                <th className="px-2 py-1 text-left">Value</th>
                <th className="px-2 py-1 text-left">Notes</th>
              </tr>
            </thead>
            <tbody>
              {assets.map(a => (
                <tr key={a.id} className="border-b last:border-0">
                  <td className="px-2 py-1 font-medium">{a.name}</td>
                  <td className="px-2 py-1">{a.type}</td>
                  <td className="px-2 py-1">{a.assignedTo || '-'}</td>
                  <td className="px-2 py-1">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      a.status === 'In Use' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="px-2 py-1">{a.purchaseDate}</td>
                  <td className="px-2 py-1">${a.value.toLocaleString()}</td>
                  <td className="px-2 py-1">{a.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}
