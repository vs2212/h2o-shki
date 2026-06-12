import { notFound } from 'next/navigation'
import { connectToDatabase } from '@/lib/mongodb'
import { ObjectId } from 'mongodb'
import type { FeedbackRequest } from '@/lib/models'
import { FeedbackDetailForm } from '@/components/admin/feedback-detail-form'

async function getFeedback(id: string) {
  try {
    const { db } = await connectToDatabase()
    const feedback = await db
      .collection<FeedbackRequest>('feedback')
      .findOne({ _id: new ObjectId(id) })
    return feedback
  } catch {
    return null
  }
}

export default async function AdminFeedbackDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const feedback = await getFeedback(id)
  
  if (!feedback) {
    notFound()
  }

  return (
    <FeedbackDetailForm
      feedback={{
        _id: feedback._id!.toString(),
        parentName: feedback.parentName,
        childName: feedback.childName,
        childAge: feedback.childAge,
        phone: feedback.phone,
        email: feedback.email,
        direction: feedback.direction,
        message: feedback.message,
        status: feedback.status,
        adminNotes: feedback.adminNotes,
        createdAt: feedback.createdAt.toISOString(),
      }}
    />
  )
}
