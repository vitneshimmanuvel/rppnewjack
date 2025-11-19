import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const leadId = searchParams.get('leadId')
    const executiveId = searchParams.get('executiveId')
    const status = searchParams.get('status')

    const where: any = {}
    if (leadId) where.leadId = leadId
    if (executiveId) where.executiveId = executiveId
    if (status) where.status = status

    const siteVisits = await db.siteVisit.findMany({
      where,
      include: {
        lead: {
          select: {
            id: true,
            leadId: true,
            name: true,
            phone: true,
            email: true,
            company: true,
            address: true,
            city: true
          }
        },
        executive: {
          select: { id: true, name: true, email: true }
        }
      },
      orderBy: { visitDate: 'desc' }
    })

    return NextResponse.json({ siteVisits })
  } catch (error) {
    console.error('Error fetching site visits:', error)
    return NextResponse.json(
      { error: 'Failed to fetch site visits' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Generate visit ID
    const lastVisit = await db.siteVisit.findFirst({
      orderBy: { visitId: 'desc' }
    })
    
    const visitNumber = lastVisit ? parseInt(lastVisit.visitId.split('-')[1]) + 1 : 1
    const visitId = `SV-${visitNumber.toString().padStart(4, '0')}`

    // Create site visit
    const siteVisit = await db.siteVisit.create({
      data: {
        visitId,
        leadId: body.leadId,
        executiveId: body.executiveId,
        visitDate: new Date(body.visitDate),
        requirement: body.requirement || null,
        budget: body.budget ? parseFloat(body.budget) : null,
        sitePhotos: body.sitePhotos || null,
        clientNeeds: body.clientNeeds || null,
        quotationAmount: body.quotationAmount ? parseFloat(body.quotationAmount) : null,
        proofDocuments: body.proofDocuments || null,
        nextFollowUp: body.nextFollowUp ? new Date(body.nextFollowUp) : null,
        notes: body.notes || null,
        submittedForApproval: body.submittedForApproval || false
      },
      include: {
        lead: {
          select: {
            id: true,
            leadId: true,
            name: true,
            phone: true
          }
        },
        executive: {
          select: { id: true, name: true, email: true }
        }
      }
    })

    // Create notification for backend team if submitted for approval
    if (body.submittedForApproval) {
      // Get backend team users
      const backendTeam = await db.user.findMany({
        where: { role: 'BACKEND_TEAM' }
      })

      for (const user of backendTeam) {
        await db.notification.create({
          data: {
            userId: user.id,
            title: 'Site Visit Approval Needed',
            message: `Site visit ${visitId} for ${siteVisit.lead.name} requires approval`,
            type: 'APPROVAL_NEEDED',
            entityId: siteVisit.id,
            entityUrl: `/site-visits/${siteVisit.id}`
          }
        })
      }
    }

    return NextResponse.json({ success: true, siteVisit })
  } catch (error) {
    console.error('Error creating site visit:', error)
    return NextResponse.json(
      { error: 'Failed to create site visit' },
      { status: 500 }
    )
  }
}