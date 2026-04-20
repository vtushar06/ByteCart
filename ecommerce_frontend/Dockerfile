# Build Stage
FROM node:20-alpine AS builder

WORKDIR /app

# Declare build arguments for frontend environment variables
ARG VITE_FIREBASE_KEY
ARG VITE_AUTH_DOMAIN
ARG VITE_PROJECT_ID
ARG VITE_STORAGE_BUCKET
ARG VITE_MESSAGING_SENDER_ID
ARG VITE_APP_ID
ARG VITE_MEASUREMENT_ID
ARG VITE_STRIPE_KEY
ARG VITE_SERVER

# Set ENV so Vite can bake them into the build
ENV VITE_FIREBASE_KEY=$VITE_FIREBASE_KEY
ENV VITE_AUTH_DOMAIN=$VITE_AUTH_DOMAIN
ENV VITE_PROJECT_ID=$VITE_PROJECT_ID
ENV VITE_STORAGE_BUCKET=$VITE_STORAGE_BUCKET
ENV VITE_MESSAGING_SENDER_ID=$VITE_MESSAGING_SENDER_ID
ENV VITE_APP_ID=$VITE_APP_ID
ENV VITE_MEASUREMENT_ID=$VITE_MEASUREMENT_ID
ENV VITE_STRIPE_KEY=$VITE_STRIPE_KEY
ENV VITE_SERVER=$VITE_SERVER

# Install deps
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build

# Production Stage (Nginx serving static files)
FROM nginx:alpine AS runner

# Remove default nginx index page
RUN rm -rf /usr/share/nginx/html/*

# Copy Vite build output to Nginx web root
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom Nginx configuration to support React Router (SPA fallback to index.html)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
