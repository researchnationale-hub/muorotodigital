#!/usr/bin/env tsx

import { program } from 'commander'
import { Clerk } from '@clerk/backend'
import { prisma } from '../src/lib/db'

const clerk = Clerk({ secretKey: process.env.CLERK_SECRET_KEY })

interface CreateAdminOptions {
  email: string
  role?: string
}

async function createAdmin(options: CreateAdminOptions) {
  try {
    console.log(`🔍 Looking for user with email: ${options.email}`)

    // Find user in Clerk
    const clerkUsers = await clerk.users.getUserList({
      emailAddress: [options.email],
    })

    if (clerkUsers.totalCount === 0) {
      console.error('❌ User not found in Clerk. Make sure the user exists in Clerk first.')
      process.exit(1)
    }

    const clerkUser = clerkUsers.data[0]
    console.log(`✅ Found user in Clerk: ${clerkUser.firstName} ${clerkUser.lastName}`)

    // Create or update user in our database
    const user = await prisma.user.upsert({
      where: {
        clerkId: clerkUser.id,
      },
      update: {
        email: options.email,
        role: options.role || 'admin',
      },
      create: {
        clerkId: clerkUser.id,
        email: options.email,
        role: options.role || 'admin',
      },
    })

    console.log(`✅ User ${user.email} has been granted ${user.role} role`)
    console.log('🎉 Admin user created successfully!')

  } catch (error) {
    console.error('❌ Error creating admin:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

async function listAdmins() {
  try {
    console.log('📋 Listing all admin users...')

    const admins = await prisma.user.findMany({
      where: {
        role: 'admin',
      },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    if (admins.length === 0) {
      console.log('ℹ️  No admin users found.')
      return
    }

    console.log('\n🔧 Admin Users:')
    console.log('─'.repeat(50))

    admins.forEach((admin, index) => {
      console.log(`${index + 1}. ${admin.email}`)
      console.log(`   Role: ${admin.role}`)
      console.log(`   Created: ${admin.createdAt.toLocaleDateString()}`)
      console.log('')
    })

  } catch (error) {
    console.error('❌ Error listing admins:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

// CLI setup
program
  .name('create-admin')
  .description('CLI tool for managing admin users')
  .version('1.0.0')

program
  .command('create')
  .description('Create a new admin user')
  .requiredOption('-e, --email <email>', 'Email address of the user to promote')
  .option('-r, --role <role>', 'Role to assign (default: admin)', 'admin')
  .action(createAdmin)

program
  .command('list')
  .description('List all admin users')
  .action(listAdmins)

// Parse command line arguments
program.parse()