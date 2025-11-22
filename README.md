# Podcast Marketing Site with Payload CMS

A Spanish-language podcast marketing site with integrated Payload CMS for managing podcast content.

## Features

- **Payload CMS Integration**: Manage podcast episodes through an admin panel
- **Podcast Fields**: 
  - Title
  - Description
  - Image upload
  - Links (YouTube, Spotify, Facebook)
- **Responsive Design**: Works across all devices
- **Smooth Animations**: Motion One animations for engaging user experience

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally or remote instance)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up your environment variables:
   - Copy `.env.example` to `.env`
   - Update `DATABASE_URI` with your MongoDB connection string
   - Update `PAYLOAD_SECRET` with a secure random string

3. Start MongoDB (if running locally):
```bash
mongod
```

### Development

Run the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`
The admin panel will be available at `http://localhost:3000/admin`

### Building for Production

1. Build the TypeScript code:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## Admin Panel

### First Time Setup

1. Navigate to `http://localhost:3000/admin`
2. Create your first admin user
3. Start adding podcasts!

### Adding Podcasts

1. Log in to the admin panel
2. Navigate to "Podcasts" in the sidebar
3. Click "Create New"
4. Fill in the podcast details:
   - **Title**: The episode title
   - **Description**: A brief description of the episode
   - **Image**: Upload a cover image (recommended: 800x800px)
   - **Links**: Add URLs for YouTube, Spotify, and Facebook

### Managing Media

All uploaded images are stored in the `media/` directory and can be managed through the "Media" collection in the admin panel.

## API Endpoints

The Payload CMS automatically creates REST and GraphQL APIs:

- **REST API**: `http://localhost:3000/api/podcasts`
- **GraphQL**: `http://localhost:3000/api/graphql`

### Fetching Podcasts

Get all podcasts:
```
GET /api/podcasts
```

Get a specific podcast:
```
GET /api/podcasts/:id
```

Get with pagination and sorting:
```
GET /api/podcasts?limit=10&sort=-createdAt
```

## Project Structure

```
/
├── assets/
│   ├── css/
│   │   └── style.css         # Site styles
│   └── js/
│       ├── main.js            # Frontend JavaScript with CMS integration
│       └── api.js             # API helper functions
├── src/
│   ├── collections/
│   │   ├── Podcasts.ts        # Podcasts collection schema
│   │   ├── Media.ts           # Media collection for uploads
│   │   └── Users.ts           # Admin users collection
│   ├── payload.config.ts      # Payload CMS configuration
│   └── server.ts              # Express server setup
├── media/                     # Uploaded images (gitignored)
├── index.html                 # Main website
├── .env                       # Environment variables (gitignored)
└── package.json               # Dependencies and scripts
```

## Environment Variables

- `DATABASE_URI`: MongoDB connection string
- `PAYLOAD_SECRET`: Secret key for JWT tokens
- `PORT`: Server port (default: 3000)
- `PAYLOAD_AUTO_LOGIN`: Enable auto-login for development (default: false)
- `FRONTEND_URL`: Frontend URL for CORS (default: http://localhost:3000)

## Deployment

### MongoDB Setup

For production, use a hosted MongoDB service like:
- MongoDB Atlas (free tier available)
- DigitalOcean Managed MongoDB
- AWS DocumentDB

### Deploy to Production

1. Set production environment variables
2. Build the project: `npm run build`
3. Start with `npm start`
4. Make sure MongoDB is accessible from your server

## Security Notes

- Change the `PAYLOAD_SECRET` in production
- Set `PAYLOAD_AUTO_LOGIN` to `false` in production
- Use strong passwords for admin accounts
- Keep your `.env` file secure and never commit it

## License

ISC
