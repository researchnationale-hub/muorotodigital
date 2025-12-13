import { ShowForm } from '@/components/admin/shows/ShowForm'

export default function NewShowPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Create New Show
        </h1>
      </div>

      <ShowForm />
    </div>
  )
}