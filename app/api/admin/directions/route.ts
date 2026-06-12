import { NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'
import { ObjectId } from 'mongodb'

export async function GET() {
  try {
    const { db } = await connectToDatabase()
    const directions = await db.collection('directions').find({}).sort({ order: 1 }).toArray()
    return NextResponse.json(directions)
  } catch (error) {
    console.error('Error fetching directions:', error)
    return NextResponse.json({ error: 'Failed to fetch directions' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { db } = await connectToDatabase()
    const data = await request.json()
    
    const direction = {
      ...data,
      slug: data.slug || data.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, ''),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    
    const result = await db.collection('directions').insertOne(direction)
    return NextResponse.json({ ...direction, _id: result.insertedId }, { status: 201 })
  } catch (error) {
    console.error('Error creating direction:', error)
    return NextResponse.json({ error: 'Failed to create direction' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { db } = await connectToDatabase()
    const data = await request.json()
    const { _id, ...updateData } = data
    
    await db.collection('directions').updateOne(
      { _id: new ObjectId(_id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    )
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating direction:', error)
    return NextResponse.json({ error: 'Failed to update direction' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const { db } = await connectToDatabase()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 })
    }
    
    await db.collection('directions').deleteOne({ _id: new ObjectId(id) })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting direction:', error)
    return NextResponse.json({ error: 'Failed to delete direction' }, { status: 500 })
  }
}
