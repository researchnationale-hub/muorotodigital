import { Calendar, Clock, Mic } from 'lucide-react'
import Link from 'next/link'

const featuredShows = [
  {
    id: '1',
    title: 'Morning Sunrise',
    description: 'Start your day with uplifting music and inspirational talks',
    host: 'John Doe',
    time: '6:00 AM - 10:00 AM',
    day: 'Monday - Friday',
    image: '/uploads/shows/morning-sunrise.jpg',
  },
  {
    id: '2',
    title: 'Midday Mix',
    description: 'Perfect lunchtime mix of contemporary music and news updates',
    host: 'Jane Smith',
    time: '12:00 PM - 2:00 PM',
    day: 'Monday - Friday',
    image: '/uploads/shows/midday-mix.jpg',
  },
  {
    id: '3',
    title: 'Evening Vibes',
    description: 'Relaxing evening program with cultural discussions and music',
    host: 'Jane Smith',
    time: '6:00 PM - 8:00 PM',
    day: 'Monday - Friday',
    image: '/uploads/shows/evening-vibes.jpg',
  },
  {
    id: '4',
    title: 'Weekend Sports Hour',
    description: 'Comprehensive sports coverage and analysis',
    host: 'Michael Johnson',
    time: '10:00 AM - 11:00 AM',
    day: 'Saturday',
    image: '/uploads/shows/sports-hour.jpg',
  },
]

export function FeaturedShows() {
  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Shows
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover our diverse range of programs featuring news, music, culture, and entertainment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredShows.map((show) => (
            <div
              key={show.id}
              className="card card-hover group cursor-pointer"
            >
              <div className="aspect-video bg-gradient-to-br from-muoroto-green/20 to-muoroto-teal/20 rounded-t-lg mb-4 flex items-center justify-center">
                <div className="text-6xl">🎙️</div>
              </div>

              <div className="p-6">
                <div className="flex items-center space-x-2 text-muoroto-green text-sm font-medium mb-2">
                  <Calendar className="h-4 w-4" />
                  <span>{show.day}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-muoroto-green transition-colors">
                  {show.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {show.description}
                </p>

                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Mic className="h-4 w-4" />
                    <span>{show.host}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{show.time}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/shows">
            <Button variant="primary" size="lg">
              View All Shows
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}