import { Calendar, User, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

const latestArticles = [
  {
    id: '1',
    title: 'Welcome to Muoroto FM - The Truthful Voice',
    excerpt: 'We are excited to bring you the best in radio entertainment and news from Nairobi, serving our community with integrity and passion.',
    author: 'Admin',
    publishedAt: '2024-01-15',
    image: '/uploads/articles/welcome.jpg',
    slug: 'welcome-to-muoroto-fm',
  },
  {
    id: '2',
    title: 'Meet Our Morning Show Host',
    excerpt: 'Get to know the voice that starts your day with energy and positivity. An exclusive interview with John Doe.',
    author: 'Jane Smith',
    publishedAt: '2024-01-14',
    image: '/uploads/articles/morning-host.jpg',
    slug: 'meet-our-morning-show-host',
  },
  {
    id: '3',
    title: 'Community Spotlight: Local Artists Making Waves',
    excerpt: 'Discover the talented musicians and artists from our community who are making a name for themselves in the entertainment industry.',
    author: 'Michael Johnson',
    publishedAt: '2024-01-13',
    image: '/uploads/articles/local-artists.jpg',
    slug: 'community-spotlight-local-artists',
  },
]

export function LatestArticles() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Latest Articles
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Stay updated with the latest news, stories, and insights from our team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestArticles.map((article) => (
            <article
              key={article.id}
              className="card card-hover group cursor-pointer"
            >
              <Link href={`/articles/${article.slug}`}>
                <div className="aspect-video bg-gradient-to-br from-muoroto-green/20 to-muoroto-teal/20 rounded-t-lg mb-4 flex items-center justify-center overflow-hidden">
                  <div className="text-6xl">📝</div>
                </div>
              </Link>

              <div className="p-6">
                <Link href={`/articles/${article.slug}`}>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-muoroto-green transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                </Link>

                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/articles">
            <Button variant="primary" size="lg">
              Read All Articles
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}