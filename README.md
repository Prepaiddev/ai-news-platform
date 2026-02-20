# AI Automated News Platform - Setup Guide

## 1. Prerequisites
- Node.js (v18+)
- MySQL Database
- PM2 (`npm install -g pm2`)
- Nginx (for reverse proxy)

## 2. Installation

1. **Clone & Install Dependencies**
   ```bash
   npm install
   cd frontend && npm install
   ```

2. **Database Setup**
   - Create a MySQL database named `ai_news_db`.
   - Copy `.env.example` to `.env` and fill in DB details.
   - Run backend once to sync tables:
     ```bash
     node server.js
     ```

3. **Frontend Build**
   ```bash
   cd frontend
   npm run build
   ```

## 3. Deployment (PM2)
Start both backend and frontend using PM2:
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## 4. CRON Jobs (Automation)
Add these lines to your crontab (`crontab -e`):

```bash
# Fetch RSS Feeds every 30 mins
*/30 * * * * /usr/bin/node /path/to/project/backend/cron/rssFetcher.js >> /path/to/project/logs/rss.log 2>&1

# Generate AI Articles every 45 mins
*/45 * * * * /usr/bin/node /path/to/project/backend/cron/aiGenerator.js >> /path/to/project/logs/ai.log 2>&1

# Fetch Trends every 4 hours
0 */4 * * * /usr/bin/node /path/to/project/backend/cron/trendingFetcher.js >> /path/to/project/logs/trends.log 2>&1
```

## 5. Nginx Config (Reverse Proxy)
Add to `/etc/nginx/sites-available/default`:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000; # Frontend
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:5000; # Backend
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```
