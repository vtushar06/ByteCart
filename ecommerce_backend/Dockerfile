# Build Stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package.json and lockfile
COPY package*.json ./

# Install all dependencies (including dev dependencies for tsc)
RUN npm ci

# Copy source code
COPY . .

# Build TypeScript to the /dist directory
RUN npm run build

# Production Stage
FROM node:20-alpine AS runner

WORKDIR /app

# Only copy the essential package.json and dist folder from the builder stage
COPY package*.json ./
COPY --from=builder /app/dist ./dist

# Install ONLY production dependencies (reduces image size significantly)
RUN npm ci --omit=dev

# Create the uploads folder (since the app relies on it locally for fallback)
RUN mkdir -p uploads

# Expose backend API port
EXPOSE 4000

# Start compiled JS
CMD ["npm", "run", "start"]
