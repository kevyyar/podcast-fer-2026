# Payload CMS Setup Guide

This guide will walk you through setting up Payload CMS for managing podcast content.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up MongoDB

You need a MongoDB instance running. Choose one of these options:

#### Option A: Local MongoDB (Development)

Install and start MongoDB on your machine:

**macOS (using Homebrew):**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Debian:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

**Windows:**
Download and install from [MongoDB Download Center](https://www.mongodb.com/try/download/community)

#### Option B: MongoDB Atlas (Production/Development)

1. Sign up for free at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `.env` file with your connection string

### 3. Configure Environment Variables

Update the `.env` file:

```env
DATABASE_URI=mongodb://localhost:27017/podcast-cms
PAYLOAD_SECRET=your-secret-key-here-change-this
PORT=3000
PAYLOAD_AUTO_LOGIN=true  # Set to false in production
FRONTEND_URL=http://localhost:3000
```

**Important:** Change `PAYLOAD_SECRET` to a random secure string in production.

### 4. Start the Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`

### 5. Access the Admin Panel

1. Open your browser and go to `http://localhost:3000/admin`
2. Create your first admin user account
3. Log in to the admin panel

### 6. (Optional) Seed Sample Data

To populate the CMS with the sample podcast episodes:

```bash
npm run seed
```

## Using the CMS

### Adding a New Podcast

1. Log in to the admin panel at `http://localhost:3000/admin`
2. Click on "Podcasts" in the left sidebar
3. Click "Create New" button
4. Fill in the form:
   - **Title**: Episode title (required)
   - **Description**: Brief description (required)
   - **Guest Name**: Name of the podcast guest (optional)
   - **Duration**: Episode length, e.g., "42 min" (optional)
   - **Podcast Image**: Upload a cover image (optional, recommended 800x800px)
   - **Podcast Links**:
     - YouTube URL (optional)
     - Spotify URL (optional)
     - Facebook URL (optional)
5. Click "Save" or "Save and Publish"

### Uploading Images

1. When adding/editing a podcast, click on "Podcast Image" field
2. Click "Choose from existing" or "Upload new"
3. For new uploads:
   - Click "Upload a file"
   - Select your image (recommended: 800x800px, JPG/PNG)
   - Add alt text for accessibility
   - Click "Save"

### Managing Existing Podcasts

1. Go to "Podcasts" in the sidebar
2. Click on any podcast to edit
3. Make your changes
4. Click "Save" to update

### Deleting a Podcast

1. Open the podcast you want to delete
2. Click "Delete" button at the bottom
3. Confirm deletion

## Frontend Integration

The frontend automatically fetches podcast data from the CMS. The data flow is:

1. Page loads
2. JavaScript fetches from `/api/podcasts`
3. Displays CMS data or falls back to hardcoded episodes if CMS is unavailable

## API Endpoints

Payload CMS automatically generates REST and GraphQL APIs:

### REST API Examples

Get all podcasts:
```
GET http://localhost:3000/api/podcasts
```

Get podcasts with pagination:
```
GET http://localhost:3000/api/podcasts?limit=10&page=1
```

Get podcasts sorted by creation date (newest first):
```
GET http://localhost:3000/api/podcasts?sort=-createdAt
```

Get a specific podcast by ID:
```
GET http://localhost:3000/api/podcasts/{id}
```

### GraphQL API

GraphQL playground available at:
```
http://localhost:3000/api/graphql
```

Example query:
```graphql
query {
  Podcasts {
    docs {
      id
      title
      description
      guest
      duration
      image {
        url
        sizes {
          card {
            url
          }
        }
      }
      links {
        youtube
        spotify
        facebook
      }
    }
  }
}
```

## Production Deployment

### 1. Prepare for Production

Update `.env` for production:

```env
DATABASE_URI=your-production-mongodb-url
PAYLOAD_SECRET=secure-random-string-here
PORT=3000
PAYLOAD_AUTO_LOGIN=false
FRONTEND_URL=https://yourdomain.com
```

### 2. Build the Project

```bash
npm run build
```

### 3. Start the Production Server

```bash
npm start
```

### 4. Deploy Checklist

- [ ] Use a hosted MongoDB service (MongoDB Atlas, etc.)
- [ ] Set a strong `PAYLOAD_SECRET`
- [ ] Set `PAYLOAD_AUTO_LOGIN=false`
- [ ] Use HTTPS in production
- [ ] Set up proper CORS origins
- [ ] Create strong admin passwords
- [ ] Set up backups for your MongoDB database
- [ ] Configure environment variables in your hosting platform

## Troubleshooting

### Can't connect to MongoDB

**Error:** `MongoServerError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution:** Make sure MongoDB is running:
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB (macOS)
brew services start mongodb-community

# Start MongoDB (Linux)
sudo systemctl start mongodb
```

### Port already in use

**Error:** `Error: listen EADDRINUSE: address already in use :::3000`

**Solution:** Either kill the process using port 3000 or change the PORT in `.env`

```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or change PORT in .env
PORT=3001
```

### Images not loading

**Solution:** 
1. Check that the `media/` directory exists and is writable
2. Verify CORS settings in `payload.config.ts`
3. Check browser console for errors

### Admin panel not accessible

**Solution:**
1. Make sure the server is running (`npm run dev`)
2. Clear browser cache and cookies
3. Try accessing in incognito/private mode
4. Check console for errors

## Support

For more information, visit:
- [Payload CMS Documentation](https://payloadcms.com/docs)
- [Payload CMS Discord](https://discord.com/invite/payload)

## File Structure

```
project/
├── src/
│   ├── collections/
│   │   ├── Podcasts.ts      # Podcast collection schema
│   │   ├── Media.ts         # Media/upload collection
│   │   └── Users.ts         # Admin users
│   ├── payload.config.ts    # Main Payload configuration
│   ├── server.ts           # Express server
│   └── seed.ts             # Database seeding script
├── assets/
│   ├── css/
│   └── js/
│       └── main.js         # Frontend with CMS integration
├── media/                  # Uploaded files (created automatically)
├── .env                    # Environment variables
├── index.html             # Main website
└── package.json
```
