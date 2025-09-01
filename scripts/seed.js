#!/usr/bin/env node

/**
 * Seed script for generating mock data
 * Run with: npm run seed
 */

const mockEmployees = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    department: 'Engineering',
    position: 'Senior Software Engineer',
    status: 'active',
    hireDate: '2023-01-15',
    salary: 85000,
    managerId: null,
  },
  {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@company.com',
    department: 'Marketing',
    position: 'Marketing Manager',
    status: 'active',
    hireDate: '2023-02-20',
    salary: 75000,
    managerId: null,
  },
  {
    id: 3,
    firstName: 'Mike',
    lastName: 'Johnson',
    email: 'mike.johnson@company.com',
    department: 'Sales',
    position: 'Sales Representative',
    status: 'active',
    hireDate: '2023-03-10',
    salary: 65000,
    managerId: null,
  },
  {
    id: 4,
    firstName: 'Sarah',
    lastName: 'Wilson',
    email: 'sarah.wilson@company.com',
    department: 'HR',
    position: 'HR Specialist',
    status: 'active',
    hireDate: '2023-04-05',
    salary: 60000,
    managerId: null,
  },
  {
    id: 5,
    firstName: 'David',
    lastName: 'Brown',
    email: 'david.brown@company.com',
    department: 'Engineering',
    position: 'Frontend Developer',
    status: 'active',
    hireDate: '2023-05-12',
    salary: 70000,
    managerId: 1,
  },
  {
    id: 6,
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.davis@company.com',
    department: 'Marketing',
    position: 'Content Creator',
    status: 'active',
    hireDate: '2023-06-01',
    salary: 55000,
    managerId: 2,
  },
  {
    id: 7,
    firstName: 'Robert',
    lastName: 'Miller',
    email: 'robert.miller@company.com',
    department: 'Sales',
    position: 'Sales Manager',
    status: 'active',
    hireDate: '2023-07-15',
    salary: 80000,
    managerId: null,
  },
  {
    id: 8,
    firstName: 'Lisa',
    lastName: 'Garcia',
    email: 'lisa.garcia@company.com',
    department: 'Finance',
    position: 'Financial Analyst',
    status: 'active',
    hireDate: '2023-08-20',
    salary: 65000,
    managerId: null,
  },
]

const mockDepartments = [
  { id: 1, name: 'Engineering', location: 'Main Office', managerId: 1 },
  { id: 2, name: 'Marketing', location: 'Main Office', managerId: 2 },
  { id: 3, name: 'Sales', location: 'Main Office', managerId: 7 },
  { id: 4, name: 'HR', location: 'Main Office', managerId: 4 },
  { id: 5, name: 'Finance', location: 'Main Office', managerId: 8 },
  { id: 6, name: 'Operations', location: 'Main Office', managerId: null },
]

const mockAssets = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    type: 'Laptop',
    serialNumber: 'MBP001',
    assignedTo: 1,
    status: 'assigned',
    purchaseDate: '2023-01-20',
    warrantyExpiry: '2026-01-20',
  },
  {
    id: 2,
    name: 'iPhone 15 Pro',
    type: 'Phone',
    serialNumber: 'IPH001',
    assignedTo: 2,
    status: 'assigned',
    purchaseDate: '2023-02-25',
    warrantyExpiry: '2026-02-25',
  },
  {
    id: 3,
    name: 'Dell XPS 15',
    type: 'Laptop',
    serialNumber: 'DLL001',
    assignedTo: 5,
    status: 'assigned',
    purchaseDate: '2023-05-15',
    warrantyExpiry: '2026-05-15',
  },
]

console.log('🎯 EMS Mock Data Generator')
console.log('==========================')
console.log('')
console.log(`Generated ${mockEmployees.length} employees`)
console.log(`Generated ${mockDepartments.length} departments`)
console.log(`Generated ${mockAssets.length} assets`)
console.log('')
console.log('Mock data is ready for use in the application!')
console.log('')
console.log('Sample Employee:')
console.log(JSON.stringify(mockEmployees[0], null, 2))
console.log('')
console.log('To use this data, copy it to your store or API mock files.')
