'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  Search, 
  Filter, 
  Plus, 
  Users, 
  TrendingUp, 
  AlertCircle,
  Eye,
  Edit,
  MessageCircle,
  Download,
  Copy,
  CheckCircle,
  XCircle,
  Clock,
  PhoneCall,
  Video,
  Mail as MailIcon,
  Navigation,
  Camera,
  FileText,
  Zap,
  Target,
  Activity
} from 'lucide-react'

interface Lead {
  id: string
  leadId: string
  name: string
  company?: string
  phone: string
  email?: string
  city?: string
  source: string
  status: string
  priority: string
  isDuplicate: boolean
  createdAt: string
  assignedTo?: string
  lastFollowUp?: string
  nextFollowUp?: string
  requirement?: string
  budget?: number
  pitchResult?: string
  duplicateOfId?: string
}

export default function CRMDashboard() {
  // Redirect to enhanced CRM
  useEffect(() => {
    window.location.href = '/enhanced-crm'
  }, [])

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-blue-600"></div>
        <p className="mt-4 text-lg font-semibold text-gray-700">Loading Enhanced CRM...</p>
        <p className="text-gray-500">Redirecting to Tamil Nadu Map View...</p>
      </div>
    </div>
  )
}

  // Enhanced mock data with more realistic entries
  useEffect(() => {
    const mockLeads: Lead[] = [
      {
        id: '1',
        leadId: 'L-0001',
        name: 'Rahul Sharma',
        company: 'ABC Manufacturing',
        phone: '+91 9876543210',
        email: 'rahul@abc.com',
        city: 'Mumbai',
        source: 'INDIAMART',
        status: 'NEW',
        priority: 'HIGH',
        isDuplicate: false,
        createdAt: '2024-01-15',
        assignedTo: 'John Doe',
        lastFollowUp: '2024-01-14',
        nextFollowUp: '2024-01-16',
        requirement: 'Industrial Pumps for manufacturing unit',
        budget: 50000,
        pitchResult: 'YES_REQUIREMENT'
      },
      {
        id: '2',
        leadId: 'L-0002',
        name: 'Priya Patel',
        company: 'XYZ Industries',
        phone: '+91 9876543211',
        email: 'priya@xyz.com',
        city: 'Delhi',
        source: 'WEBSITE',
        status: 'CONTACTED',
        priority: 'MEDIUM',
        isDuplicate: false,
        createdAt: '2024-01-14',
        assignedTo: 'Jane Smith',
        lastFollowUp: '2024-01-15',
        nextFollowUp: '2024-01-17',
        requirement: 'Chemical processing pumps',
        budget: 75000,
        pitchResult: 'YES_REQUIREMENT'
      },
      {
        id: '3',
        leadId: 'L-0003',
        name: 'Rahul Sharma',
        company: 'ABC Manufacturing',
        phone: '+91 9876543210',
        email: 'rahul.abc@gmail.com',
        city: 'Mumbai',
        source: 'FACEBOOK',
        status: 'NEW',
        priority: 'HIGH',
        isDuplicate: true,
        createdAt: '2024-01-16',
        assignedTo: 'John Doe',
        duplicateOfId: '1',
        requirement: 'Industrial Pumps',
        budget: 45000,
        pitchResult: 'NOT_CONTACTED'
      },
      {
        id: '4',
        leadId: 'L-0004',
        name: 'Amit Kumar',
        company: 'Tech Solutions',
        phone: '+91 9876543212',
        email: 'amit@tech.com',
        city: 'Bangalore',
        source: 'CUSTOMER_CARE',
        status: 'QUALIFIED',
        priority: 'HIGH',
        isDuplicate: false,
        createdAt: '2024-01-13',
        assignedTo: 'John Doe',
        lastFollowUp: '2024-01-15',
        nextFollowUp: '2024-01-18',
        requirement: 'Water treatment systems',
        budget: 120000,
        pitchResult: 'YES_REQUIREMENT'
      },
      {
        id: '5',
        leadId: 'L-0005',
        name: 'Sneha Reddy',
        company: 'Global Exports',
        phone: '+91 9876543213',
        email: 'sneha@global.com',
        city: 'Hyderabad',
        source: 'REFERRAL',
        status: 'QUOTATION_SENT',
        priority: 'MEDIUM',
        isDuplicate: false,
        createdAt: '2024-01-12',
        assignedTo: 'Jane Smith',
        lastFollowUp: '2024-01-16',
        nextFollowUp: '2024-01-20',
        requirement: 'Agricultural pumps',
        budget: 85000,
        pitchResult: 'YES_REQUIREMENT'
      }
    ]
    setLeads(mockLeads)
    setFilteredLeads(mockLeads)
    setLoading(false)
  }, [])

  // Export functions
  const exportToCSV = () => {
    const headers = ['Lead ID', 'Name', 'Company', 'Phone', 'Email', 'City', 'Source', 'Status', 'Priority', 'Assigned To', 'Created Date']
    const csvData = filteredLeads.map(lead => [
      lead.leadId,
      lead.name,
      lead.company || '',
      lead.phone,
      lead.email || '',
      lead.city || '',
      lead.source,
      lead.status,
      lead.priority,
      lead.assignedTo || '',
      lead.createdAt
    ])
    
    const csv = [headers, ...csvData].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leads_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  const exportToJSON = () => {
    const dataStr = JSON.stringify(filteredLeads, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const exportFileDefaultName = `leads_${new Date().toISOString().split('T')[0]}.json`
    
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const updateLeadStatus = async (leadId: string, newStatus: string) => {
    try {
      // Update local state
      setLeads(prev => prev.map(lead => 
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      ))
      setFilteredLeads(prev => prev.map(lead => 
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      ))
      
      // Show success notification
      alert(`Lead status updated to ${newStatus.replace('_', ' ')} successfully!`)
    } catch (error) {
      console.error('Error updating lead status:', error)
      alert('Error updating lead status. Please try again.')
    }
  }

  const sendWhatsAppMessage = (lead: Lead) => {
    const message = `Hello ${lead.name}, this is from RPP. We received your inquiry regarding ${lead.requirement || 'our products'}. How can we assist you today?`
    const whatsappUrl = `https://wa.me/${lead.phone.replace(/[^\d]/g, '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const makePhoneCall = (phone: string) => {
    window.open(`tel:${phone}`, '_self')
  }

  const sendEmail = (email: string) => {
    window.open(`mailto:${email}`, '_blank')
  }

  // Filter leads based on search and filters
  useEffect(() => {
    let filtered = leads

    if (searchTerm) {
      filtered = filtered.filter(lead => 
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.includes(searchTerm) ||
        lead.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.company?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedSource !== 'all') {
      filtered = filtered.filter(lead => lead.source === selectedSource)
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(lead => lead.status === selectedStatus)
    }

    if (selectedPriority !== 'all') {
      filtered = filtered.filter(lead => lead.priority === selectedPriority)
    }

    setFilteredLeads(filtered)
  }, [leads, searchTerm, selectedSource, selectedStatus, selectedPriority])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'bg-red-100 text-red-800 border-red-300'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'LOW': return 'bg-green-100 text-green-800 border-green-300'
      case 'URGENT': return 'bg-red-500 text-white border-red-600'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'NEW': return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'CONTACTED': return 'bg-purple-100 text-purple-800 border-purple-300'
      case 'QUALIFIED': return 'bg-green-100 text-green-800 border-green-300'
      case 'QUOTATION_SENT': return 'bg-orange-100 text-orange-800 border-orange-300'
      case 'CLOSED_WON': return 'bg-green-500 text-white border-green-600'
      case 'CLOSED_LOST': return 'bg-red-500 text-white border-red-600'
      case 'DISQUALIFIED': return 'bg-gray-500 text-white border-gray-600'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const stats = {
    totalLeads: leads.length,
    newLeads: leads.filter(l => l.status === 'NEW').length,
    duplicateLeads: leads.filter(l => l.isDuplicate).length,
    qualifiedLeads: leads.filter(l => l.status === 'QUALIFIED').length
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-blue-600"></div>
          <p className="mt-4 text-lg font-semibold text-gray-700">Loading CRM Dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            RPP CRM Dashboard
          </h1>
          <p className="text-gray-600 text-lg">Lead Management & Customer Relationship Portal</p>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-400 to-blue-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-100">Total Leads</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Users className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.totalLeads}</div>
              <p className="text-xs text-blue-100">All leads in system</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-400 to-green-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-100">New Leads</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.newLeads}</div>
              <p className="text-xs text-green-100">Awaiting first contact</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-400 to-red-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-red-100">Duplicate Leads</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <AlertCircle className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.duplicateLeads}</div>
              <p className="text-xs text-red-100">Potential duplicates</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-400 to-purple-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-100">Qualified Leads</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Target className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.qualifiedLeads}</div>
              <p className="text-xs text-purple-100">Ready for conversion</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="leads" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <TabsTrigger value="leads" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Lead Bank
            </TabsTrigger>
            <TabsTrigger value="add-lead" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Lead
            </TabsTrigger>
            <TabsTrigger value="duplicates" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <AlertCircle className="h-4 w-4 mr-2" />
              Duplicates
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Zap className="h-4 w-4 mr-2" />
              Notifications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="leads" className="space-y-4">
            <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
                <CardTitle className="text-xl">Lead Bank - Centralized Lead Management</CardTitle>
                <CardDescription className="text-blue-100">
                  Manage all leads from multiple sources in one place
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by name, phone, email, company..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 border-2 border-gray-200 focus:border-blue-500 transition-colors"
                    />
                  </div>
                  
                  <Select value={selectedSource} onValueChange={setSelectedSource}>
                    <SelectTrigger className="w-full lg:w-48 border-2 border-gray-200 focus:border-blue-500">
                      <SelectValue placeholder="Source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sources</SelectItem>
                      <SelectItem value="INDIAMART">IndiaMART</SelectItem>
                      <SelectItem value="WEBSITE">Website</SelectItem>
                      <SelectItem value="FACEBOOK">Facebook</SelectItem>
                      <SelectItem value="CUSTOMER_CARE">Customer Care</SelectItem>
                      <SelectItem value="SOCIAL_MEDIA">Social Media</SelectItem>
                      <SelectItem value="FIELD_VISIT">Field Visit</SelectItem>
                      <SelectItem value="REFERRAL">Referral</SelectItem>
                      <SelectItem value="OTHER">Other</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-full lg:w-48 border-2 border-gray-200 focus:border-blue-500">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="NEW">New</SelectItem>
                      <SelectItem value="CONTACTED">Contacted</SelectItem>
                      <SelectItem value="QUALIFIED">Qualified</SelectItem>
                      <SelectItem value="QUOTATION_SENT">Quotation Sent</SelectItem>
                      <SelectItem value="NEGOTIATION">Negotiation</SelectItem>
                      <SelectItem value="CLOSED_WON">Closed Won</SelectItem>
                      <SelectItem value="CLOSED_LOST">Closed Lost</SelectItem>
                      <SelectItem value="DISQUALIFIED">Disqualified</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                    <SelectTrigger className="w-full lg:w-48 border-2 border-gray-200 focus:border-blue-500">
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priority</SelectItem>
                      <SelectItem value="URGENT">Urgent</SelectItem>
                      <SelectItem value="HIGH">High</SelectItem>
                      <SelectItem value="MEDIUM">Medium</SelectItem>
                      <SelectItem value="LOW">Low</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="flex gap-2">
                    <Dialog open={showExportDialog} onOpenChange={setShowExportDialog}>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Export Leads</DialogTitle>
                          <DialogDescription>
                            Choose format to export {filteredLeads.length} leads
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <Button onClick={exportToCSV} className="bg-blue-600 hover:bg-blue-700">
                              <Download className="h-4 w-4 mr-2" />
                              Export as CSV
                            </Button>
                            <Button onClick={exportToJSON} variant="outline">
                              <Download className="h-4 w-4 mr-2" />
                              Export as JSON
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>

                    <Dialog open={showAddLeadDialog} onOpenChange={setShowAddLeadDialog}>
                      <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Lead
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Add New Lead</DialogTitle>
                          <DialogDescription>
                            Enter lead details to add to the centralized lead bank
                          </DialogDescription>
                        </DialogHeader>
                        <AddLeadForm onClose={() => setShowAddLeadDialog(false)} />
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                {/* Enhanced Leads Table */}
                <div className="rounded-lg border-2 border-gray-200 overflow-hidden">
                  <Table>
                    <TableHeader className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <TableRow>
                        <TableHead className="font-bold text-gray-700">Lead ID</TableHead>
                        <TableHead className="font-bold text-gray-700">Name</TableHead>
                        <TableHead className="font-bold text-gray-700">Company</TableHead>
                        <TableHead className="font-bold text-gray-700">Contact</TableHead>
                        <TableHead className="font-bold text-gray-700">Location</TableHead>
                        <TableHead className="font-bold text-gray-700">Source</TableHead>
                        <TableHead className="font-bold text-gray-700">Status</TableHead>
                        <TableHead className="font-bold text-gray-700">Priority</TableHead>
                        <TableHead className="font-bold text-gray-700">Assigned To</TableHead>
                        <TableHead className="font-bold text-gray-700">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredLeads.map((lead) => (
                        <TableRow 
                          key={lead.id} 
                          className={`hover:bg-gray-50 transition-all duration-200 ${
                            lead.isDuplicate ? 'bg-red-50 border-l-4 border-red-500' : ''
                          }`}
                        >
                          <TableCell className="font-medium">
                            {lead.leadId}
                            {lead.isDuplicate && (
                              <Badge variant="destructive" className="ml-2 text-xs animate-pulse">
                                DUPLICATE
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="font-semibold text-gray-900">{lead.name}</div>
                          </TableCell>
                          <TableCell>
                            <div className="text-gray-600">{lead.company || '-'}</div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Phone className="h-3 w-3 text-gray-400" />
                                <span className="text-sm">{lead.phone}</span>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => makePhoneCall(lead.phone)}
                                  className="h-6 w-6 p-0 hover:bg-green-100"
                                >
                                  <PhoneCall className="h-3 w-3 text-green-600" />
                                </Button>
                              </div>
                              {lead.email && (
                                <div className="flex items-center gap-2">
                                  <Mail className="h-3 w-3 text-gray-400" />
                                  <span className="text-sm text-gray-600">{lead.email}</span>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => sendEmail(lead.email)}
                                    className="h-6 w-6 p-0 hover:bg-blue-100"
                                  >
                                    <MailIcon className="h-3 w-3 text-blue-600" />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            {lead.city && (
                              <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3 text-gray-400" />
                                <span className="text-sm">{lead.city}</span>
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-gray-100 text-gray-800">
                              {lead.source}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Select value={lead.status} onValueChange={(value) => updateLeadStatus(lead.id, value)}>
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="NEW">New</SelectItem>
                                <SelectItem value="CONTACTED">Contacted</SelectItem>
                                <SelectItem value="QUALIFIED">Qualified</SelectItem>
                                <SelectItem value="QUOTATION_SENT">Quotation Sent</SelectItem>
                                <SelectItem value="NEGOTIATION">Negotiation</SelectItem>
                                <SelectItem value="CLOSED_WON">Closed Won</SelectItem>
                                <SelectItem value="CLOSED_LOST">Closed Lost</SelectItem>
                                <SelectItem value="DISQUALIFIED">Disqualified</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Badge className={getPriorityColor(lead.priority)}>
                              {lead.priority}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm text-gray-600">{lead.assignedTo || '-'}</div>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => {
                                  setSelectedLead(lead)
                                  setShowLeadDetails(true)
                                }}
                                className="hover:bg-blue-50"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => sendWhatsAppMessage(lead)}
                                className="hover:bg-green-50 border-green-500 text-green-600"
                              >
                                <MessageCircle className="h-4 w-4" />
                              </Button>
                              
                              <Button 
                                variant="outline" 
                                size="sm"
                                className="hover:bg-purple-50"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Lead Details Dialog */}
            <Dialog open={showLeadDetails} onOpenChange={setShowLeadDetails}>
              <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Lead Details - {selectedLead?.leadId}</DialogTitle>
                  <DialogDescription>
                    Complete information and actions for this lead
                  </DialogDescription>
                </DialogHeader>
                {selectedLead && <LeadDetailsForm lead={selectedLead} />}
              </DialogContent>
            </Dialog>
          </TabsContent>

          <TabsContent value="add-lead">
            <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-lg">
                <CardTitle>Add New Lead</CardTitle>
                <CardDescription>
                  Enter lead information to add to the centralized lead bank
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AddLeadForm />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="duplicates">
            <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-t-lg">
                <CardTitle>Duplicate Leads Management</CardTitle>
                <CardDescription>
                  Review and manage potential duplicate leads
                </CardDescription>
              </CardHeader>
              <CardContent>
                <DuplicateLeadsManagement leads={leads.filter(l => l.isDuplicate)} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg">
                <CardTitle>Notifications</CardTitle>
                <CardDescription>
                  System notifications and alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <NotificationsPanel />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function AddLeadForm({ onClose }: { onClose?: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    source: '',
    requirement: '',
    productCategory: '',
    priority: 'MEDIUM',
    notes: '',
    leadType: 'SINGLE_PURCHASE', // New field for lead classification
    // Dealership specific fields
    panCard: null as File,
    gstCertificate: null as File,
    aadhaarCard: null as File,
    sitePhotos: [] as File[],
    businessDocuments: [] as File[]
  })

  const [showDealershipFields, setShowDealershipFields] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      // Prepare form data based on lead type
      const submissionData = {
        ...formData,
        leadType: formData.leadType,
        // Only include dealership documents if it's a dealership lead
        ...(formData.leadType === 'DEALERSHIP' && {
          panCard: formData.panCard?.name || null,
          gstCertificate: formData.gstCertificate?.name || null,
          aadhaarCard: formData.aadhaarCard?.name || null,
          sitePhotos: formData.sitePhotos.map(f => f.name),
          businessDocuments: formData.businessDocuments.map(f => f.name)
        })
      }

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      })

      if (response.ok) {
        const result = await response.json()
        console.log('Lead created successfully:', result.lead)
        
        // Show success message based on lead type
        const leadTypeText = formData.leadType === 'DEALERSHIP' ? 'Dealership' : 'Single Purchase'
        alert(`${leadTypeText} Lead ${result.lead.leadId} created successfully!${result.lead.isDuplicate ? ' (Duplicate detected)' : ''}`)
        
        // Reset form and close dialog
        setFormData({
          name: '',
          company: '',
          phone: '',
          email: '',
          address: '',
          city: '',
          state: '',
          pincode: '',
          source: '',
          requirement: '',
          productCategory: '',
          priority: 'MEDIUM',
          notes: '',
          leadType: 'SINGLE_PURCHASE',
          panCard: null as File,
          gstCertificate: null as File,
          aadhaarCard: null as File,
          sitePhotos: [] as File[],
          businessDocuments: [] as File[]
        })
        setShowDealershipFields(false)
        if (onClose) onClose()
        
        // Refresh leads list
        window.location.reload()
      } else {
        const error = await response.json()
        alert(`Error creating lead: ${error.error}`)
      }
    } catch (error) {
      console.error('Error submitting lead:', error)
      alert('Error creating lead. Please try again.')
    }
  }

  const handleLeadTypeChange = (leadType: string) => {
    setFormData({...formData, leadType})
    setShowDealershipFields(leadType === 'DEALERSHIP')
  }

  const handleFileUpload = (field: string, files: FileList | null) => {
    if (files && files.length > 0) {
      setFormData({...formData, [field]: files[0]})
    }
  }

  const handleMultipleFileUpload = (field: string, files: FileList | null) => {
    if (files && files.length > 0) {
      setFormData({...formData, [field]: Array.from(files)})
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            value={formData.company}
            onChange={(e) => setFormData({...formData, company: e.target.value})}
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            required
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
        <div>
          <Label htmlFor="source">Source *</Label>
          <Select value={formData.source} onValueChange={(value) => setFormData({...formData, source: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="INDIAMART">IndiaMART</SelectItem>
              <SelectItem value="WEBSITE">Website</SelectItem>
              <SelectItem value="FACEBOOK">Facebook</SelectItem>
              <SelectItem value="CUSTOMER_CARE">Customer Care</SelectItem>
              <SelectItem value="SOCIAL_MEDIA">Social Media</SelectItem>
              <SelectItem value="FIELD_VISIT">Field Visit</SelectItem>
              <SelectItem value="REFERRAL">Referral</SelectItem>
              <SelectItem value="OTHER">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="priority">Priority</Label>
          <Select value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="LOW">Low</SelectItem>
              <SelectItem value="MEDIUM">Medium</SelectItem>
              <SelectItem value="HIGH">High</SelectItem>
              <SelectItem value="URGENT">Urgent</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            value={formData.city}
            onChange={(e) => setFormData({...formData, city: e.target.value})}
          />
        </div>
        <div>
          <Label htmlFor="state">State</Label>
          <Input
            id="state"
            value={formData.state}
            onChange={(e) => setFormData({...formData, state: e.target.value})}
          />
        </div>
        <div>
          <Label htmlFor="pincode">Pincode</Label>
          <Input
            id="pincode"
            value={formData.pincode}
            onChange={(e) => setFormData({...formData, pincode: e.target.value})}
          />
        </div>
        <div>
          <Label htmlFor="productCategory">Product Category</Label>
          <Input
            id="productCategory"
            value={formData.productCategory}
            onChange={(e) => setFormData({...formData, productCategory: e.target.value})}
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          value={formData.address}
          onChange={(e) => setFormData({...formData, address: e.target.value})}
        />
      </div>

      <div>
        <Label htmlFor="requirement">Requirement</Label>
        <Textarea
          id="requirement"
          value={formData.requirement}
          onChange={(e) => setFormData({...formData, requirement: e.target.value})}
          rows={3}
        />
      </div>

      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({...formData, notes: e.target.value})}
          rows={2}
        />
      </div>

      <div className="flex gap-2">
        <Button type="submit" className="bg-gradient-to-r from-blue-600 to-purple-600">
          Add Lead
        </Button>
        {onClose && (
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}

function LeadDetailsForm({ lead }: { lead: Lead }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label>Lead ID</Label>
          <p className="font-semibold text-blue-600">{lead.leadId}</p>
        </div>
        <div>
          <Label>Name</Label>
          <p className="font-semibold">{lead.name}</p>
        </div>
        <div>
          <Label>Company</Label>
          <p className="font-semibold">{lead.company || '-'}</p>
        </div>
        <div>
          <Label>Phone</Label>
          <div className="flex items-center gap-2">
            <p className="font-semibold">{lead.phone}</p>
            <Button size="sm" variant="outline" onClick={() => window.open(`tel:${lead.phone}`, '_self')}>
              <PhoneCall className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div>
          <Label>Email</Label>
          <div className="flex items-center gap-2">
            <p className="font-semibold">{lead.email || '-'}</p>
            {lead.email && (
              <Button size="sm" variant="outline" onClick={() => window.open(`mailto:${lead.email}`, '_blank')}>
                <Mail className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        <div>
          <Label>City</Label>
          <p className="font-semibold">{lead.city || '-'}</p>
        </div>
        <div>
          <Label>Source</Label>
          <p className="font-semibold">{lead.source}</p>
        </div>
        <div>
          <Label>Status</Label>
          <p className="font-semibold">{lead.status.replace('_', ' ')}</p>
        </div>
        <div>
          <Label>Priority</Label>
          <p className="font-semibold">{lead.priority}</p>
        </div>
        <div>
          <Label>Assigned To</Label>
          <p className="font-semibold">{lead.assignedTo || '-'}</p>
        </div>
      </div>

      <div>
        <Label>Requirement</Label>
        <p className="bg-gray-50 p-3 rounded">{lead.requirement || '-'}</p>
      </div>

      <div>
        <Label>Budget</Label>
        <p className="font-semibold">₹{lead.budget?.toLocaleString() || '-'}</p>
      </div>

      <div className="flex gap-2">
        <Button className="bg-green-600 hover:bg-green-700">
          <MessageCircle className="h-4 w-4 mr-2" />
          Send WhatsApp
        </Button>
        <Button variant="outline">
          <Edit className="h-4 w-4 mr-2" />
          Edit Lead
        </Button>
        <Button variant="outline">
          <Calendar className="h-4 w-4 mr-2" />
          Schedule Follow-up
        </Button>
      </div>
    </div>
  )
}

function DuplicateLeadsManagement({ leads }: { leads: Lead[] }) {
  return (
    <div className="space-y-4">
      {leads.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No duplicate leads found</p>
      ) : (
        <div className="space-y-4">
          {leads.map((lead) => (
            <Card key={lead.id} className="border-red-200 bg-red-50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-red-800">{lead.name}</h4>
                    <p className="text-sm text-red-600">{lead.company} • {lead.phone}</p>
                    <p className="text-xs text-red-500">Duplicate of: {lead.duplicateOfId}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

function NotificationsPanel() {
  const notifications = [
    {
      id: '1',
      title: 'New Lead Assigned',
      message: 'Lead L-0006 - John Doe has been assigned to you',
      time: '2 minutes ago',
      type: 'info'
    },
    {
      id: '2',
      title: 'Follow-up Reminder',
      message: 'Follow-up scheduled for Rahul Sharma at 3:00 PM',
      time: '1 hour ago',
      type: 'reminder'
    },
    {
      id: '3',
      title: 'Site Visit Approval',
      message: 'Site visit SV-0001 requires your approval',
      time: '3 hours ago',
      type: 'warning'
    }
  ]

  return (
    <div className="space-y-4">
      {notifications.map((notification) => (
        <Card key={notification.id} className="border-l-4 border-l-blue-500">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold">{notification.title}</h4>
                <p className="text-sm text-gray-600">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
              </div>
              <Badge variant={notification.type === 'warning' ? 'destructive' : 'secondary'}>
                {notification.type}
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}