# ByteBazaar API and Client Application

[![CI Pipeline](https://github.com/vtushar06/ByteCart/actions/workflows/ci.yml/badge.svg)](https://github.com/vtushar06/ByteCart/actions/workflows/ci.yml)
[![Deploy to EC2](https://github.com/vtushar06/ByteCart/actions/workflows/deploy.yml/badge.svg)](https://github.com/vtushar06/ByteCart/actions/workflows/deploy.yml)

A MERN e-commerce application platform for electronics. Built with production-grade CI/CD, automated testing, and AWS EC2 deployment.

## Architecture Structure

```
ByteBazaar/
├── ecommerce_frontend/
├── ecommerce_backend/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml
│   │   ├── deploy.yml
│   │   └── pr-lint.yml
│   └── dependabot.yml
├── scripts/
│   ├── setup.sh
│   └── deploy.sh
└── package.json
```

## Application Stack

- Frontend: React 18, Vite, TypeScript, Redux Toolkit, SASS
- Backend: Node.js, Express, TypeScript
- Database: MongoDB (Mongoose)
- Authentication: Firebase
- Payments: Stripe
- Storage: Cloudinary
- Testing: Vitest, React Testing Library, Jest, Supertest
- Code Quality: ESLint, Prettier
- Operations: GitHub Actions, AWS EC2, Nginx, PM2

## Application Features

- Product listing with search, category filtering, and pagination
- Cart and Wishlist workflows managed by Redux Toolkit
- Firebase Authentication for secure user credentialing
- Stripe payment integration API
- Customer order tracking
- Admin dashboard for managing products, orders, and customer data
- Application analytics and metrics interface
- Cloudinary integration for product media upload

## Development Setup

### System Prerequisites
- Node.js 20+
- MongoDB access
- Firebase project credentials
- Stripe development keys
- Cloudinary API keys

### Setup Project Workspace
```bash
git clone https://github.com/vtushar06/ByteCart.git
cd ByteCart
npm run install:all
```

### Environment Configurations

Backend (`ecommerce_backend/.env`):
```env
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net
PRODUCTS_PER_PAGE=8
STRIPE_KEY=sk_test_...
PORT=4000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Frontend (`ecommerce_frontend/.env`):
```env
VITE_FIREBASE_KEY=...
VITE_AUTH_DOMAIN=your-app.firebaseapp.com
VITE_PROJECT_ID=your-project-id
VITE_STORAGE_BUCKET=your-app.appspot.com
VITE_MESSAGING_SENDER_ID=123456789
VITE_APP_ID=1:123:web:abc
VITE_MEASUREMENT_ID=G-ABC123
VITE_STRIPE_KEY=pk_test_...
VITE_SERVER=http://localhost:4000
```

### Starting the Applications
```bash
cd ecommerce_backend && npm run build && npm run dev
cd ecommerce_frontend && npm run dev
```

## Running Tests

Execute test coverage logic across the monorepo:
```bash
npm run test:all
```

Isolated Backend tests:
```bash
cd ecommerce_backend
npm run test
npm run test:coverage
```

Isolated Frontend tests:
```bash
cd ecommerce_frontend
npm run test
npm run test:coverage
```

## Linting

```bash
npm run lint:all
npm run lint:fix
npm run format
```

## AWS EC2 Operations

### Initial EC2 Instance Configuration
```bash
ssh -i your-key.pem ubuntu@<EC2_PUBLIC_IP>
curl -o setup.sh https://raw.githubusercontent.com/vtushar06/ByteCart/main/scripts/setup.sh
chmod +x setup.sh
./setup.sh
```

### Automated GitHub Deployment Config
Required GitHub Actions Repository Secrets:
- `EC2_HOST`: EC2 Server IP
- `EC2_USER`: Default `ubuntu`
- `EC2_SSH_KEY`: Content of the assigned `.pem` key

## CI/CD Pipeline Order of Execution

1. Code Push to `main` branch.
2. `ci.yml` pipeline triggers.
3. Both Backend and Frontend dependency installs, lint validations, and test suites are evaluated.
4. Upon successful CI evaluation, `deploy.yml` pipeline pushes the updated bundles onto EC2 via SSH commands and restarts node services.

## License

ISC © ByteBazaar
