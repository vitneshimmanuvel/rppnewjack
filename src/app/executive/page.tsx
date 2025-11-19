'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar, MapPin, Phone, Mail, Search, Plus, Users, TrendingUp, AlertCircle, Clock, CheckCircle, Navigation, Camera, FileText, Eye, MessageCircle } from 'lucide-react'

interface SiteVisit {
  id: string
  visitId: string
  lead: {
    id: string
    leadId: string
    name: string
    phone: string
    email?: string
    company?: string
    address?: string
    city?: string
  }
  executive: {
    id: string
    name: string
    email: string
  }
  visitDate: string
  requirement?: string
  budget?: number
  sitePhotos?: string
  clientNeeds?: string
  quotationAmount?: number
  proofDocuments?: string
  nextFollowUp?: string
  status: string
  notes?: string
  submittedForApproval: boolean
}

interface RouteNode {
  id: string
  leadId: string
  name: string
  address: string
  city: string
  lat: number
  lng: number
  status: string
  lastUpdated: string
}

export default function ExecutiveDashboard() {
  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>([])
  const [todayVisits, setTodayVisits] = useState<SiteVisit[]>([])
  const [routeNodes, setRouteNodes] = useState<RouteNode[]>([])
  const [selectedNodes, setSelectedNodes] = useState<string[]>([])
  const [showVisitDialog, setShowVisitDialog] = useState(false)
  const [showRouteDialog, setShowRouteDialog] = useState(false)
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockSiteVisits: SiteVisit[] = [
      {
        id: '1',
        visitId: 'SV-0001',
        lead: {
          id: '1',
          leadId: 'L-0001',
          name: 'Rahul Sharma',
          phone: '+91 9876543210',
          email: 'rahul@abc.com',
          company: 'ABC Manufacturing',
          address: '123 Industrial Area',
          city: 'Mumbai'
        },
        executive: {
          id: '1',
          name: 'John Doe',
          email: 'john@rpp.com'
        },
        visitDate: '2024-01-20T10:00:00Z',
        requirement: 'Industrial Pumps',
        budget: 50000,
        clientNeeds: 'High pressure water pumps for manufacturing unit',
        status: 'PLANNED',
        submittedForApproval: false
      },
      {
        id: '2',
        visitId: 'SV-0002',
        lead: {
          id: '2',
          leadId: 'L-0002',
          name: 'Priya Patel',
          phone: '+91 9876543211',
          email: 'priya@xyz.com',
          company: 'XYZ Industries',
          address: '456 Business Park',
          city: 'Delhi'
        },
        executive: {
          id: '1',
          name: 'John Doe',
          email: 'john@rpp.com'
        },
        visitDate: '2024-01-19T14:00:00Z',
        requirement: 'Chemical Pumps',
        budget: 75000,
        clientNeeds: 'Corrosion-resistant pumps for chemical processing',
        status: 'COMPLETED',
        submittedForApproval: true
      }
    ]

    const mockRouteNodes: RouteNode[] = [
      {
        id: '1',
        leadId: 'L-0001',
        name: 'Rahul Sharma',
        address: '123 Industrial Area',
        city: 'Mumbai',
        lat: 19.0760,
        lng: 72.8777,
        status: 'PLANNED',
        lastUpdated: '2024-01-20T09:00:00Z'
      },
      {
        id: '2',
        leadId: 'L-0002',
        name: 'Priya Patel',
        address: '456 Business Park',
        city: 'Delhi',
        lat: 28.6139,
        lng: 77.2090,
        status: 'COMPLETED',
        lastUpdated: '2024-01-19T16:00:00Z'
      },
      {
        id: '3',
        leadId: 'L-0003',
        name: 'Amit Kumar',
        address: '789 Tech Hub',
        city: 'Bangalore',
        lat: 12.9716,
        lng: 77.5946,
        status: 'PLANNED',
        lastUpdated: '2024-01-20T08:00:00Z'
      }
    ]

    setSiteVisits(mockSiteVisits)
    setTodayVisits(mockSiteVisits.filter(v => v.status === 'PLANNED'))
    setRouteNodes(mockRouteNodes)
    setLoading(false)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PLANNED': return 'bg-blue-100 text-blue-800'
      case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-800'
      case 'COMPLETED': return 'bg-green-100 text-green-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const stats = {
    todayVisits: todayVisits.length,
    completedVisits: siteVisits.filter(v => v.status === 'COMPLETED').length,
    pendingApprovals: siteVisits.filter(v => v.submittedForApproval).length,
    totalQuotations: siteVisits.reduce((sum, v) => sum + (v.quotationAmount || 0), 0)
  }

  const toggleNodeSelection = (nodeId: string) => {
    setSelectedNodes(prev => 
      prev.includes(nodeId) 
        ? prev.filter(id => id !== nodeId)
        : [...prev, nodeId]
    )
  }

  const createRoute = () => {
    if (selectedNodes.length < 2) {
      alert('Please select at least 2 nodes to create a route')
      return
    }
    
    console.log('Creating route with nodes:', selectedNodes)
    alert(`Route created with ${selectedNodes.length} stops`)
    setShowRouteDialog(false)
    setSelectedNodes([])
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-lg">Loading Executive Dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Marketing Executive Dashboard</h1>
          <p className="text-gray-600">Manage your site visits, routes, and client interactions</p>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-400 to-blue-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-100">Today's Visits</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.todayVisits}</div>
              <p className="text-xs text-blue-100">Scheduled for today</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-400 to-green-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-100">Completed Visits</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.completedVisits}</div>
              <p className="text-xs text-green-100">This month</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-400 to-orange-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-100">Pending Approvals</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Clock className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.pendingApprovals}</div>
              <p className="text-xs text-orange-100">Awaiting backend approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-400 to-purple-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-100">Total Quotations</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">₹{stats.totalQuotations.toLocaleString()}</div>
              <p className="text-xs text-purple-100">Total quotation value</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="visits" className="space-y-4">
          <TabsList>
            <TabsTrigger value="visits">Site Visits</TabsTrigger>
            <TabsTrigger value="route">Route Planning</TabsTrigger>
            <TabsTrigger value="add-visit">Add Visit</TabsTrigger>
          </TabsList>

          <TabsContent value="visits" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Site Visits Management</CardTitle>
                <CardDescription>
                  Track and manage your client site visits and quotations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Visit ID</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Visit Date</TableHead>
                        <TableHead>Requirement</TableHead>
                        <TableHead>Budget</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {siteVisits.map((visit) => (
                        <TableRow key={visit.id}>
                          <TableCell className="font-medium">{visit.visitId}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{visit.lead.name}</div>
                              <div className="text-sm text-gray-500">{visit.lead.company}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {visit.lead.phone}
                              </div>
                              {visit.lead.email && (
                                <div className="flex items-center gap-1 text-sm text-gray-500">
                                  <Mail className="h-3 w-3" />
                                  {visit.lead.email}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {visit.lead.city}
                            </div>
                          </TableCell>
                          <TableCell>
                            {new Date(visit.visitDate).toLocaleDateString()}
                          </TableCell>
                          <TableCell>{visit.requirement || '-'}</TableCell>
                          <TableCell>
                            {visit.budget ? `₹${visit.budget.toLocaleString()}` : '-'}
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(visit.status)}>
                              {visit.status.replace('_', ' ')}
                            </Badge>
                            {visit.submittedForApproval && (
                              <Badge variant="outline" className="ml-2 text-xs">
                                Awaiting Approval
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="route" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Interactive Route Map</CardTitle>
                <CardDescription>
                  Plan your daily route by selecting client nodes and connecting them
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    Selected {selectedNodes.length} nodes for route planning
                  </div>
                  <div className="space-x-2">
                    <Button 
                      variant="outline" 
                      onClick={() => setSelectedNodes([])}
                      disabled={selectedNodes.length === 0}
                    >
                      Clear Selection
                    </Button>
                    <Dialog open={showRouteDialog} onOpenChange={setShowRouteDialog}>
                      <DialogTrigger asChild>
                        <Button disabled={selectedNodes.length < 2}>
                          <Navigation className="h-4 w-4 mr-2" />
                          Create Route
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Create Route</DialogTitle>
                          <DialogDescription>
                            Create a route with {selectedNodes.length} selected stops
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="routeName">Route Name</Label>
                            <Input id="routeName" placeholder="e.g., Mumbai North Route" />
                          </div>
                          <div>
                            <Label htmlFor="routeDate">Route Date</Label>
                            <Input id="routeDate" type="date" />
                          </div>
                          <div className="flex justify-end space-x-2">
                            <Button variant="outline" onClick={() => setShowRouteDialog(false)}>
                              Cancel
                            </Button>
                            <Button onClick={createRoute}>
                              Create Route
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                              {/* Enhanced Interactive Map Area */}
                <div className="h-96 bg-gradient-to-br from-blue-100 via-green-50 to-purple-100 rounded-xl relative overflow-hidden shadow-inner">
                  {/* Animated Background */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="h-full w-full grid grid-cols-8 grid-rows-8">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <div key={i} className="border border-gray-300 animate-pulse"></div>
                      ))}
                    </div>
                  </div>

                  {/* Enhanced Route Nodes with 3D Effects */}
                  {routeNodes.map((node, index) => {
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
                          left: `${20 + (index * 20)}%`,
                          top: `${15 + (index * 15)}%`,
                          transform: `translate(-50%, -50%) ${isSelected ? 'scale(1.25)' : 'scale(1)'}`
                        }}
                        onClick={() => toggleNodeSelection(node.id)}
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
                            : node.status === 'COMPLETED'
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
                              : node.status === 'COMPLETED'
                              ? 'border-green-400'
                              : 'border-gray-300'
                            }
                          `} />
                          
                          {/* Pulse effect for selected nodes */}
                          {isSelected && (
                            <div className="absolute -inset-4 rounded-full bg-blue-400/20 animate-pulse" />
                          )}
                        </div>
                        
                        {/* Hover tooltip with enhanced details */}
                        <div className={`
                          absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4
                          bg-white rounded-lg shadow-2xl border-2 border-blue-200 p-4
                          transition-all duration-200 z-50 min-w-80
                          ${isSelected ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}
                          hover:opacity-100 hover:scale-100 hover:pointer-events-auto
                        `}
                          style={{
                            transform: 'translateX(-50%) translateY(-10px)',
                            transformOrigin: 'bottom center'
                          }}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                              <h4 className="font-bold text-gray-900">{node.name}</h4>
                            </div>
                            <div className="text-sm text-gray-600">
                              <div className="flex items-center gap-2 mb-1">
                                <MapPin className="h-3 w-3 text-red-500" />
                                <span>{node.address}, {node.city}</span>
                              </div>
                              <div className="flex items-center gap-2 mb-1">
                                <Badge className={`
                                  ${node.status === 'COMPLETED' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                                `}>
                                  {node.status.replace('_', ' ')}
                                </Badge>
                                <span className="text-xs text-gray-500">
                                  Last: {new Date(node.lastUpdated).toLocaleDateString()}
                                </span>
                              </div>
                              <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                                <strong>Lead ID:</strong> {node.leadId}<br/>
                                <strong>Requirements:</strong> Industrial pumps for manufacturing unit<br/>
                                <strong>Budget:</strong> ₹50,000<br/>
                                <strong>Contact:</strong> +91 9876543210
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

                  {/* Enhanced Route Lines with 3D effects */}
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
                        const currentIndex = routeNodes.findIndex(n => n.id === nodeId)
                        const nextIndex = routeNodes.findIndex(n => n.id === selectedNodes[index + 1])
                        
                        if (currentIndex === -1 || nextIndex === -1) return null
                        
                        const x1 = 20 + (currentIndex * 20)
                        const y1 = 15 + (currentIndex * 15)
                        const x2 = 20 + (nextIndex * 20)
                        const y2 = 15 + (nextIndex * 15)
                        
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

                  {/* Enhanced Map Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-gray-200">
                    <div className="text-sm font-bold mb-3 text-gray-800">Route Legend</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-white to-gray-100 border-2 border-gray-400 shadow-md"></div>
                        <span className="text-sm font-medium">Planned Visit</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-green-700 shadow-md"></div>
                        <span className="text-sm font-medium">Completed Visit</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-2 border-blue-700 shadow-md animate-pulse"></div>
                        <span className="text-sm font-medium">Selected for Route</span>
                      </div>
                    </div>
                  </div>

                  {/* Route Statistics */}
                  {selectedNodes.length > 1 && (
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-gray-200">
                      <div className="text-sm font-bold mb-2 text-gray-800">Route Statistics</div>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-600">Total Stops:</span>
                          <span className="font-semibold text-blue-600">{selectedNodes.length}</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-600">Est. Distance:</span>
                          <span className="font-semibold text-green-600">{selectedNodes.length * 12} km</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-gray-600">Est. Time:</span>
                          <span className="font-semibold text-purple-600">{selectedNodes.length * 45} min</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Selected Nodes List */}
                {selectedNodes.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold mb-2">Selected Route Stops:</h4>
                    <div className="space-y-2">
                      {selectedNodes.map((nodeId, index) => {
                        const node = routeNodes.find(n => n.id === nodeId)
                        if (!node) return null
                        return (
                          <div key={nodeId} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                            <div className="w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium">{node.name}</div>
                              <div className="text-sm text-gray-500">{node.address}, {node.city}</div>
                            </div>
                            <Badge className={getStatusColor(node.status)}>
                              {node.status.replace('_', ' ')}
                            </Badge>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="add-visit" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Add Site Visit</CardTitle>
                <CardDescription>
                  Record a new site visit with client requirements and photos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AddSiteVisitForm />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function AddSiteVisitForm() {
  const [formData, setFormData] = useState({
    leadId: '',
    visitDate: '',
    requirement: '',
    budget: '',
    clientNeeds: '',
    quotationAmount: '',
    nextFollowUp: '',
    notes: '',
    sitePhotos: [] as File[],
    proofDocuments: [] as File[]
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // In a real app, you would upload files to a storage service
    // For now, we'll just simulate the submission
    console.log('Site visit data:', formData)
    
    alert('Site visit created successfully! (File upload simulation)')
    
    // Reset form
    setFormData({
      leadId: '',
      visitDate: '',
      requirement: '',
      budget: '',
      clientNeeds: '',
      quotationAmount: '',
      nextFollowUp: '',
      notes: '',
      sitePhotos: [],
      proofDocuments: []
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="leadId">Lead *</Label>
          <Select value={formData.leadId} onValueChange={(value) => setFormData({...formData, leadId: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select lead" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">L-0001 - Rahul Sharma (ABC Manufacturing)</SelectItem>
              <SelectItem value="2">L-0002 - Priya Patel (XYZ Industries)</SelectItem>
              <SelectItem value="3">L-0003 - Amit Kumar (Tech Solutions)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="visitDate">Visit Date *</Label>
          <Input
            id="visitDate"
            type="datetime-local"
            value={formData.visitDate}
            onChange={(e) => setFormData({...formData, visitDate: e.target.value})}
            required
          />
        </div>
        <div>
          <Label htmlFor="budget">Budget (₹)</Label>
          <Input
            id="budget"
            type="number"
            value={formData.budget}
            onChange={(e) => setFormData({...formData, budget: e.target.value})}
            placeholder="50000"
          />
        </div>
        <div>
          <Label htmlFor="quotationAmount">Quotation Amount (₹)</Label>
          <Input
            id="quotationAmount"
            type="number"
            value={formData.quotationAmount}
            onChange={(e) => setFormData({...formData, quotationAmount: e.target.value})}
            placeholder="75000"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="requirement">Requirement</Label>
        <Textarea
          id="requirement"
          value={formData.requirement}
          onChange={(e) => setFormData({...formData, requirement: e.target.value})}
          rows={2}
          placeholder="Client's specific requirements..."
        />
      </div>

      <div>
        <Label htmlFor="clientNeeds">Client Needs</Label>
        <Textarea
          id="clientNeeds"
          value={formData.clientNeeds}
          onChange={(e) => setFormData({...formData, clientNeeds: e.target.value})}
          rows={3}
          placeholder="Detailed client needs and use case..."
        />
      </div>

      <div>
        <Label htmlFor="nextFollowUp">Next Follow-up Date</Label>
        <Input
          id="nextFollowUp"
          type="datetime-local"
          value={formData.nextFollowUp}
          onChange={(e) => setFormData({...formData, nextFollowUp: e.target.value})}
        />
      </div>

      <div>
        <Label htmlFor="notes">Visit Notes</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData({...formData, notes: e.target.value})}
          rows={3}
          placeholder="Additional notes from the visit..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="sitePhotos">
            <Camera className="h-4 w-4 inline mr-2" />
            Site Photos
          </Label>
          <Input
            id="sitePhotos"
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setFormData({...formData, sitePhotos: Array.from(e.target.files || [])})}
            className="mt-1"
          />
          {formData.sitePhotos.length > 0 && (
            <p className="text-sm text-gray-500 mt-1">
              {formData.sitePhotos.length} photo(s) selected
            </p>
          )}
        </div>
        <div>
          <Label htmlFor="proofDocuments">
            <FileText className="h-4 w-4 inline mr-2" />
            Proof Documents
          </Label>
          <Input
            id="proofDocuments"
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={(e) => setFormData({...formData, proofDocuments: Array.from(e.target.files || [])})}
            className="mt-1"
          />
          {formData.proofDocuments.length > 0 && (
            <p className="text-sm text-gray-500 mt-1">
              {formData.proofDocuments.length} document(s) selected
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <Button type="submit">Create Site Visit</Button>
        <Button 
          type="button" 
          variant="outline"
          onClick={() => setFormData({
            ...formData,
            submittedForApproval: true
          })}
        >
          Submit for Approval
        </Button>
      </div>
    </form>
  )
}