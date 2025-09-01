import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Select } from '../../components/ui/Select'
import { Badge } from '../../components/ui/Badge'
import { 
  FileText, 
  Download, 
  Eye, 
  Search, 
  Filter, 
  FolderOpen,
  Calendar,
  User,
  Building2,
  Shield,
  Clock,
  CheckCircle
} from 'lucide-react'
import { formatDate } from '../../lib/utils'

export function DocumentsPage() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'Employment Contract',
      category: 'contracts',
      type: 'PDF',
      size: '2.4 MB',
      uploadedDate: '2022-03-15',
      lastAccessed: '2024-01-15',
      status: 'active',
      description: 'Your original employment contract with terms and conditions',
      icon: FileText
    },
    {
      id: 2,
      name: 'Employee Handbook',
      category: 'policies',
      type: 'PDF',
      size: '1.8 MB',
      uploadedDate: '2022-03-15',
      lastAccessed: '2024-01-10',
      status: 'active',
      description: 'Company policies and procedures handbook',
      icon: Shield
    },
    {
      id: 3,
      name: 'Benefits Guide',
      category: 'benefits',
      type: 'PDF',
      size: '3.2 MB',
      uploadedDate: '2022-03-15',
      lastAccessed: '2024-01-08',
      status: 'active',
      description: 'Comprehensive guide to employee benefits',
      icon: User
    },
    {
      id: 4,
      name: 'Performance Review Q4 2023',
      category: 'performance',
      type: 'PDF',
      size: '1.1 MB',
      uploadedDate: '2023-12-15',
      lastAccessed: '2024-01-05',
      status: 'active',
      description: 'Your quarterly performance review document',
      icon: CheckCircle
    },
    {
      id: 5,
      name: 'Training Certificate - React Development',
      category: 'certificates',
      type: 'PDF',
      size: '0.8 MB',
      uploadedDate: '2023-11-20',
      lastAccessed: '2023-12-10',
      status: 'active',
      description: 'Professional development training certificate',
      icon: CheckCircle
    },
    {
      id: 6,
      name: 'Expense Policy',
      category: 'policies',
      type: 'PDF',
      size: '1.5 MB',
      uploadedDate: '2022-03-15',
      lastAccessed: '2023-12-20',
      status: 'active',
      description: 'Company expense reimbursement policies',
      icon: Building2
    }
  ])

  const categories = [
    { value: 'contracts', label: 'Contracts', icon: FileText, color: 'text-blue-600' },
    { value: 'policies', label: 'Policies', icon: Shield, color: 'text-green-600' },
    { value: 'benefits', label: 'Benefits', icon: User, color: 'text-purple-600' },
    { value: 'performance', label: 'Performance', icon: CheckCircle, color: 'text-orange-600' },
    { value: 'certificates', label: 'Certificates', icon: CheckCircle, color: 'text-indigo-600' },
    { value: 'payroll', label: 'Payroll', icon: Building2, color: 'text-red-600' }
  ]

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = 
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = !categoryFilter || doc.category === categoryFilter
    
    return matchesSearch && matchesCategory
  })

  const handleDownload = (document) => {
    // Mock download functionality
    alert(`Downloading ${document.name}...`)
  }

  const handleView = (document) => {
    // Mock view functionality
    alert(`Opening ${document.name}...`)
  }

  const getCategoryInfo = (categoryValue) => {
    return categories.find(cat => cat.value === categoryValue) || categories[0]
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return <Badge variant="success">Active</Badge>
      case 'expired': return <Badge variant="warning">Expired</Badge>
      case 'pending': return <Badge variant="info">Pending</Badge>
      default: return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
          <p className="text-muted-foreground">
            Access your personal documents, contracts, and company policies.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <FolderOpen className="mr-2 h-4 w-4" />
            Request Document
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Download All
          </Button>
        </div>
      </div>

      {/* Document Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{documents.length}</div>
            <p className="text-xs text-muted-foreground">
              Available documents
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Access</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              This week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Size</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">11.2 MB</div>
            <p className="text-xs text-muted-foreground">
              All documents
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Last Updated</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-bold">Dec 15, 2023</div>
            <p className="text-xs text-muted-foreground">
              Performance review
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search & Filters</CardTitle>
          <CardDescription>Find specific documents or filter by category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category.value} value={category.value}>{category.label}</option>
              ))}
            </Select>
            <Button variant="outline" onClick={() => {
              setSearchTerm('')
              setCategoryFilter('')
            }}>
              <Filter className="mr-2 h-4 w-4" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Categories Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Document Categories</CardTitle>
          <CardDescription>Browse documents by category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => {
              const Icon = category.icon
              const docCount = documents.filter(doc => doc.category === category.value).length
              return (
                <Button
                  key={category.value}
                  variant="outline"
                  className="h-auto p-4 flex-col space-y-2"
                  onClick={() => setCategoryFilter(categoryFilter === category.value ? '' : category.value)}
                >
                  <Icon className={`h-6 w-6 ${category.color}`} />
                  <span className="text-sm font-medium">{category.label}</span>
                  <span className="text-xs text-muted-foreground">{docCount} docs</span>
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <CardTitle>Documents ({filteredDocuments.length})</CardTitle>
          <CardDescription>Your available documents and files</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredDocuments.map((document) => {
              const categoryInfo = getCategoryInfo(document.category)
              const Icon = categoryInfo.icon
              return (
                <div key={document.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-lg bg-muted ${categoryInfo.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium">{document.name}</h4>
                        {getStatusBadge(document.status)}
                      </div>
                      <p className="text-sm text-muted-foreground">{document.description}</p>
                      <div className="flex items-center space-x-4 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center">
                          <Calendar className="mr-1 h-3 w-3" />
                          Uploaded: {formatDate(document.uploadedDate)}
                        </span>
                        <span className="flex items-center">
                          <Clock className="mr-1 h-3 w-3" />
                          Last accessed: {formatDate(document.lastAccessed)}
                        </span>
                        <span>{document.type} • {document.size}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleView(document)}>
                      <Eye className="mr-1 h-3 w-3" />
                      View
                    </Button>
                    <Button size="sm" onClick={() => handleDownload(document)}>
                      <Download className="mr-1 h-3 w-3" />
                      Download
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Access */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Access</CardTitle>
          <CardDescription>Frequently accessed documents and quick actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" className="justify-start">
              <FileText className="mr-2 h-4 w-4" />
              Employment Contract
            </Button>
            <Button variant="outline" className="justify-start">
              <Shield className="mr-2 h-4 w-4" />
              Employee Handbook
            </Button>
            <Button variant="outline" className="justify-start">
              <User className="mr-2 h-4 w-4" />
              Benefits Guide
            </Button>
            <Button variant="outline" className="justify-start">
              <CheckCircle className="mr-2 h-4 w-4" />
              Performance Reviews
            </Button>
            <Button variant="outline" className="justify-start">
              <Building2 className="mr-2 h-4 w-4" />
              Company Policies
            </Button>
            <Button variant="outline" className="justify-start">
              <Calendar className="mr-2 h-4 w-4" />
              Training Materials
            </Button>
            <Button variant="outline" className="justify-start">
              <FolderOpen className="mr-2 h-4 w-4" />
              Request Document
            </Button>
            <Button variant="outline" className="justify-start">
              <Download className="mr-2 h-4 w-4" />
              Download All
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Document Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Document Management Tips</CardTitle>
          <CardDescription>Best practices for managing your documents</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-medium">Keep Documents Updated</h4>
                  <p className="text-sm text-muted-foreground">Regularly check for updated versions of policies and contracts</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-medium">Download Important Files</h4>
                  <p className="text-sm text-muted-foreground">Save critical documents locally for offline access</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-medium">Review Regularly</h4>
                  <p className="text-sm text-muted-foreground">Set reminders to review performance documents and policies</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-medium">Request Missing Documents</h4>
                  <p className="text-sm text-muted-foreground">Contact HR if you need access to additional documents</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
