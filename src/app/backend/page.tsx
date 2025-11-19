'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CheckCircle, XCircle, Clock, Users, FileText, AlertTriangle, TrendingUp, Eye, Download, Camera } from 'lucide-react'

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
  status: string
  notes?: string
  submittedForApproval: boolean
  approvedAt?: string
  approvedBy?: string
}

interface Dealership {
  id: string
  orderId: string
  order: {
    id: string
    orderId: string
    conversion: {
      lead: {
        name: string
        company?: string
        phone: string
      }
      clientType: string
      orderValue?: number
    }
  }
  panCard: string
  gstCertificate: string
  addressProof: string
  sitePhotos?: string
  businessDocs?: string
  verificationStatus: string
  verifiedBy?: string
  verifiedAt?: string
  rejectionReason?: string
}

export default function BackendPanel() {
  const [pendingSiteVisits, setPendingSiteVisits] = useState<SiteVisit[]>([])
  const [pendingDealerships, setPendingDealerships] = useState<Dealership[]>([])
  const [selectedVisit, setSelectedVisit] = useState<SiteVisit | null>(null)
  const [selectedDealership, setSelectedDealership] = useState<Dealership | null>(null)
  const [loading, setLoading] = useState(true)

  // Mock data for demonstration
  useEffect(() => {
    const mockPendingSiteVisits: SiteVisit[] = [
      {
        id: '1',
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
        quotationAmount: 85000,
        status: 'COMPLETED',
        submittedForApproval: true
      },
      {
        id: '3',
        visitId: 'SV-0003',
        lead: {
          id: '3',
          leadId: 'L-0003',
          name: 'Amit Kumar',
          phone: '+91 9876543212',
          email: 'amit@tech.com',
          company: 'Tech Solutions',
          address: '789 Tech Hub',
          city: 'Bangalore'
        },
        executive: {
          id: '2',
          name: 'Jane Smith',
          email: 'jane@rpp.com'
        },
        visitDate: '2024-01-20T11:00:00Z',
        requirement: 'Water Treatment Systems',
        budget: 120000,
        clientNeeds: 'Complete water treatment plant for industrial facility',
        quotationAmount: 135000,
        status: 'COMPLETED',
        submittedForApproval: true
      }
    ]

    const mockPendingDealerships: Dealership[] = [
      {
        id: '1',
        orderId: 'ORD-0001',
        order: {
          id: '1',
          orderId: 'ORD-0001',
          conversion: {
            lead: {
              name: 'Rahul Sharma',
              company: 'ABC Manufacturing',
              phone: '+91 9876543210'
            },
            clientType: 'DEALERSHIP',
            orderValue: 2500000
          }
        },
        panCard: '/documents/pan_rahul.pdf',
        gstCertificate: '/documents/gst_abc.pdf',
        addressProof: '/documents/address_rahul.pdf',
        sitePhotos: '["/photos/site1.jpg", "/photos/site2.jpg"]',
        businessDocs: '["/docs/business1.pdf"]',
        verificationStatus: 'PENDING'
      },
      {
        id: '2',
        orderId: 'ORD-0002',
        order: {
          id: '2',
          orderId: 'ORD-0002',
          conversion: {
            lead: {
              name: 'Priya Patel',
              company: 'XYZ Industries',
              phone: '+91 9876543211'
            },
            clientType: 'DEALERSHIP',
            orderValue: 1800000
          }
        },
        panCard: '/documents/pan_priya.pdf',
        gstCertificate: '/documents/gst_xyz.pdf',
        addressProof: '/documents/address_priya.pdf',
        sitePhotos: '["/photos/site3.jpg", "/photos/site4.jpg"]',
        businessDocs: '["/docs/business2.pdf"]',
        verificationStatus: 'PENDING'
      }
    ]

    setPendingSiteVisits(mockPendingSiteVisits)
    setPendingDealerships(mockPendingDealerships)
    setLoading(false)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'VERIFIED': return 'bg-green-100 text-green-800'
      case 'REJECTED': return 'bg-red-100 text-red-800'
      case 'REVERIFY': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const stats = {
    pendingSiteVisits: pendingSiteVisits.length,
    pendingDealerships: pendingDealerships.length,
    totalQuotations: pendingSiteVisits.reduce((sum, v) => sum + (v.quotationAmount || 0), 0),
    dealershipValue: pendingDealerships.reduce((sum, d) => sum + (d.order.conversion.orderValue || 0), 0)
  }

  const handleSiteVisitApproval = async (visitId: string, approved: boolean, reason?: string) => {
    console.log(`${approved ? 'Approving' : 'Rejecting'} site visit:`, visitId, reason)
    // In a real app, you would call your API here
    alert(`Site visit ${approved ? 'approved' : 'rejected'} successfully!`)
    setPendingSiteVisits(prev => prev.filter(v => v.id !== visitId))
  }

  const handleDealershipVerification = async (dealershipId: string, status: string, reason?: string) => {
    console.log(`Updating dealership ${dealershipId} status to:`, status, reason)
    // In a real app, you would call your API here
    alert(`Dealership ${status.toLowerCase()} successfully!`)
    setPendingDealerships(prev => prev.filter(d => d.id !== dealershipId))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-lg">Loading Backend Panel...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Backend Verification Panel</h1>
          <p className="text-gray-600">Approve site visits, verify dealership applications, and manage orders</p>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-yellow-400 to-orange-500 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-yellow-100">Pending Site Visits</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Clock className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.pendingSiteVisits}</div>
              <p className="text-xs text-yellow-100">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-400 to-pink-500 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-red-100">Pending Dealerships</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <FileText className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">{stats.pendingDealerships}</div>
              <p className="text-xs text-red-100">Need verification</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-400 to-indigo-500 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-100">Total Quotations</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">₹{stats.totalQuotations.toLocaleString()}</div>
              <p className="text-xs text-blue-100">Pending approval value</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-400 to-purple-600 border-0 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-100">Dealership Value</CardTitle>
              <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm">
                <Users className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-white">₹{stats.dealershipValue.toLocaleString()}</div>
              <p className="text-xs text-purple-100">Total dealership value</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="site-visits" className="space-y-4">
          <TabsList>
            <TabsTrigger value="site-visits">Site Visit Approvals</TabsTrigger>
            <TabsTrigger value="dealerships">Dealership Verification</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="site-visits" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Site Visit Approvals</CardTitle>
                <CardDescription>
                  Review and approve site visit reports submitted by marketing executives
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Visit ID</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Executive</TableHead>
                        <TableHead>Visit Date</TableHead>
                        <TableHead>Quotation</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingSiteVisits.map((visit) => (
                        <TableRow key={visit.id}>
                          <TableCell className="font-medium">{visit.visitId}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{visit.lead.name}</div>
                              <div className="text-sm text-gray-500">{visit.lead.company}</div>
                            </div>
                          </TableCell>
                          <TableCell>{visit.executive.name}</TableCell>
                          <TableCell>
                            {new Date(visit.visitDate).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            {visit.quotationAmount ? `₹${visit.quotationAmount.toLocaleString()}` : '-'}
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor('PENDING')}>
                              Pending Approval
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" size="sm" onClick={() => setSelectedVisit(visit)}>
                                    <Eye className="h-4 w-4 mr-1" />
                                    Review
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                                  <DialogHeader>
                                    <DialogTitle>Review Site Visit - {visit.visitId}</DialogTitle>
                                    <DialogDescription>
                                      Review the site visit details and approve or reject
                                    </DialogDescription>
                                  </DialogHeader>
                                  {selectedVisit && <SiteVisitReviewForm 
                                    visit={selectedVisit} 
                                    onApprove={(reason) => handleSiteVisitApproval(visit.id, true, reason)}
                                    onReject={(reason) => handleSiteVisitApproval(visit.id, false, reason)}
                                  />}
                                </DialogContent>
                              </Dialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dealerships" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Dealership Verification</CardTitle>
                <CardDescription>
                  Verify dealership applications and required documentation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Order Value</TableHead>
                        <TableHead>Documents</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingDealerships.map((dealership) => (
                        <TableRow key={dealership.id}>
                          <TableCell className="font-medium">{dealership.orderId}</TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">{dealership.order.conversion.lead.name}</div>
                              <div className="text-sm text-gray-500">{dealership.order.conversion.lead.phone}</div>
                            </div>
                          </TableCell>
                          <TableCell>{dealership.order.conversion.lead.company}</TableCell>
                          <TableCell>
                            ₹{dealership.order.conversion.orderValue?.toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="text-xs">✓ PAN Card</div>
                              <div className="text-xs">✓ GST Certificate</div>
                              <div className="text-xs">✓ Address Proof</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(dealership.verificationStatus)}>
                              {dealership.verificationStatus}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" size="sm" onClick={() => setSelectedDealership(dealership)}>
                                    <Eye className="h-4 w-4 mr-1" />
                                    Review
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                                  <DialogHeader>
                                    <DialogTitle>Verify Dealership - {dealership.orderId}</DialogTitle>
                                    <DialogDescription>
                                      Review documents and verify dealership application
                                    </DialogDescription>
                                  </DialogHeader>
                                  {selectedDealership && <DealershipVerificationForm 
                                    dealership={selectedDealership}
                                    onVerify={(reason) => handleDealershipVerification(dealership.id, 'VERIFIED', reason)}
                                    onReject={(reason) => handleDealershipVerification(dealership.id, 'REJECTED', reason)}
                                    onReverify={(reason) => handleDealershipVerification(dealership.id, 'REVERIFY', reason)}
                                  />}
                                </DialogContent>
                              </Dialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Reports & Analytics</CardTitle>
                <CardDescription>
                  View comprehensive reports and analytics for the CRM system
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Lead Conversion Report</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">Monthly lead conversion statistics</p>
                      <Button variant="outline" className="w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Download Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Executive Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">Marketing executive performance metrics</p>
                      <Button variant="outline" className="w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Download Report
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Order Management</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">Order status and delivery tracking</p>
                      <Button variant="outline" className="w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Download Report
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function SiteVisitReviewForm({ 
  visit, 
  onApprove, 
  onReject 
}: { 
  visit: SiteVisit
  onApprove: (reason?: string) => void
  onReject: (reason: string) => void
}) {
  const [rejectionReason, setRejectionReason] = useState('')
  const [approvalNotes, setApprovalNotes] = useState('')

  return (
    <div className="space-y-6">
      {/* Visit Details */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Client Name</Label>
          <p className="font-medium">{visit.lead.name}</p>
        </div>
        <div>
          <Label>Company</Label>
          <p className="font-medium">{visit.lead.company}</p>
        </div>
        <div>
          <Label>Contact</Label>
          <p className="font-medium">{visit.lead.phone}</p>
        </div>
        <div>
          <Label>Email</Label>
          <p className="font-medium">{visit.lead.email}</p>
        </div>
        <div>
          <Label>Visit Date</Label>
          <p className="font-medium">{new Date(visit.visitDate).toLocaleDateString()}</p>
        </div>
        <div>
          <Label>Executive</Label>
          <p className="font-medium">{visit.executive.name}</p>
        </div>
      </div>

      {/* Requirements and Budget */}
      <div>
        <Label>Client Requirement</Label>
        <p className="bg-gray-50 p-3 rounded">{visit.requirement}</p>
      </div>

      <div>
        <Label>Client Needs</Label>
        <p className="bg-gray-50 p-3 rounded">{visit.clientNeeds}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Client Budget</Label>
          <p className="font-medium">₹{visit.budget?.toLocaleString()}</p>
        </div>
        <div>
          <Label>Quotation Amount</Label>
          <p className="font-medium">₹{visit.quotationAmount?.toLocaleString()}</p>
        </div>
      </div>

      {/* Notes */}
      {visit.notes && (
        <div>
          <Label>Executive Notes</Label>
          <p className="bg-gray-50 p-3 rounded">{visit.notes}</p>
        </div>
      )}

      {/* Documents */}
      <div>
        <Label>Attached Documents</Label>
        <div className="space-y-2">
          {visit.sitePhotos && (
            <div className="flex items-center gap-2">
              <Camera className="h-4 w-4" />
              <span>Site Photos</span>
            </div>
          )}
          {visit.proofDocuments && (
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>Proof Documents</span>
            </div>
          )}
        </div>
      </div>

      {/* Approval/Rejection */}
      <div className="border-t pt-4">
        {approvalNotes && (
          <div className="mb-4">
            <Label htmlFor="approvalNotes">Approval Notes</Label>
            <Textarea
              id="approvalNotes"
              value={approvalNotes}
              onChange={(e) => setApprovalNotes(e.target.value)}
              placeholder="Add any notes for approval..."
            />
          </div>
        )}

        {rejectionReason && (
          <div className="mb-4">
            <Label htmlFor="rejectionReason">Rejection Reason *</Label>
            <Textarea
              id="rejectionReason"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Please provide reason for rejection..."
              required
            />
          </div>
        )}

        <div className="flex gap-2">
          <Button 
            onClick={() => onApprove(approvalNotes)}
            className="bg-green-600 hover:bg-green-700"
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Approve
          </Button>
          <Button 
            variant="destructive"
            onClick={() => {
              if (!rejectionReason.trim()) {
                alert('Please provide a rejection reason')
                return
              }
              onReject(rejectionReason)
            }}
          >
            <XCircle className="h-4 w-4 mr-2" />
            Reject
          </Button>
        </div>
      </div>
    </div>
  )
}

function DealershipVerificationForm({ 
  dealership, 
  onVerify, 
  onReject, 
  onReverify 
}: { 
  dealership: Dealership
  onVerify: (reason?: string) => void
  onReject: (reason: string) => void
  onReverify: (reason: string) => void
}) {
  const [rejectionReason, setRejectionReason] = useState('')
  const [reverifyReason, setReverifyReason] = useState('')
  const [verificationNotes, setVerificationNotes] = useState('')

  return (
    <div className="space-y-6">
      {/* Client Details */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Client Name</Label>
          <p className="font-medium">{dealership.order.conversion.lead.name}</p>
        </div>
        <div>
          <Label>Company</Label>
          <p className="font-medium">{dealership.order.conversion.lead.company}</p>
        </div>
        <div>
          <Label>Contact</Label>
          <p className="font-medium">{dealership.order.conversion.lead.phone}</p>
        </div>
        <div>
          <Label>Order Value</Label>
          <p className="font-medium">₹{dealership.order.conversion.orderValue?.toLocaleString()}</p>
        </div>
      </div>

      {/* Documents */}
      <div>
        <Label>Uploaded Documents</Label>
        <div className="space-y-3 mt-2">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>PAN Card</span>
            </div>
            <Button variant="outline" size="sm">View</Button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>GST Certificate</span>
            </div>
            <Button variant="outline" size="sm">View</Button>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              <span>Address Proof</span>
            </div>
            <Button variant="outline" size="sm">View</Button>
          </div>
          {dealership.sitePhotos && (
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center gap-2">
                <Camera className="h-4 w-4" />
                <span>Site Photos</span>
              </div>
              <Button variant="outline" size="sm">View</Button>
            </div>
          )}
          {dealership.businessDocs && (
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                <span>Business Documents</span>
              </div>
              <Button variant="outline" size="sm">View</Button>
            </div>
          )}
        </div>
      </div>

      {/* Verification Actions */}
      <div className="border-t pt-4">
        {verificationNotes && (
          <div className="mb-4">
            <Label htmlFor="verificationNotes">Verification Notes</Label>
            <Textarea
              id="verificationNotes"
              value={verificationNotes}
              onChange={(e) => setVerificationNotes(e.target.value)}
              placeholder="Add verification notes..."
            />
          </div>
        )}

        {rejectionReason && (
          <div className="mb-4">
            <Label htmlFor="rejectionReason">Rejection Reason *</Label>
            <Textarea
              id="rejectionReason"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Please provide reason for rejection..."
              required
            />
          </div>
        )}

        {reverifyReason && (
          <div className="mb-4">
            <Label htmlFor="reverifyReason">Re-verification Reason *</Label>
            <Textarea
              id="reverifyReason"
              value={reverifyReason}
              onChange={(e) => setReverifyReason(e.target.value)}
              placeholder="Please specify what needs to be re-verified..."
              required
            />
          </div>
        )}

        <div className="flex gap-2">
          <Button 
            onClick={() => onVerify(verificationNotes)}
            className="bg-green-600 hover:bg-green-700"
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Verify & Approve
          </Button>
          <Button 
            variant="outline"
            onClick={() => {
              if (!reverifyReason.trim()) {
                alert('Please provide reason for re-verification')
                return
              }
              onReverify(reverifyReason)
            }}
          >
            <AlertTriangle className="h-4 w-4 mr-2" />
            Request Re-verification
          </Button>
          <Button 
            variant="destructive"
            onClick={() => {
              if (!rejectionReason.trim()) {
                alert('Please provide a rejection reason')
                return
              }
              onReject(rejectionReason)
            }}
          >
            <XCircle className="h-4 w-4 mr-2" />
            Reject
          </Button>
        </div>
      </div>
    </div>
  )
}