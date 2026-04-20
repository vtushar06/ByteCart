#!/bin/bash
# =============================================================================
# ByteBazaar Setup Script
# =============================================================================

set -e

REPO_URL="https://github.com/vtushar06/ByteCart.git"
APP_DIR="/home/ubuntu/bytebazaar"
NGINX_CONF="/etc/nginx/sites-available/bytebazaar"
NODE_VERSION="20"

echo "ByteBazaar Setup Started"

sudo apt-get update -y
sudo apt-get install -y curl git nginx ufw

if ! command -v node &>/dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_${NODE_VERSION}.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi

if ! command -v pm2 &>/dev/null; then
  sudo npm install -g pm2
  pm2 startup systemd -u ubuntu --hp /home/ubuntu
fi

mkdir -p "$APP_DIR"
if [ -d "$APP_DIR/.git" ]; then
  cd "$APP_DIR" && git pull origin main
else
  git clone "$REPO_URL" "$APP_DIR"
  cd "$APP_DIR"
fi

cd "$APP_DIR/ecommerce_backend"

if [ ! -f ".env" ]; then
  cp .env.sample .env
fi

npm ci --omit=dev
npm run build

cd "$APP_DIR/ecommerce_frontend"

if [ ! -f ".env" ]; then
  cp .env.sample .env
fi

npm ci
npm run build

sudo mkdir -p /var/www/html/bytebazaar
sudo cp -r "$APP_DIR/ecommerce_frontend/dist/"* /var/www/html/bytebazaar/

if [ ! -f "$NGINX_CONF" ]; then
  sudo tee "$NGINX_CONF" > /dev/null <<'EOF'
server {
    listen 80;
    server_name _;

    root /var/www/html/bytebazaar;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /uploads/ {
        proxy_pass http://localhost:4000;
    }
}
EOF
  sudo ln -sf "$NGINX_CONF" /etc/nginx/sites-enabled/bytebazaar
  sudo nginx -t && sudo systemctl reload nginx
fi

cd "$APP_DIR/ecommerce_backend"
pm2 restart bytebazaar-backend 2>/dev/null || pm2 start dist/app.js --name bytebazaar-backend
pm2 save

sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw --force enable

echo "Setup Complete"
