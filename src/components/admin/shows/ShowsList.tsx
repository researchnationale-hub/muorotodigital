'use client'

import { useState, useEffect } from 'react'
import { prisma } from '@/lib/db'
import { Edit, Trash2, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface Show {
  id: string
  title: string
  description: string
  dayOfWeek: number
  startTime: string
  endTime: string
  isActive: boolean
  host: {
    name: string
  }
  createdAt: string
}

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Mock data - in real implementation, this would be fetched from API
const mockShows: Show[] = [
  {
    id: '1',
    title: 'Morning Sunrise',
    description: 'Start your day with uplifting music and inspirational talks',
    dayOfWeek: 1,
    startTime: '06:00',
    endTime: '10:00',
    isActive: true,
    host: { name: 'John Doe' },
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    title: 'Midday Mix',
    description: 'Perfect lunchtime mix of contemporary music and news updates',
    dayOfWeek: 1,
    startTime: '12:00',
    endTime: '14:00',
    isActive: true,
    host: { name: 'Jane Smith' },
    createdAt: '2024-01-16',
  },
  {
    id: '3',
    title: 'Evening Vibes',
    description: 'Relaxing evening program with cultural discussions and music',
    dayOfWeek: 1,
    startTime: '18:00',
    endTime: '20:00',
    isActive: false,
    host: { name: 'Jane Smith' },
    createdAt: '2024-01-17',
  },
]

export function ShowsList() {
  const [shows, setShows] = useState<Show[]>(mockShows)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In real implementation, fetch from API
    setLoading(false)
  }, [])

  const handleToggleActive = async (showId: string) => {
    setShows(shows.map(show =>
      show.id === showId ? { ...show, isActive: !show.isActive } : show
    ))
  }

  const handleDelete = async (showId: string) => {
    if (confirm('Are you sure you want to delete this show?')) {
      setShows(shows.filter(show => show.id !== showId))
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading shows...</div>
  }

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Show
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Schedule
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Host
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {shows.map((show) => (
              <tr key={show.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {show.title}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {show.description}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900 dark:text-white">
                    {daysOfWeek[show.dayOfWeek]} {show.startTime} - {show.endTime}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {show.host.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    show.isActive
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                  }`}>
                    {show.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleActive(show.id)}
                    >
                      {show.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(show.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {shows.length === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          No shows found. Create your first show to get started.
        </div>
      )}
    </div>
  )
}