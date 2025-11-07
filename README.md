# Uzbekistan Subscribers Report (Node.js + Postgres + React)

Tech stack: Node.js (Express, Sequelize, pg), Postgres, React (Vite), Nginx, PM2.

## 1) Install Postgres and create DB
```
sudo apt-get update && sudo apt-get install -y postgresql
sudo -u postgres psql -c "CREATE USER ucell_user WITH PASSWORD 'change_me';"
sudo -u postgres psql -c "CREATE DATABASE ucell OWNER ucell_user;"
```

## 2) Backend setup
```
cd backend
cp .env.example .env  # edit creds if needed
npm install
```

## 3) Import Excel data
Ensure your Excel has headers `Region` and `Subscribers`.
```
node scripts/import_excel.js /path/to/your.xlsx
```

## 4) Run backend locally
```
npm run dev
# API at http://localhost:4000
```

## 5) Frontend setup
```
cd ../frontend
npm install
npm run dev
# open http://localhost:5173
```

## 6) Build frontend for production
```
npm run build
# Copy dist to server web root, e.g. /var/www/ucell-report
```

## 7) Nginx reverse proxy
See `deployment/nginx.conf.example`. Replace `YOUR_SERVER_IP` and enable site:
```
sudo cp deployment/nginx.conf.example /etc/nginx/sites-available/ucell-report
sudo ln -s /etc/nginx/sites-available/ucell-report /etc/nginx/sites-enabled/ucell-report
sudo nginx -t && sudo systemctl reload nginx
```

## 8) PM2 process for API
```
sudo npm i -g pm2
pm2 start deployment/ecosystem.config.js
pm2 save
pm2 status
```

## 9) Environment variables
You can use `backend/.env` or edit `deployment/ecosystem.config.js` env.

## 10) API endpoints
- GET `/api/health`
- GET `/api/report` → `{ byRegion: [{ region, total_subscribers }], totalUzbekistan }`

## Notes
- Adjust `backend/src/models/Subscriber.js` if your Excel contains additional columns.
- If CORS issues occur during local dev, set `CORS_ORIGIN=http://localhost:5173` in `backend/.env`.
