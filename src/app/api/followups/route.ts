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
    if (executiveId) {
      // Get leads assigned to executive and their follow-ups
      const assignedLeads = await db.lead.findMany({
        where: { assignedToId: executiveId },
        select: { id: true }
      })
      where.leadId = { in: assignedLeads.map(lead => lead.id) }
    }
    if (status) where.status = status

    const followUps = await db.followUp.findMany({
      where,
      include: {
        lead: {
          select: {
            id: true,
            leadId: true,
            name: true,
            phone: true,
            email: true,
            company: true
          }
        }
      },
      orderBy: { scheduledAt: 'asc' }
    })

    return NextResponse.json({ followUps })
  } catch (error) {
    console.error('Error fetching follow-ups:', error)
    return NextResponse.json(
      { error: 'Failed to fetch follow-ups' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Create follow-up
    const followUp = await db.followUp.create({
      data: {
        leadId: body.leadId,
        scheduledAt: new Date(body.scheduledAt),
        notes: body.notes || null,
        type: body.type || 'CALL',
        status: 'SCHEDULED'
      },
      include: {
        lead: {
          select: {
            id: true,
            leadId: true,
            name: true,
            phone: true,
            email: true,
            assignedToId: true
          }
        }
      }
    })

    // Create notification for the assigned executive
    if (followUp.lead.assignedToId) {
      await db.notification.create({
        data: {
          userId: followUp.lead.assignedToId,
          title: 'Follow-up Reminder',
          message: `Follow-up scheduled for ${followUp.lead.name} (${followUp.lead.phone})`,
          type: 'FOLLOW_UP_REMINDER',
          entityId: followUp.id,
          entityUrl: `/leads/${followUp.leadId}`
        }
      })
    }

    return NextResponse.json({ success: true, followUp })
  } catch (error) {
    console.error('Error creating follow-up:', error)
    return NextResponse.json(
      { error: 'Failed to create follow-up' },
      { status: 500 }
    )
  }
}