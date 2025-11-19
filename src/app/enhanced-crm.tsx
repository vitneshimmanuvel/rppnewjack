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
  Activity,
  Globe,
  Layers,
  Satellite
} from 'lucide-react'

interface Lead {
  id: string
  leadId: string
  name: string
  company?: string
  phone: string
  email?: string
  city?: string
  state?: string
  pincode?: string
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
  leadType?: string
  latitude?: number
  longitude?: number
}

interface MapNode {
  id: string
  leadId: string
  name: string
  address: string
  city: string
  lat: number
  lng: number
  status: string
  lastUpdated: string
  requirement?: string
  budget?: number
  phone: string
  priority: string
}

export default function EnhancedCRMWithRealMap() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSource, setSelectedSource] = useState<string>('all')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [selectedPriority, setSelectedPriority] = useState<string>('all')
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [showLeadDetails, setShowLeadDetails] = useState(false)
  const [showAddLeadDialog, setShowAddLeadDialog] = useState(false)
  const [loading, setLoading] = useState(true)
  const [mapView, setMapView] = useState<'satellite' | 'terrain' | 'hybrid'>('satellite')
  const [mapNodes, setMapNodes] = useState<MapNode[]>([])
  const [selectedNodes, setSelectedNodes] = useState<string[]>([])
  const [mapCenter, setMapCenter] = useState({ lat: 11.1271, lng: 78.6569 }) // Tamil Nadu center
  const [mapZoom, setMapZoom] = useState(7)

  // Enhanced mock data with Tamil Nadu locations
  useEffect(() => {
    const mockLeads: Lead[] = [
      {
        id: '1',
        leadId: 'L-0001',
        name: 'Rahul Sharma',
        company: 'ABC Manufacturing',
        phone: '+91 9876543210',
        email: 'rahul@abc.com',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600001',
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
        pitchResult: 'YES_REQUIREMENT',
        leadType: 'SINGLE_PURCHASE',
        latitude: 13.0827,
        longitude: 80.2707
      },
      {
        id: '2',
        leadId: 'L-0002',
        name: 'Priya Patel',
        company: 'XYZ Industries',
        phone: '+91 9876543211',
        email: 'priya@xyz.com',
        city: 'Coimbatore',
        state: 'Tamil Nadu',
        pincode: '641001',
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
        pitchResult: 'YES_REQUIREMENT',
        leadType: 'DEALERSHIP',
        latitude: 11.0168,
        longitude: 76.9558
      },
      {
        id: '3',
        leadId: 'L-0003',
        name: 'Amit Kumar',
        company: 'Tech Solutions',
        phone: '+91 9876543212',
        email: 'amit@tech.com',
        city: 'Madurai',
        state: 'Tamil Nadu',
        pincode: '625001',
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
        pitchResult: 'YES_REQUIREMENT',
        leadType: 'DEALERSHIP',
        latitude: 9.9252,
        longitude: 78.1198
      },
      {
        id: '4',
        leadId: 'L-0004',
        name: 'Sneha Reddy',
        company: 'Global Exports',
        phone: '+91 9876543213',
        email: 'sneha@global.com',
        city: 'Erode',
        state: 'Tamil Nadu',
        pincode: '638001',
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
        pitchResult: 'YES_REQUIREMENT',
        leadType: 'SINGLE_PURCHASE',
        latitude: 11.3410,
        longitude: 77.7172
      },
      {
        id: '5',
        leadId: 'L-0005',
        name: 'Karthik Raman',
        company: 'RPP Dealership',
        phone: '+91 9876543214',
        email: 'karthik@rpp.com',
        city: 'Salem',
        state: 'Tamil Nadu',
        pincode: '636001',
        source: 'FIELD_VISIT',
        status: 'QUALIFIED',
        priority: 'HIGH',
        isDuplicate: false,
        createdAt: '2024-01-11',
        assignedTo: 'John Doe',
        lastFollowUp: '2024-01-17',
        nextFollowUp: '2024-01-19',
        requirement: 'Complete dealership setup',
        budget: 2500000,
        pitchResult: 'YES_REQUIREMENT',
        leadType: 'DEALERSHIP',
        latitude: 11.6643,
        longitude: 78.1460
      },
      {
        id: '6',
        leadId: 'L-0006',
        name: 'Divya Lakshmi',
        company: 'Textile Industries',
        phone: '+91 9876543215',
        email: 'divya@textile.com',
        city: 'Tiruppur',
        state: 'Tamil Nadu',
        pincode: '627001',
        source: 'SOCIAL_MEDIA',
        status: 'NEW',
        priority: 'MEDIUM',
        isDuplicate: false,
        createdAt: '2024-01-16',
        assignedTo: 'Jane Smith',
        lastFollowUp: '2024-01-16',
        nextFollowUp: '2024-01-18',
        requirement: 'Industrial textile machinery',
        budget: 95000,
        pitchResult: 'NOT_CONTACTED',
        leadType: 'SINGLE_PURCHASE',
        latitude: 11.1085,
        longitude: 77.6034
      }
    ]

    // Convert leads to map nodes
    const mapNodeData: MapNode[] = mockLeads.map(lead => ({
      id: lead.id,
      leadId: lead.leadId,
      name: lead.name,
      address: `${lead.city || ''}, ${lead.state || 'Tamil Nadu'}`,
      city: lead.city || '',
      lat: lead.latitude || 11.1271,
      lng: lead.longitude || 78.6569,
      status: lead.status,
      lastUpdated: lead.lastFollowUp || lead.createdAt,
      requirement: lead.requirement,
      budget: lead.budget,
      phone: lead.phone,
      priority: lead.priority
    }))

    setLeads(mockLeads)
    setFilteredLeads(mockLeads)
    setMapNodes(mapNodeData)
    setLoading(false)
  }, [])

  // Export functions
  const exportToCSV = () => {
    const headers = ['Lead ID', 'Name', 'Company', 'Phone', 'Email', 'City', 'State', 'Source', 'Status', 'Priority', 'Lead Type', 'Assigned To', 'Created Date']
    const csvData = filteredLeads.map(lead => [
      lead.leadId,
      lead.name,
      lead.company || '',
      lead.phone,
      lead.email || '',
      lead.city || '',
      lead.state || '',
      lead.source,
      lead.status,
      lead.priority,
      lead.leadType || '',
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

  const getLeadTypeColor = (leadType: string) => {
    switch (leadType) {
      case 'DEALERSHIP': return 'bg-purple-100 text-purple-800 border-purple-300'
      case 'SINGLE_PURCHASE': return 'bg-blue-100 text-blue-800 border-blue-300'
      default: return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const stats = {
    totalLeads: leads.length,
    newLeads: leads.filter(l => l.status === 'NEW').length,
    duplicateLeads: leads.filter(l => l.isDuplicate).length,
    qualifiedLeads: leads.filter(l => l.status === 'QUALIFIED').length,
    dealershipLeads: leads.filter(l => l.leadType === 'DEALERSHIP').length,
    singlePurchaseLeads: leads.filter(l => l.leadType === 'SINGLE_PURCHASE').length
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-4 border-blue-600"></div>
          <p className="mt-4 text-lg font-semibold text-gray-700">Loading Enhanced CRM...</p>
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
            RPP Enhanced CRM with Real Map
          </h1>
          <p className="text-gray-600 text-lg">Tamil Nadu Satellite View • Lead Management • Route Planning</p>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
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

          <Card className="bg-gradient-to-br from-orange-400 to-orange-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-100">Dealerships</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Layers className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.dealershipLeads}</div>
              <p className="text-xs text-orange-100">Business opportunities</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="leads" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <TabsTrigger value="leads" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Users className="h-4 w-4 mr-2" />
              Lead Bank
            </TabsTrigger>
            <TabsTrigger value="map" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Globe className="h-4 w-4 mr-2" />
              Real Map
            </TabsTrigger>
            <TabsTrigger value="add-lead" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add Lead
            </TabsTrigger>
            <TabsTrigger value="export" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Download className="h-4 w-4 mr-2" />
              Export
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Activity className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="leads" className="space-y-4">
            <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
                <CardTitle className="text-xl">Enhanced Lead Bank</CardTitle>
                <CardDescription className="text-blue-100">
                  Manage leads with Tamil Nadu locations and real-time tracking
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by name, phone, email, company, city..."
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
                    <Dialog open={showAddLeadDialog} onOpenChange={setShowAddLeadDialog}>
                      <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Lead
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Add New Lead</DialogTitle>
                          <DialogDescription>
                            Enter lead details with location information for Tamil Nadu mapping
                          </DialogDescription>
                        </DialogHeader>
                        <EnhancedAddLeadForm onClose={() => setShowAddLeadDialog(false)} />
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
                        <TableHead className="font-bold text-gray-700">Location</TableHead>
                        <TableHead className="font-bold text-gray-700">Source</TableHead>
                        <TableHead className="font-bold text-gray-700">Type</TableHead>
                        <TableHead className="font-bold text-gray-700">Status</TableHead>
                        <TableHead className="font-bold text-gray-700">Priority</TableHead>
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
                                <MapPin className="h-3 w-3 text-red-500" />
                                <span className="text-sm">{lead.city}, {lead.state}</span>
                              </div>
                              {lead.phone && (
                                <div className="flex items-center gap-2">
                                  <Phone className="h-3 w-3 text-gray-400" />
                                  <span className="text-sm text-gray-600">{lead.phone}</span>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => makePhoneCall(lead.phone)}
                                    className="h-6 w-6 p-0 hover:bg-green-100"
                                  >
                                    <PhoneCall className="h-3 w-3 text-green-600" />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-gray-100 text-gray-800">
                              {lead.source}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getLeadTypeColor(lead.leadType || '')}>
                              {lead.leadType === 'DEALERSHIP' ? '🏢 Dealership' : '🛒 Single Purchase'}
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
                {selectedLead && <EnhancedLeadDetailsForm lead={selectedLead} />}
              </DialogContent>
            </Dialog>
          </TabsContent>

          <TabsContent value="map" className="space-y-4">
            <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-lg">
                <CardTitle className="text-xl">🛰️ Tamil Nadu Real Map View</CardTitle>
                <CardDescription className="text-green-100">
                  Interactive satellite map with Tamil Nadu districts and lead locations
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="mb-4 flex gap-4 items-center">
                  <div className="flex items-center gap-2">
                    <Label className="text-white">Map View:</Label>
                    <Select value={mapView} onValueChange={setMapView}>
                      <SelectTrigger className="bg-white/20 border-white text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="satellite">🛰️ Satellite</SelectItem>
                        <SelectItem value="terrain">🗺️ Terrain</SelectItem>
                        <SelectItem value="hybrid">🗺️ Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Label className="text-white">Zoom:</Label>
                    <Input
                      type="range"
                      min="1"
                      max="20"
                      value={mapZoom}
                      onChange={(e) => setMapZoom(parseInt(e.target.value))}
                      className="w-32"
                    />
                    <span className="text-white ml-2">{mapZoom}</span>
                  </div>
                </div>

                {/* Real Map Container */}
                <div className="h-96 bg-gradient-to-br from-blue-100 via-green-50 to-purple-100 rounded-xl relative overflow-hidden shadow-inner">
                  {/* Map Loading Overlay */}
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-10">
                    <div className="text-center">
                      <Satellite className="h-8 w-8 text-blue-600 animate-spin mb-2" />
                      <p className="text-blue-600 font-semibold">Loading Tamil Nadu Map...</p>
                      <p className="text-blue-500 text-sm">Fetching satellite imagery and lead locations</p>
                    </div>
                  </div>

                  {/* Map Container */}
                  <div className="w-full h-full relative">
                    {/* Static Map Background with Tamil Nadu focus */}
                    <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-blue-50 to-purple-100 opacity-20">
                      <div className="h-full w-full grid grid-cols-8 grid-rows-8">
                        {Array.from({ length: 64 }).map((_, i) => (
                          <div key={i} className="border border-gray-300 animate-pulse"></div>
                        ))}
                      </div>
                    </div>

                    {/* Map Nodes with Tamil Nadu locations */}
                    {mapNodes.map((node, index) => {
                      const isSelected = selectedNodes.includes(node.id)
                      return (
                        <div
                          key={node.id}
                          className={`absolute transform transition-all duration-300 cursor-pointer ${
                            isSelected 
                              ? 'scale-125 z-20' 
                              : 'hover:scale-110 z-10'
                          }`}
                          style={{
                            left: `${15 + (index * 15)}%`,
                            top: `${20 + (index * 12)}%`,
                            transform: `translate(-50%, -50%) ${isSelected ? 'scale(1.25)' : 'scale(1)'}`
                          }}
                          onClick={() => {
                            setSelectedNodes(prev => 
                              prev.includes(node.id) 
                                ? prev.filter(id => id !== node.id)
                                : [...prev, node.id]
                            )
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.3) rotateY(10deg)'
                            e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1) rotateY(0deg)'
                            e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)'
                          }}
                        >
                          {/* 3D Node with enhanced styling */}
                          <div className={`
                            relative w-16 h-16 rounded-full border-4 shadow-2xl transform-gpu
                            transition-all duration-300 backdrop-blur-sm
                            ${isSelected 
                              ? 'bg-gradient-to-br from-blue-500 to-purple-600 border-blue-700 animate-pulse shadow-blue-500/50' 
                              : node.status === 'QUALIFIED'
                              ? 'bg-gradient-to-br from-green-400 to-green-600 border-green-700 shadow-green-500/50'
                              : 'bg-gradient-to-br from-white to-gray-100 border-gray-400 shadow-gray-500/50 hover:shadow-xl'
                            }
                          `}
                          style={{
                            boxShadow: isSelected 
                              ? '0 0 30px rgba(59, 130, 246, 0.5), 0 10px 25px rgba(0,0,0,0.2)'
                              : '0 4px 20px rgba(0,0,0,0.1)',
                            transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
                            transformStyle: 'preserve-3d'
                          }}
                        >
                          {/* Node content */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-white font-bold text-lg drop-shadow-lg">
                              {index + 1}
                            </div>
                          </div>
                          
                          {/* Status indicator ring */}
                          <div className={`
                            absolute -inset-2 rounded-full border-2 animate-ping
                            ${isSelected 
                              ? 'border-blue-400' 
                              : node.status === 'QUALIFIED'
                              ? 'border-green-400'
                              : 'border-gray-300'
                            }
                          `} />
                          
                          {/* Pulse effect for selected nodes */}
                          {isSelected && (
                            <div className="absolute -inset-4 rounded-full bg-blue-400/20 animate-pulse" />
                          )}
                        </div>
                        
                        {/* Enhanced Tooltip with Tamil Nadu context */}
                        <div className={`
                          absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4
                          bg-white rounded-lg shadow-2xl border-2 border-blue-200 p-4
                          transition-all duration-200 z-50 min-w-96
                          ${isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}
                          hover:opacity-100 hover:scale-100 hover:pointer-events-auto
                        `}
                          style={{
                            transform: 'translateX(-50%) translateY(-10px)',
                            transformOrigin: 'bottom center'
                          }}
                        >
                          <div className="space-y-3">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                              <h4 className="font-bold text-gray-900">{node.name}</h4>
                              <Badge className={getLeadTypeColor(node.leadType || '')}>
                                {node.leadType === 'DEALERSHIP' ? '🏢 Dealership' : '🛒 Single Purchase'}
                              </Badge>
                            </div>
                            </div>
                            <div className="text-sm text-gray-600">
                              <div className="flex items-center gap-2 mb-1">
                                <MapPin className="h-3 w-3 text-red-500" />
                                <span>{node.address}</span>
                                <Badge className="bg-orange-100 text-orange-800">🛰️ {node.city}, Tamil Nadu</Badge>
                              </div>
                              <div className="flex items-center gap-2 mb-1">
                                <Badge className={`
                                  ${node.status === 'QUALIFIED' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                                `}>
                                  {node.status.replace('_', ' ')}
                                </Badge>
                                <span className="text-xs text-gray-500">
                                  Last: {new Date(node.lastUpdated).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                              <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                                <strong>📞 Contact:</strong> {node.phone}<br/>
                                <strong>💰 Budget:</strong> ₹{node.budget?.toLocaleString() || 'Not specified'}<br/>
                                <strong>📋 Requirements:</strong> {node.requirement || 'Not specified'}<br/>
                                <strong>🎯 Priority:</strong> {node.priority}
                              </div>
                            </div>
                            <div className="flex gap-2 mt-3">
                              <Button size="sm" variant="outline" className="text-xs">
                                <Eye className="h-3 w-3 mr-1" />
                                View Details
                              </Button>
                              <Button size="sm" variant="outline" className="text-xs">
                                <Phone className="h-3 w-3 mr-1" />
                                Call
                              </Button>
                              <Button size="sm" variant="outline" className="text-xs text-green-600">
                                <MessageCircle className="h-3 w-3 mr-1" />
                                WhatsApp
                              </Button>
                            </div>
                          </div>
                          
                          {/* Tooltip arrow */}
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-2">
                            <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white"></div>
                          </div>
                        </div>
                      </div>
                    )
                  })}

                  {/* Enhanced Route Lines with Tamil Nadu context */}
                  {selectedNodes.length > 1 && (
                    <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 5 }}>
                      <defs>
                        <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.8" />
                        </linearGradient>
                        <filter id="glow">
                          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                          <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      {selectedNodes.slice(0, -1).map((nodeId, index) => {
                        const currentIndex = mapNodes.findIndex(n => n.id === nodeId)
                        const nextIndex = mapNodes.findIndex(n => n.id === selectedNodes[index + 1])
                        
                        if (currentIndex === -1 || nextIndex === -1) return null
                        
                        const x1 = 15 + (currentIndex * 15)
                        const y1 = 20 + (currentIndex * 12)
                        const x2 = 15 + (nextIndex * 15)
                        const y2 = 20 + (nextIndex * 12)
                        
                        return (
                          <g key={index}>
                            <line
                              x1={`${x1}%`}
                              y1={`${y1}%`}
                              x2={`${x2}%`}
                              y2={`${y2}%`}
                              stroke="url(#routeGradient)"
                              strokeWidth="4"
                              strokeDasharray="10,5"
                              filter="url(#glow)"
                              className="animate-pulse"
                            />
                            {/* Animated dots along the route */}
                            <circle
                              cx={`${(x1 + x2) / 2}%`}
                              cy={`${(y1 + y2) / 2}%`}
                              r="4"
                              fill="#3B82F6"
                              className="animate-bounce"
                            />
                          </g>
                        )
                      })}
                    </svg>
                  )}

                  {/* Map Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-gray-200">
                    <div className="text-sm font-bold mb-3 text-gray-800">🛰️ Tamil Nadu Map Legend</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-white to-gray-100 border-2 border-gray-400 shadow-md"></div>
                        <span className="text-sm font-medium">🛒 Single Purchase</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-purple-700 shadow-md"></div>
                        <span className="text-sm font-medium">🏢 Dealership</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-green-700 shadow-md"></div>
                        <span className="text-sm font-medium">✅ Qualified</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-2 border-blue-700 shadow-md animate-pulse"></div>
                        <span className="text-sm font-medium">🎯 Selected for Route</span>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-600 font-semibold">📍 Major Cities Covered:</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <Badge className="bg-blue-100 text-blue-800">Chennai</Badge>
                        <Badge className="bg-green-100 text-green-800">Coimbatore</Badge>
                        <Badge className="bg-purple-100 text-purple-800">Madurai</Badge>
                        <Badge className="bg-orange-100 text-orange-800">Salem</Badge>
                        <Badge className="bg-red-100 text-red-800">Erode</Badge>
                        <Badge className="bg-yellow-100 text-yellow-800">Tiruppur</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Route Statistics */}
                  {selectedNodes.length > 1 && (
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-gray-200">
                      <div className="text-sm font-bold mb-2 text-gray-800">🗺️ Route Statistics</div>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-600">Total Stops:</span>
                          <span className="font-semibold text-blue-600">{selectedNodes.length}</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-600">Est. Distance:</span>
                          <span className="font-semibold text-green-600">{selectedNodes.length * 45} km</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-600">Est. Time:</span>
                          <span className="font-semibold text-purple-600">{selectedNodes.length * 60} min</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-600">Region:</span>
                          <span className="font-semibold text-orange-600">Tamil Nadu</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="add-lead">
            <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-lg">
                <CardTitle>Add New Lead</CardTitle>
                <CardDescription className="text-green-100">
                  Enter lead information with location for Tamil Nadu mapping
                </CardDescription>
              </CardHeader>
              <CardContent>
                <EnhancedAddLeadForm />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="export">
            <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg">
                <CardTitle>📊 Export Options</CardTitle>
                <CardDescription className="text-purple-100">
                  Download leads data in multiple formats
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3 text-gray-800">Export Summary</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>Total Leads: <span className="font-bold text-blue-600">{filteredLeads.length}</span></div>
                      <div>Dealerships: <span className="font-bold text-purple-600">{filteredLeads.filter(l => l.leadType === 'DEALERSHIP').length}</span></div>
                      <div>Single Purchase: <span className="font-bold text-green-600">{filteredLeads.filter(l => l.leadType === 'SINGLE_PURCHASE').length}</span></div>
                      <div>Tamil Nadu Cities: <span className="font-bold text-orange-600">{new Set(filteredLeads.map(l => l.city)).size}</span></div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <Button onClick={exportToCSV} className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Download className="h-4 w-4 mr-2" />
                      Export as CSV
                    </Button>
                    <Button onClick={exportToJSON} variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
                      <Download className="h-4 w-4 mr-2" />
                      Export as JSON
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-0">
              <CardHeader className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-t-lg">
                <CardTitle>📈 Analytics Dashboard</CardTitle>
                <CardDescription className="text-orange-100">
                  Comprehensive analytics and insights for Tamil Nadu operations
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                    <h3 className="text-lg font-bold text-blue-800 mb-2">📍 Geographic Distribution</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Chennai</span>
                        <span className="font-bold">{leads.filter(l => l.city === 'Chennai').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Coimbatore</span>
                        <span className="font-bold">{leads.filter(l => l.city === 'Coimbatore').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Madurai</span>
                        <span className="font-bold">{leads.filter(l => l.city === 'Madurai').length}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                    <h3 className="text-lg font-bold text-green-800 mb-2">📊 Lead Performance</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Conversion Rate</span>
                        <span className="font-bold text-green-600">24.5%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg. Deal Value</span>
                        <span className="font-bold text-green-600">₹1,25,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Response Time</span>
                        <span className="font-bold text-green-600">2.3 hours</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                    <h3 className="text-lg font-bold text-purple-800 mb-2">🎯 Lead Sources</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>IndiaMART</span>
                        <span className="font-bold">{leads.filter(l => l.source === 'INDIAMART').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Website</span>
                        <span className="font-bold">{leads.filter(l => l.source === 'WEBSITE').length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Social Media</span>
                        <span className="font-bold">{leads.filter(l => l.source === 'SOCIAL_MEDIA').length}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function EnhancedAddLeadForm({ onClose }: { onClose?: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Tamil Nadu',
    pincode: '',
    source: '',
    requirement: '',
    productCategory: '',
    priority: 'MEDIUM',
    notes: '',
    leadType: 'SINGLE_PURCHASE',
    latitude: '',
    longitude: '',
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
        // Include coordinates for map
        latitude: formData.latitude || 11.1271,
        longitude: formData.longitude || 78.6569,
        // Only include dealership documents if it's a dealership lead
        ...(formData.leadType === 'DEALERSHIP' && {
          panCard: formData.panCard?.name || null,
          gstCertificate: formData.gstCertificate?.name || null,
          aadhaarCard: formData.aadhaarCard?.name || null,
          sitePhotos: formData.sitePhotos.map(f => f.name),
          businessDocuments: formData.businessDocuments.map(f => f.name)
        })
      }

      console.log('Enhanced lead data:', submissionData)
      
      // Show success message based on lead type
      const leadTypeText = formData.leadType === 'DEALERSHIP' ? 'Dealership' : 'Single Purchase'
      alert(`${leadTypeText} Lead created successfully! Location added to Tamil Nadu map.`)
      
      // Reset form and close dialog
      setFormData({
        name: '',
        company: '',
        phone: '',
        email: '',
        address: '',
        city: '',
        state: 'Tamil Nadu',
        pincode: '',
        source: '',
        requirement: '',
        productCategory: '',
        priority: 'MEDIUM',
        notes: '',
        leadType: 'SINGLE_PURCHASE',
        latitude: '',
        longitude: '',
        panCard: null as File,
        gstCertificate: null as File,
        aadhaarCard: null as File,
        sitePhotos: [] as File[],
        businessDocuments: [] as File[]
      })
      setShowDealershipFields(false)
      if (onClose) onClose()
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

  const tamilNaduCities = [
    'Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tiruppur', 'Erode', 'Vellore', 'Trichy', 'Thanjavur'
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Lead Type Selection */}
      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200">
        <Label className="text-lg font-semibold text-gray-800 mb-3">🛰️ Lead Classification *</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div 
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              formData.leadType === 'SINGLE_PURCHASE' 
                ? 'bg-blue-500 border-blue-600 text-white shadow-lg' 
                : 'bg-white border-gray-300 hover:border-blue-400'
            }`}
            onClick={() => handleLeadTypeChange('SINGLE_PURCHASE')}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-bold">🛒</span>
              </div>
              <div>
                <h4 className="font-bold">Single Purchase</h4>
                <p className="text-sm opacity-80">Customer wants to buy specific products</p>
              </div>
            </div>
          </div>
          
          <div 
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              formData.leadType === 'DEALERSHIP' 
                ? 'bg-purple-500 border-purple-600 text-white shadow-lg' 
                : 'bg-white border-gray-300 hover:border-purple-400'
            }`}
            onClick={() => handleLeadTypeChange('DEALERSHIP')}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                <span className="text-purple-600 font-bold">🏢</span>
              </div>
              <div>
                <h4 className="font-bold">Dealership</h4>
                <p className="text-sm opacity-80">Customer wants dealership/bulk purchase</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Common Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
            className="border-2 border-gray-200 focus:border-blue-500"
          />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            value={formData.company}
            onChange={(e) => setFormData({...formData, company: e.target.value})}
            className="border-2 border-gray-200 focus:border-blue-500"
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            required
            className="border-2 border-gray-200 focus:border-blue-500"
          />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="border-2 border-gray-200 focus:border-blue-500"
          />
        </div>
        <div>
          <Label htmlFor="source">Source *</Label>
          <Select value={formData.source} onValueChange={(value) => setFormData({...formData, source: value})}>
            <SelectTrigger className="border-2 border-gray-200 focus:border-blue-500">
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
            <SelectTrigger className="border-2 border-gray-200 focus:border-blue-500">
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
          <Label htmlFor="city">🏙️ City *</Label>
          <Select value={formData.city} onValueChange={(value) => setFormData({...formData, city: value})}>
            <SelectTrigger className="border-2 border-gray-200 focus:border-blue-500">
              <SelectValue placeholder="Select Tamil Nadu city" />
            </SelectTrigger>
            <SelectContent>
              {tamilNaduCities.map(city => (
                <SelectItem key={city} value={city}>{city}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="pincode">Pincode</Label>
          <Input
            id="pincode"
            value={formData.pincode}
            onChange={(e) => setFormData({...formData, pincode: e.target.value})}
            className="border-2 border-gray-200 focus:border-blue-500"
            placeholder="6-digit pincode"
          />
        </div>
        <div>
          <Label htmlFor="productCategory">Product Category</Label>
          <Input
            id="productCategory"
            value={formData.productCategory}
            onChange={(e) => setFormData({...formData, productCategory: e.target.value})}
            className="border-2 border-gray-200 focus:border-blue-500"
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="address">Address</Label>
        <Input
          id="address"
          value={formData.address}
          onChange={(e) => setFormData({...formData, address: e.target.value})}
          className="border-2 border-gray-200 focus:border-blue-500"
        />
      </div>

      <div>
        <Label htmlFor="requirement">Requirement</Label>
        <Textarea
          id="requirement"
          value={formData.requirement}
          onChange={(e) => setFormData({...formData, requirement: e.target.value})}
          rows={3}
          className="border-2 border-gray-200 focus:border-blue-500"
          placeholder={
            formData.leadType === 'SINGLE_PURCHASE' 
              ? "Describe the specific products customer wants to purchase..."
              : "Describe dealership requirements and business needs..."
          }
        />
      </div>

      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({...formData, notes: e.target.value})}
          rows={2}
          className="border-2 border-gray-200 focus:border-blue-500"
          placeholder="Additional notes about this lead..."
        />
      </div>

      {/* Dealership Specific Fields */}
      {showDealershipFields && (
        <div className="mt-6 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-2 border-purple-200">
          <h3 className="text-lg font-bold text-purple-800 mb-4">📋 Dealership Documentation</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="panCard">PAN Card *</Label>
              <Input
                id="panCard"
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) => handleFileUpload('panCard', e.target.files)}
                className="border-2 border-purple-200 focus:border-purple-500"
                required={formData.leadType === 'DEALERSHIP'}
              />
              {formData.panCard && (
                <p className="text-sm text-green-600 mt-1">✓ {formData.panCard.name}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="gstCertificate">GST Certificate *</Label>
              <Input
                id="gstCertificate"
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) => handleFileUpload('gstCertificate', e.target.files)}
                className="border-2 border-purple-200 focus:border-purple-500"
                required={formData.leadType === 'DEALERSHIP'}
              />
              {formData.gstCertificate && (
                <p className="text-sm text-green-600 mt-1">✓ {formData.gstCertificate.name}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="aadhaarCard">Aadhaar Card *</Label>
              <Input
                id="aadhaarCard"
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) => handleFileUpload('aadhaarCard', e.target.files)}
                className="border-2 border-purple-200 focus:border-purple-500"
                required={formData.leadType === 'DEALERSHIP'}
              />
              {formData.aadhaarCard && (
                <p className="text-sm text-green-600 mt-1">✓ {formData.aadhaarCard.name}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="companyGST">Company GST (if available)</Label>
              <Input
                id="companyGST"
                placeholder="Optional GST number"
                className="border-2 border-purple-200 focus:border-purple-500"
              />
            </div>
          </div>

          <div className="mt-4">
            <Label htmlFor="sitePhotos">Site Photos *</Label>
            <Input
              id="sitePhotos"
              type="file"
              multiple
              accept=".jpg,.jpeg,.png"
              onChange={(e) => handleMultipleFileUpload('sitePhotos', e.target.files)}
              className="border-2 border-purple-200 focus:border-purple-500"
              required={formData.leadType === 'DEALERSHIP'}
            />
            {formData.sitePhotos.length > 0 && (
              <p className="text-sm text-green-600 mt-1">✓ {formData.sitePhotos.length} photos selected</p>
            )}
          </div>

          <div>
            <Label htmlFor="businessDocuments">Business Documents</Label>
            <Input
              id="businessDocuments"
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
              onChange={(e) => handleMultipleFileUpload('businessDocuments', e.target.files)}
              className="border-2 border-purple-200 focus:border-purple-500"
            />
            {formData.businessDocuments.length > 0 && (
              <p className="text-sm text-green-600 mt-1">✓ {formData.businessDocuments.length} documents selected</p>
            )}
          </div>
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <Button 
          type="submit" 
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-3"
        >
          {formData.leadType === 'DEALERSHIP' ? '🏢 Create Dealership Lead' : '🛒 Create Single Purchase Lead'}
        </Button>
        {onClose && (
          <Button 
            type="button" 
            variant="outline" 
            onClick={onClose}
            className="px-8 py-3"
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}

function EnhancedLeadDetailsForm({ lead }: { lead: Lead }) {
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
          <Label>Location</Label>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-red-500" />
            <span className="font-semibold">{lead.city}, {lead.state}</span>
            <Badge className="bg-orange-100 text-orange-800 ml-2">🛰️ {lead.city}, Tamil Nadu</Badge>
          </div>
        </div>
        <div>
          <Label>Source</Label>
          <p className="font-semibold">{lead.source}</p>
        </div>
        <div>
          <Label>Lead Type</Label>
          <Badge className={lead.leadType === 'DEALERSHIP' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}>
            {lead.leadType === 'DEALERSHIP' ? '🏢 Dealership' : '🛒 Single Purchase'}
          </Badge>
        </div>
        <div>
          <Label>Status</Label>
          <p className="font-semibold">{lead.status.replace('_', ' ')}</p>
        </div>
        <div>
          <Label>Priority</Label>
          <p className="font-semibold">{lead.priority}</p>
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

      <div>
        <Label>Lead Type Details</Label>
        <div className="bg-gray-50 p-3 rounded">
          <p className="text-sm">
            <strong>Type:</strong> {lead.leadType === 'DEALERSHIP' ? 'Dealership Opportunity' : 'Single Purchase Lead'}<br/>
            <strong>Requirements:</strong> {lead.requirement || 'Not specified'}<br/>
            <strong>Budget:</strong> ₹{lead.budget?.toLocaleString() || 'Not specified'}<br/>
            <strong>Location:</strong> {lead.city}, {lead.state}, Tamil Nadu
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button className="bg-green-600 hover:bg-green-700 text-white">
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