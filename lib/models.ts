import { ObjectId } from 'mongodb'

export interface Admin {
  _id?: ObjectId
  username: string
  passwordHash: string
  createdAt: Date
}

export interface Direction {
  _id?: ObjectId
  name: string
  slug: string
  shortDescription: string
  fullDescription: string
  ageRange: string
  image: string
  benefits: string[]
  schedule: string
  order: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Event {
  _id?: ObjectId
  title: string
  slug: string
  description: string
  fullDescription: string
  image: string
  date: Date
  location: string
  isUpcoming: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ScheduleItem {
  _id?: ObjectId
  directionId: ObjectId
  directionName: string
  dayOfWeek: number // 0-6, Monday = 0
  startTime: string // "HH:MM"
  endTime: string // "HH:MM"
  ageGroup: string
  trainer: string
  pool: string
  createdAt: Date
  updatedAt: Date
}

export interface NewsItem {
  _id?: ObjectId
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  publishedAt: Date
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
}

export interface GalleryAlbum {
  _id?: ObjectId
  title: string
  slug: string
  description: string
  coverImage: string
  photos: GalleryPhoto[]
  createdAt: Date
  updatedAt: Date
}

export interface GalleryPhoto {
  _id?: ObjectId
  url: string
  caption: string
  order: number
}

export interface FeedbackRequest {
  _id?: ObjectId
  parentName: string
  childName: string
  childAge: number
  phone: string
  email: string
  direction: string
  message: string
  status: 'new' | 'contacted' | 'enrolled' | 'rejected'
  adminNotes: string
  createdAt: Date
  updatedAt: Date
}

export interface ContactInfo {
  _id?: ObjectId
  address: string
  phone: string
  email: string
  workingHours: string
  mapCoordinates: { lat: number; lng: number }
  socialLinks: {
    vk?: string
    telegram?: string
    whatsapp?: string
  }
  updatedAt: Date
}
