import { buildConfig } from 'payload'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'

import Users from './collections/Users'
import Podcasts from './collections/Podcasts'
import Media from './collections/Media'

export default buildConfig({
  admin: {
    user: Users.slug,
    autoLogin: process.env.PAYLOAD_AUTO_LOGIN === 'true' ? {
      email: 'admin@example.com',
      password: 'admin',
      prefillOnly: true,
    } : false,
  },
  collections: [Users, Podcasts, Media],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'YOUR-SECRET-HERE',
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || 'mongodb://localhost:27017/podcast-cms',
  }),
  cors: [
    process.env.FRONTEND_URL || 'http://localhost:3000',
    'http://localhost:8080',
    'http://127.0.0.1:8080',
  ],
})
