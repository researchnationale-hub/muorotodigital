'use client'

import { prisma } from '@/lib/db'
import { Calendar, Mic, FileText, Headphones } from 'lucide-react'

// Mock stats - in real implementation, these would be fetched from the database
const stats = [
  {
    name: 'Total Shows',
    value: '24',
    icon: Calendar,
    change: '+2 from last month',
    changeType: 'positive' as const,
  },
  {
    name: 'Active Hosts',
    value: '12',
    icon: Mic,
    change: '+1 from last month',
    changeType: 'positive' as const,
  },
  {
    name: 'Published Articles',
    value: '156',
    icon: FileText,
    change: '+12 from last month',
    changeType: 'positive' as const,
  },
  {
    name: 'Podcast Episodes',
    value: '89',
    icon: Headphones,
    change: '+8 from last month',
    changeType: 'positive' as const,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <stat.icon className="h-8 w-8 text-muoroto-green" />
            </div>
            <div className="ml-4 flex-1">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {stat.name}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center text-sm">
              <span
                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  stat.changeType === 'positive'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}
              >
                {stat.change}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}