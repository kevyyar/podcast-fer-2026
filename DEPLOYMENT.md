# Deployment Checklist

Use this checklist to deploy your podcast CMS to production.

## Pre-Deployment Checklist

### ✅ Code & Configuration

- [ ] All code is committed to git
- [ ] `npm run build` runs without errors
- [ ] Environment variables configured in `.env`
- [ ] `PAYLOAD_SECRET` changed from default
- [ ] `PAYLOAD_AUTO_LOGIN` set to `false`
- [ ] Database connection string updated for production
- [ ] CORS origins configured for production domain

### ✅ Security

- [ ] Strong admin passwords set
- [ ] SSL/TLS certificate installed
- [ ] HTTPS enforced
- [ ] Rate limiting configured
- [ ] Security headers configured
- [ ] Environment variables secured
- [ ] Database credentials secured
- [ ] Firewall rules configured

### ✅ Database

- [ ] Production MongoDB instance set up
- [ ] Database backups configured
- [ ] Connection string tested
- [ ] Database user has appropriate permissions
- [ ] Indexes created (automatic with Payload)

### ✅ Testing

- [ ] Admin panel accessible
- [ ] Can create podcasts
- [ ] Can upload images
- [ ] API endpoints working
- [ ] Frontend displays CMS data
- [ ] Mobile responsiveness tested
- [ ] Cross-browser compatibility tested

## Deployment Options

### Option 1: Vercel (Recommended for Next.js)

**Note:** Payload v3 with Next.js integration works best on Vercel.

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Set environment variables in Vercel dashboard:
   - `DATABASE_URI`
   - `PAYLOAD_SECRET`
   - `PAYLOAD_AUTO_LOGIN=false`

### Option 2: Railway

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login:
```bash
railway login
```

3. Initialize:
```bash
railway init
```

4. Deploy:
```bash
railway up
```

5. Add MongoDB:
```bash
railway add
# Select MongoDB
```

6. Set environment variables:
```bash
railway variables set PAYLOAD_SECRET=your-secret
railway variables set PAYLOAD_AUTO_LOGIN=false
```

### Option 3: Heroku

1. Install Heroku CLI:
```bash
npm install -g heroku
```

2. Login:
```bash
heroku login
```

3. Create app:
```bash
heroku create your-podcast-cms
```

4. Add MongoDB:
```bash
heroku addons:create mongolab:sandbox
```

5. Set environment variables:
```bash
heroku config:set PAYLOAD_SECRET=your-secret-here
heroku config:set PAYLOAD_AUTO_LOGIN=false
```

6. Deploy:
```bash
git push heroku main
```

### Option 4: DigitalOcean App Platform

1. Create new app in DigitalOcean
2. Connect your GitHub repository
3. Configure build settings:
   - Build Command: `npm run build`
   - Run Command: `npm start`
4. Add MongoDB managed database
5. Set environment variables in app settings
6. Deploy

### Option 5: VPS (Ubuntu)

1. SSH into your server:
```bash
ssh root@your-server-ip
```

2. Install Node.js:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. Install MongoDB:
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

4. Clone repository:
```bash
git clone your-repo-url
cd your-repo
```

5. Install dependencies:
```bash
npm install
```

6. Configure environment:
```bash
nano .env
# Set your production values
```

7. Build:
```bash
npm run build
```

8. Install PM2:
```bash
sudo npm install -g pm2
```

9. Start app:
```bash
pm2 start npm --name "podcast-cms" -- start
pm2 save
pm2 startup
```

10. Configure Nginx:
```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/podcast-cms
```

Add configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/podcast-cms /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

11. Install SSL with Let's Encrypt:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## MongoDB Setup Options

### Option A: MongoDB Atlas (Recommended)

1. Sign up at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create database user
4. Whitelist your IP (or 0.0.0.0/0 for development)
5. Get connection string
6. Update `.env`:
```env
DATABASE_URI=mongodb+srv://username:password@cluster.mongodb.net/podcast-cms?retryWrites=true&w=majority
```

### Option B: DigitalOcean Managed MongoDB

1. Create managed database in DigitalOcean
2. Get connection string
3. Update `.env`

### Option C: Self-Hosted MongoDB

1. Install MongoDB on your server (see VPS instructions above)
2. Use local connection:
```env
DATABASE_URI=mongodb://localhost:27017/podcast-cms
```

## Post-Deployment Checklist

### ✅ Verification

- [ ] Website loads at production URL
- [ ] Admin panel accessible at `/admin`
- [ ] Can log in with admin credentials
- [ ] Can create new podcast
- [ ] Can upload images
- [ ] Images display correctly
- [ ] API endpoints return data
- [ ] Frontend shows CMS data
- [ ] All links work
- [ ] Mobile version works

### ✅ Performance

- [ ] Page load time < 3 seconds
- [ ] Images optimized and loading
- [ ] API response time < 500ms
- [ ] No console errors
- [ ] No broken links

### ✅ SEO

- [ ] Meta tags present
- [ ] OpenGraph tags configured
- [ ] Sitemap generated
- [ ] Robots.txt present
- [ ] Analytics installed

### ✅ Monitoring

- [ ] Error tracking set up (Sentry, etc.)
- [ ] Uptime monitoring configured
- [ ] Database backup schedule verified
- [ ] Log aggregation set up
- [ ] Alert notifications configured

### ✅ Documentation

- [ ] Admin user guide shared with team
- [ ] Deployment notes documented
- [ ] Backup/restore procedures documented
- [ ] Emergency contacts listed

## Environment Variables Reference

### Required
```env
DATABASE_URI=mongodb://...
PAYLOAD_SECRET=your-secret-key
```

### Optional
```env
PORT=3000
PAYLOAD_AUTO_LOGIN=false
FRONTEND_URL=https://yourdomain.com
```

## Backup & Restore

### Backup MongoDB

```bash
mongodump --uri="mongodb://localhost:27017/podcast-cms" --out=./backup
```

### Restore MongoDB

```bash
mongorestore --uri="mongodb://localhost:27017/podcast-cms" ./backup/podcast-cms
```

### Backup Media Files

```bash
tar -czf media-backup.tar.gz media/
```

### Restore Media Files

```bash
tar -xzf media-backup.tar.gz
```

## Scaling Considerations

### Database
- Enable MongoDB replication
- Set up sharding for large datasets
- Configure connection pooling
- Add read replicas

### Application
- Run multiple instances with load balancer
- Enable caching (Redis)
- Use CDN for static assets
- Optimize database queries

### Media Storage
- Move to S3/CloudFlare R2 for scalability
- Configure CDN for images
- Enable image compression
- Implement lazy loading

## Troubleshooting

### Issue: Can't connect to database

**Solution:**
- Check `DATABASE_URI` is correct
- Verify MongoDB is running
- Check firewall rules
- Verify network connectivity

### Issue: Admin panel not loading

**Solution:**
- Check server logs: `pm2 logs`
- Verify build completed: `npm run build`
- Check port availability
- Verify Nginx configuration

### Issue: Images not uploading

**Solution:**
- Check `media/` directory exists and is writable
- Verify disk space available
- Check file size limits
- Review upload permissions

### Issue: High memory usage

**Solution:**
- Check for memory leaks
- Optimize database queries
- Enable caching
- Increase server resources

## Support

If you encounter issues:
1. Check the logs
2. Review error messages
3. Search [Payload CMS docs](https://payloadcms.com/docs)
4. Ask in [Payload Discord](https://discord.com/invite/payload)
5. Check GitHub issues

## Rollback Plan

If deployment fails:

1. Identify the issue
2. Check logs for errors
3. If critical, rollback:
```bash
git revert HEAD
git push
# Redeploy previous version
```

4. Restore database backup if needed:
```bash
mongorestore --uri="your-db-uri" ./backup/podcast-cms
```

## Success!

Once all checklist items are complete:
- ✅ Your podcast CMS is live
- ✅ Admins can manage content
- ✅ Visitors can see podcasts
- ✅ System is monitored
- ✅ Backups are running

## Next Steps

1. Train your team on the admin panel
2. Add initial podcast content
3. Monitor performance
4. Gather user feedback
5. Plan future improvements

---

**Need Help?** Refer to [SETUP.md](./SETUP.md) for detailed configuration or [README.md](./README.md) for API documentation.
