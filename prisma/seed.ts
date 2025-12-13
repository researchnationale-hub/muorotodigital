import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Site Settings from CONTENT block
  const siteSettings = [
    { key: 'STATION_NAME', value: 'Muoroto FM', type: 'string' },
    { key: 'SLOGAN', value: 'Mugambo Wa Ma (The Truthful Voice)', type: 'string' },
    { key: 'EMAIL', value: 'muorototv@gmail.com', type: 'string' },
    { key: 'WHATSAPP', value: '0719 303030 / +254 703 773524', type: 'string' },
    { key: 'INSTAGRAM', value: 'instagram.com/MuorotoFM', type: 'string' },
    { key: 'YOUTUBE', value: 'youtube.com/@muoroto_fm', type: 'string' },
    { key: 'FACEBOOK', value: 'https://www.facebook.com/share/1Cs91tmFJS/', type: 'string' },
    { key: 'X', value: 'https://x.com/MuorotoFM', type: 'string' },
    { key: 'LIVE_STREAM_URL', value: 'https://uk4-vn.mixstream.net:8136/listen.mp3', type: 'string' },
  ]

  for (const setting of siteSettings) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      update: setting,
      create: setting,
    })
  }

  // Create sample hosts
  const hosts = [
    {
      name: 'John Doe',
      bio: 'Morning show host with 10 years of experience in radio broadcasting',
      email: 'john@muorotofm.com',
      phone: '+254 712 345678',
    },
    {
      name: 'Jane Smith',
      bio: 'Evening show host specializing in cultural programs',
      email: 'jane@muorotofm.com',
      phone: '+254 712 345679',
    },
    {
      name: 'Michael Johnson',
      bio: 'Sports commentator and weekend show host',
      email: 'michael@muorotofm.com',
      phone: '+254 712 345680',
    },
  ]

  const createdHosts = []
  for (const host of hosts) {
    const createdHost = await prisma.host.upsert({
      where: { email: host.email! },
      update: host,
      create: host,
    })
    createdHosts.push(createdHost)
  }

  // Create sample show schedule
  const shows = [
    {
      title: 'Morning Sunrise',
      description: 'Start your day with uplifting music and inspirational talks',
      hostId: createdHosts[0].id,
      dayOfWeek: 1, // Monday
      startTime: '06:00',
      endTime: '10:00',
    },
    {
      title: 'Midday Mix',
      description: 'Perfect lunchtime mix of contemporary music and news updates',
      hostId: createdHosts[1].id,
      dayOfWeek: 1, // Monday
      startTime: '12:00',
      endTime: '14:00',
    },
    {
      title: 'Evening Vibes',
      description: 'Relaxing evening program with cultural discussions and music',
      hostId: createdHosts[1].id,
      dayOfWeek: 1, // Monday
      startTime: '18:00',
      endTime: '20:00',
    },
    {
      title: 'Weekend Sports Hour',
      description: 'Comprehensive sports coverage and analysis',
      hostId: createdHosts[2].id,
      dayOfWeek: 6, // Saturday
      startTime: '10:00',
      endTime: '11:00',
    },
  ]

  for (const show of shows) {
    // Note: createdBy will need to be updated with actual admin user ID
    await prisma.show.create({
      data: {
        ...show,
        createdBy: 'temp-admin-id', // This should be replaced with actual admin ID
      },
    })
  }

  // Create sample sponsors
  const sponsors = [
    {
      name: 'ABC Bank',
      description: 'Your trusted financial partner',
      imageUrl: '/uploads/sponsors/abc-bank.png',
      websiteUrl: 'https://abcbank.com',
      tier: 'gold',
    },
    {
      name: 'XYZ Motors',
      description: 'Quality vehicles for all your needs',
      imageUrl: '/uploads/sponsors/xyz-motors.png',
      websiteUrl: 'https://xyzmotors.com',
      tier: 'silver',
    },
    {
      name: 'Local Restaurant',
      description: 'Taste the best local cuisine',
      imageUrl: '/uploads/sponsors/local-restaurant.png',
      websiteUrl: '',
      tier: 'bronze',
    },
  ]

  for (const sponsor of sponsors) {
    await prisma.sponsor.create({
      data: sponsor,
    })
  }

  // Create sample articles
  const articles = [
    {
      title: 'Welcome to Muoroto FM - The Truthful Voice',
      slug: 'welcome-to-muoroto-fm',
      content: '<p>We are excited to bring you the best in radio entertainment and news.</p>',
      excerpt: 'Learn about our mission and what we offer to our valued listeners',
      authorId: 'temp-author-id', // This should be replaced with actual user ID
      isPublished: true,
      publishedAt: new Date(),
    },
    {
      title: 'Meet Our Morning Show Host',
      slug: 'meet-our-morning-show-host',
      content: '<p>Get to know the voice that starts your day with energy and positivity.</p>',
      excerpt: 'An exclusive interview with our morning show host',
      authorId: 'temp-author-id', // This should be replaced with actual user ID
      isPublished: true,
      publishedAt: new Date(),
    },
  ]

  for (const article of articles) {
    await prisma.article.create({
      data: article,
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })