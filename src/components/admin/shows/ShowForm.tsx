'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { ShowSchema } from '@/lib/validations'
import toast from 'react-hot-toast'

const daysOfWeek = [
  { value: 0, label: 'Sunday' },
  { value: 1, label: 'Monday' },
  { value: 2, label: 'Tuesday' },
  { value: 3, label: 'Wednesday' },
  { value: 4, label: 'Thursday' },
  { value: 5, label: 'Friday' },
  { value: 6, label: 'Saturday' },
]

const mockHosts = [
  { id: '1', name: 'John Doe' },
  { id: '2', name: 'Jane Smith' },
  { id: '3', name: 'Michael Johnson' },
]

export function ShowForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    hostId: '',
    dayOfWeek: 1,
    startTime: '',
    endTime: '',
    imageUrl: '',
    isActive: true,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Validate form data
      const validatedData = ShowSchema.parse(formData)

      // In real implementation, this would be an API call
      console.log('Creating show:', validatedData)

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      toast.success('Show created successfully!')
      router.push('/admin/shows')
    } catch (error) {
      toast.error('Failed to create show. Please check your inputs.')
      console.error('Validation error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg">
      <form onSubmit={handleSubmit} className="space-y-6 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div className="col-span-2">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Show Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              required
              value={formData.title}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-muoroto-green focus:border-muoroto-green dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Enter show title"
            />
          </div>

          {/* Description */}
          <div className="col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Description
            </label>
            <textarea
              name="description"
              id="description"
              required
              rows={4}
              value={formData.description}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-muoroto-green focus:border-muoroto-green dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="Describe the show"
            />
          </div>

          {/* Host */}
          <div>
            <label htmlFor="hostId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Host
            </label>
            <select
              name="hostId"
              id="hostId"
              required
              value={formData.hostId}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-muoroto-green focus:border-muoroto-green dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="">Select a host</option>
              {mockHosts.map(host => (
                <option key={host.id} value={host.id}>{host.name}</option>
              ))}
            </select>
          </div>

          {/* Day of Week */}
          <div>
            <label htmlFor="dayOfWeek" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Day of Week
            </label>
            <select
              name="dayOfWeek"
              id="dayOfWeek"
              required
              value={formData.dayOfWeek}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-muoroto-green focus:border-muoroto-green dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              {daysOfWeek.map(day => (
                <option key={day.value} value={day.value}>{day.label}</option>
              ))}
            </select>
          </div>

          {/* Start Time */}
          <div>
            <label htmlFor="startTime" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Start Time
            </label>
            <input
              type="time"
              name="startTime"
              id="startTime"
              required
              value={formData.startTime}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-muoroto-green focus:border-muoroto-green dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>

          {/* End Time */}
          <div>
            <label htmlFor="endTime" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              End Time
            </label>
            <input
              type="time"
              name="endTime"
              id="endTime"
              required
              value={formData.endTime}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-muoroto-green focus:border-muoroto-green dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
          </div>

          {/* Image URL */}
          <div className="col-span-2">
            <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Show Image URL (optional)
            </label>
            <input
              type="url"
              name="imageUrl"
              id="imageUrl"
              value={formData.imageUrl}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-muoroto-green focus:border-muoroto-green dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* Active Status */}
          <div className="col-span-2">
            <div className="flex items-center">
              <input
                type="checkbox"
                name="isActive"
                id="isActive"
                checked={formData.isActive}
                onChange={handleInputChange}
                className="h-4 w-4 text-muoroto-green focus:ring-muoroto-green border-gray-300 rounded dark:border-gray-600"
              />
              <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900 dark:text-white">
                Active (show will appear on schedule)
              </label>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200 dark:border-gray-700">
          <Button
            type="button"
            variant="secondary"
            onClick={() => router.back()}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
          >
            {loading ? 'Creating...' : 'Create Show'}
          </Button>
        </div>
      </form>
    </div>
  )
}