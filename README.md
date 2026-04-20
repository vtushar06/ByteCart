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

## AWS ECS & Container Operations

The application utilizes Docker inside an AWS Fargate (ECS) cluster for isolated, scalable container deployments. Local orchestration is mapped via `docker-compose.yml`.

### Local Docker Testing
To boot both containers connected locally:
```bash
docker-compose up --build
```
Ensure you provide a `.env` in the root (matching `.env.sample` fields) or the containers may crash dynamically on boot.

### Automated GitHub ECR → ECS Deployment Config

The deployment dynamically builds images, tags them per commit, and pushes to AWS ECR. It then injects those images into ECS task definitions.

Required GitHub Actions Repository Secrets:
- `AWS_ACCESS_KEY_ID`: IAM programmatic access key.
- `AWS_SECRET_ACCESS_KEY`: IAM programmatic secret constraint.
- *(Additionally, all Frontend variables mapped in `.env.sample` must be added as GitHub Secrets: e.g. `VITE_FIREBASE_KEY`, `VITE_APP_ID`, etc., because they are executed inside the Docker build process).*

## CI/CD Pipeline Order of Execution

1. Code Push to `main` branch.
2. `ci.yml` pipeline triggers: Backend/Frontend dependency installs, lint validations, tests.
3. Upon pass, `.github/workflows/ecs-deploy.yml` triggers.
4. Docker images build securely integrating frontend variables.
5. Images deploy onto `bytecart-backend` and `bytecart-frontend` via Amazon ECR.
6. Amazon ECS tasks are rendered with new SHAs dynamically.
7. Services automatically reboot replacing old containers with active healthy deployments.

## License

ISC © ByteBazaar
