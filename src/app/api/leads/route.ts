import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const source = searchParams.get('source')
    const status = searchParams.get('status')
    const priority = searchParams.get('priority')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const skip = (page - 1) * limit

    // Build where clause
    const where: any = {}
    
    if (source && source !== 'all') {
      where.source = source
    }
    
    if (status && status !== 'all') {
      where.status = status
    }
    
    if (priority && priority !== 'all') {
      where.priority = priority
    }
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search } },
        { email: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } }
      ]
    }

    // Get leads with pagination
    const [leads, total] = await Promise.all([
      db.lead.findMany({
        where,
        include: {
          assignedTo: {
            select: { id: true, name: true, email: true }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      db.lead.count({ where })
    ])

    // Check for duplicates
    const leadsWithDuplicateCheck = await Promise.all(
      leads.map(async (lead) => {
        const duplicates = await db.lead.findMany({
          where: {
            AND: [
              { id: { not: lead.id } },
              {
                OR: [
                  { phone: lead.phone },
                  ...(lead.email ? [{ email: lead.email }] : []),
                  ...(lead.company ? [{ company: lead.company }] : [])
                ]
              }
            ]
          }
        })

        return {
          ...lead,
          isDuplicate: duplicates.length > 0,
          duplicateCount: duplicates.length
        }
      })
    )

    return NextResponse.json({
      leads: leadsWithDuplicateCheck,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Check for duplicates before creating
    const existingLeads = await db.lead.findMany({
      where: {
        OR: [
          { phone: body.phone },
          ...(body.email ? [{ email: body.email }] : []),
          ...(body.company ? [{ company: body.company }] : [])
        ]
      }
    })

    // Generate lead ID
    const lastLead = await db.lead.findFirst({
      orderBy: { leadId: 'desc' }
    })
    
    const leadNumber = lastLead ? parseInt(lastLead.leadId.split('-')[1]) + 1 : 1
    const leadId = `L-${leadNumber.toString().padStart(4, '0')}`

    // Create lead
    const lead = await db.lead.create({
      data: {
        leadId,
        name: body.name,
        company: body.company || null,
        phone: body.phone,
        email: body.email || null,
        address: body.address || null,
        city: body.city || null,
        state: body.state || null,
        pincode: body.pincode || null,
        zone: body.zone || null,
        source: body.source,
        requirement: body.requirement || null,
        productCategory: body.productCategory || null,
        priority: body.priority || 'MEDIUM',
        notes: body.notes || null,
        isDuplicate: existingLeads.length > 0,
        duplicateOfId: existingLeads.length > 0 ? existingLeads[0].id : null
      },
      include: {
        assignedTo: {
          select: { id: true, name: true, email: true }
        }
      }
    })

    // Create notification for assignment if assigned
    if (body.assignedToId) {
      await db.notification.create({
        data: {
          userId: body.assignedToId,
          title: 'New Lead Assigned',
          message: `Lead ${leadId} - ${body.name} has been assigned to you`,
          type: 'LEAD_ASSIGNED',
          entityId: lead.id,
          entityUrl: `/leads/${lead.id}`
        }
      })
    }

    return NextResponse.json({ 
      success: true, 
      lead: {
        ...lead,
        isDuplicate: existingLeads.length > 0,
        duplicateCount: existingLeads.length
      }
    })
  } catch (error) {
    console.error('Error creating lead:', error)
    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    )
  }
}