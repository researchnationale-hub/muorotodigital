'use client'

const activities = [
  {
    id: 1,
    user: 'John Doe',
    action: 'created a new show',
    target: 'Morning Sunrise',
    time: '2 hours ago',
  },
  {
    id: 2,
    user: 'Jane Smith',
    action: 'published an article',
    target: 'Meet Our Morning Show Host',
    time: '4 hours ago',
  },
  {
    id: 3,
    user: 'Michael Johnson',
    action: 'uploaded a podcast',
    target: 'Weekend Sports Episode 45',
    time: '6 hours ago',
  },
  {
    id: 4,
    user: 'Admin',
    action: 'added a new sponsor',
    target: 'ABC Bank',
    time: '1 day ago',
  },
]

export function RecentActivity() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
        Recent Activity
      </h2>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="h-8 w-8 rounded-full bg-muoroto-green flex items-center justify-center">
                <span className="text-xs font-medium text-white">
                  {activity.user.charAt(0)}
                </span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 dark:text-white">
                <span className="font-medium">{activity.user}</span>{' '}
                {activity.action}{' '}
                <span className="font-medium">{activity.target}</span>
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}