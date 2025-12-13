'use client'

import Link from 'next/link'
import { Plus, Mic, FileText, Image } from 'lucide-react'

const actions = [
  {
    title: 'Add New Show',
    description: 'Create a new radio show',
    href: '/admin/shows/new',
    icon: Plus,
    iconColor: 'bg-blue-500',
  },
  {
    title: 'Add New Host',
    description: 'Register a new show host',
    href: '/admin/hosts/new',
    icon: Mic,
    iconColor: 'bg-green-500',
  },
  {
    title: 'Write Article',
    description: 'Create a new blog article',
    href: '/admin/articles/new',
    icon: FileText,
    iconColor: 'bg-purple-500',
  },
  {
    title: 'Upload Media',
    description: 'Add images to media library',
    href: '/admin/media',
    icon: Image,
    iconColor: 'bg-yellow-500',
  },
]

export function QuickActions() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
        Quick Actions
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action) => (
          <Link
            key={action.title}
            href={action.href}
            className="flex items-center p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <div className={`flex-shrink-0 p-2 rounded-lg ${action.iconColor}`}>
              <action.icon className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                {action.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {action.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}