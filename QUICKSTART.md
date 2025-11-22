# Quick Start Guide

Get your podcast CMS up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MongoDB running (local or Atlas)

## 5-Minute Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Database

Edit `.env` file:

```env
DATABASE_URI=mongodb://localhost:27017/podcast-cms
PAYLOAD_SECRET=change-this-to-a-secure-random-string
PORT=3000
PAYLOAD_AUTO_LOGIN=true
```

> **Note:** If you don't have MongoDB installed locally, sign up for free at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and use their connection string.

### 3. Start the Development Server

```bash
npm run dev
```

### 4. Access the Admin Panel

Open your browser and go to:
```
http://localhost:3000/admin
```

Create your first admin account when prompted.

### 5. Add Your First Podcast

1. Click "Podcasts" in the sidebar
2. Click "Create New"
3. Fill in:
   - Title (required)
   - Description (required)
   - Guest Name (optional)
   - Duration (optional)
   - Upload an image (optional)
   - Add YouTube, Spotify, Facebook links (optional)
4. Click "Save"

### 6. View Your Website

Visit:
```
http://localhost:3000
```

Your podcast will now appear on the site!

## Optional: Seed Sample Data

To populate the CMS with sample podcast episodes:

```bash
npm run seed
```

## What's Next?

- Read the full [SETUP.md](./SETUP.md) for deployment instructions
- Read [README.md](./README.md) for API documentation
- Customize the podcast fields in `src/collections/Podcasts.ts`
- Style your site in `assets/css/style.css`

## Troubleshooting

### MongoDB Connection Error

**Problem:** Can't connect to MongoDB

**Solution:**
- Make sure MongoDB is running: `brew services start mongodb-community` (macOS) or `sudo systemctl start mongodb` (Linux)
- Or use MongoDB Atlas (cloud) instead

### Port Already in Use

**Problem:** Port 3000 is already in use

**Solution:** Change the port in `.env`:
```env
PORT=3001
```

### Build Errors

**Problem:** TypeScript compilation errors

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## Support

For issues or questions, check out:
- [Payload CMS Documentation](https://payloadcms.com/docs)
- Full setup guide: [SETUP.md](./SETUP.md)
