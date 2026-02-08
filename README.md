
# BloomScale - Marketing as a Subscription

A modern, high-performance marketing agency website built with React, Vite, and Express.

## Features

- **Frontend**: React + Vite + TypeScript
- **Styling**: TailwindCSS via internal design system
- **Backend**: Express + TypeScript
- **Security**: Helmet, CORS, Rate Limiting, Zod Validation
- **Lead Capture**: Custom modal & newsletter forms integrated with backend API

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

To run both the frontend (Vite) and backend (Express) in development mode:

1. Start the backend server:
   ```bash
   npm run server
   ```
   Server runs on http://localhost:3000

2. Start the frontend (in a separate terminal):
   ```bash
   npm run dev
   ```
   Frontend runs on http://localhost:5173 (proxies /api to 3000)

### Production Build

To build the application for production:

1. Build the frontend:
   ```bash
   npm run build
   ```
   This creates a `dist` folder.

2. Start the production server:
   ```bash
   # Make sure to compile TS server files first if not using ts-node in prod
   # For this setup we use ts-node for simplicity, or compile using tsc
   
   npm run server
   ```
   In production mode (`NODE_ENV=production`), the server serves the static files from `dist`.

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
```

## Security Measures

- **Helmet**: Sets various HTTP headers for security.
- **CORS**: Configured to allow requests from trusted origins.
- **Rate Limiting**: Limits repeated requests to public APIs.
- **Input Validation**: Zod schemas used to validate all incoming data.

## License

Private
