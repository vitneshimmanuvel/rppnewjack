'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Home, 
  Users, 
  MapPin, 
  Settings, 
  FileText, 
  Bell,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

const navigation = [
  {
    name: 'Main Dashboard',
    href: '/',
    icon: Home,
    description: 'Lead Bank & Overview'
  },
  {
    name: 'Executive Dashboard',
    href: '/executive',
    icon: Users,
    description: 'Site Visits & Routes'
  },
  {
    name: 'Backend Panel',
    href: '/backend',
    icon: Settings,
    description: 'Approvals & Verification'
  }
]

const stats = {
  totalLeads: 12,
  pendingApprovals: 3,
  todayVisits: 5
}

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-gray-900">RPP CRM</h1>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium',
                      isActive
                        ? 'border-blue-500 text-gray-900'
                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                    )}
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.name}
                  </Link>
                )
              })}
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <TrendingUp className="h-4 w-4" />
              <span>Leads: {stats.totalLeads}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <AlertCircle className="h-4 w-4" />
              <span>Pending: {stats.pendingApprovals}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <CheckCircle className="h-4 w-4" />
              <span>Visits: {stats.todayVisits}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="sm:hidden">
        <div className="pt-2 pb-3 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'block pl-3 pr-4 py-2 border-l-4 text-base font-medium',
                  isActive
                    ? 'bg-blue-50 border-blue-500 text-blue-700'
                    : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'
                )}
              >
                <div className="flex items-center">
                  <item.icon className="h-5 w-5 mr-3" />
                  <div>
                    <div>{item.name}</div>
                    <div className="text-sm text-gray-500">{item.description}</div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
        
        {/* Mobile Stats */}
        <div className="pt-4 pb-3 border-t border-gray-200">
          <div className="px-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Leads</span>
              <Badge variant="secondary">{stats.totalLeads}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Pending Approvals</span>
              <Badge variant="outline">{stats.pendingApprovals}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Today's Visits</span>
              <Badge variant="outline">{stats.todayVisits}</Badge>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}