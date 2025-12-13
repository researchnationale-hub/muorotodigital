const sponsors = [
  {
    name: 'ABC Bank',
    logo: '/uploads/sponsors/abc-bank.png',
    tier: 'gold',
    website: 'https://abcbank.com',
  },
  {
    name: 'XYZ Motors',
    logo: '/uploads/sponsors/xyz-motors.png',
    tier: 'silver',
    website: 'https://xyzmotors.com',
  },
  {
    name: 'Local Restaurant',
    logo: '/uploads/sponsors/local-restaurant.png',
    tier: 'bronze',
    website: '',
  },
  {
    name: 'Tech Solutions',
    logo: '/uploads/sponsors/tech-solutions.png',
    tier: 'silver',
    website: 'https://techsolutions.com',
  },
  {
    name: 'SuperMart',
    logo: '/uploads/sponsors/supermart.png',
    tier: 'bronze',
    website: 'https://supermart.com',
  },
  {
    name: 'Health Plus',
    logo: '/uploads/sponsors/health-plus.png',
    tier: 'gold',
    website: 'https://healthplus.com',
  },
]

const tierStyles = {
  gold: 'ring-2 ring-yellow-400 ring-offset-2',
  silver: 'ring-2 ring-gray-400 ring-offset-2',
  bronze: 'ring-1 ring-orange-300 ring-offset-1',
}

export function SponsorsSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Partners
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            We're proud to partner with businesses that support our mission and community
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor.name}
              className={`card p-6 flex items-center justify-center hover:shadow-lg transition-shadow ${tierStyles[sponsor.tier as keyof typeof tierStyles]}`}
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-muoroto-green/20 to-muoroto-teal/20 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🏢</span>
                </div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                  {sponsor.name}
                </h3>
                <div className="flex items-center justify-center">
                  <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                    sponsor.tier === 'gold' ? 'bg-yellow-400' :
                    sponsor.tier === 'silver' ? 'bg-gray-400' : 'bg-orange-300'
                  }`} />
                  <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {sponsor.tier} Partner
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Interested in becoming a partner? We'd love to hear from you!
          </p>
          <a
            href="mailto:muorototv@gmail.com"
            className="inline-flex items-center text-muoroto-green hover:text-muoroto-green-dark font-medium"
          >
            Contact Us for Partnership Opportunities
          </a>
        </div>
      </div>
    </section>
  )
}