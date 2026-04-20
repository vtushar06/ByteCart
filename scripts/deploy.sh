#!/bin/bash
# =============================================================================
# ByteBazaar Deploy Script
# =============================================================================

set -e

APP_DIR="/home/ubuntu/bytebazaar"

echo "Deploying latest version"

cd "$APP_DIR"

git pull origin main

cd "$APP_DIR/ecommerce_backend"
npm ci --omit=dev
npm run build

cd "$APP_DIR/ecommerce_frontend"
npm ci
npm run build

sudo cp -r dist/* /var/www/html/bytebazaar/

cd "$APP_DIR/ecommerce_backend"
pm2 restart bytebazaar-backend || pm2 start dist/app.js --name bytebazaar-backend
pm2 save

echo "Deployment Complete"
