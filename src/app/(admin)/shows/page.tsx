import { ShowsList } from '@/components/admin/shows/ShowsList'
import { Button } from '@/components/ui/Button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export default function ShowsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Shows Management
        </h1>
        <Link href="/admin/shows/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add New Show
          </Button>
        </Link>
      </div>

      <ShowsList />
    </div>
  )
}