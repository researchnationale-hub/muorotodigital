import { z } from 'zod'

export const ShowSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  hostId: z.string().min(1, 'Host is required'),
  dayOfWeek: z.number().min(0).max(6, 'Day of week must be between 0 and 6'),
  startTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format'),
  endTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format'),
  imageUrl: z.string().url().optional().or(z.literal('')),
  isActive: z.boolean().default(true),
})

export const HostSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  bio: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal('')),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  socials: z.record(z.string()).optional(),
  isActive: z.boolean().default(true),
})

export const ArticleSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  content: z.string().min(1, 'Content is required'),
  excerpt: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal('')),
  isPublished: z.boolean().default(false),
})

export const PodcastSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  youtubeUrl: z.string().url('Invalid YouTube URL'),
  showId: z.string().min(1, 'Show is required'),
  episodeNumber: z.number().positive().optional(),
  publishedAt: z.date().optional(),
  isActive: z.boolean().default(true),
})

export const SponsorSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  imageUrl: z.string().url('Image URL is required'),
  websiteUrl: z.string().url().optional().or(z.literal('')),
  tier: z.enum(['gold', 'silver', 'bronze']).default('bronze'),
  isActive: z.boolean().default(true),
  endDate: z.date().optional(),
})

export const ContactFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

export const SiteSettingSchema = z.object({
  key: z.string().min(1, 'Key is required'),
  value: z.string().min(1, 'Value is required'),
  type: z.enum(['string', 'json', 'boolean']).default('string'),
})