import { NextRequest, NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import type { FeedbackRequest } from '@/lib/models'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { parentName, childName, childAge, phone, email, direction, message } = body

    // Basic validation
    if (!parentName || !childName || !phone) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { db } = await connectToDatabase()

    const feedbackRequest: Omit<FeedbackRequest, '_id'> = {
      parentName,
      childName,
      childAge: parseInt(childAge) || 0,
      phone,
      email: email || '',
      direction: direction || '',
      message: message || '',
      status: 'new',
      adminNotes: '',
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    await db.collection('feedback').insertOne(feedbackRequest)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Feedback submission error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
