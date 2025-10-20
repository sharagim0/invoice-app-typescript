## Invoice App (TypeScript)

A full-stack, production-ready Invoice application built with TypeScript on both the client and server. It showcases a clean architecture, strict typing, and modern tooling.

### Tech Stack
- Server: Node.js, Express, TypeScript, MongoDB, Mongoose, Zod, dotenv, ESLint, Prettier
- Client: React, TypeScript, Vite, TailwindCSS, Axios, ESLint, Prettier

### Features
- CRUD for invoices (`id`, `clientName`, `clientEmail`, `amount`, `status`, `dueDate`)
- REST API: `GET /api/invoices`, `POST /api/invoices`, `PUT /api/invoices/:id`, `DELETE /api/invoices/:id`
- Filter invoices by status on the UI (paid, pending, cancelled)
- Success/error notifications

### Local Development

Requires Node.js >= 18.17 (or >= 20.5). If needed, install via nvm:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh"
nvm install --lts
nvm use --lts
```

1) Server

```bash
cd server
npm install
cp .env.example .env
# Set your MongoDB URI in .env
npm run dev
```

2) Client

```bash
cd client
npm install
npm run dev
```

The client expects the server at `http://localhost:4000`. You can change this in `client/src/utils/api.ts`.

### Environment Variables (server/.env)
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/invoice_app_ts
```

### Project Structure

```
invoice-app-typescript/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── types/
│   │   ├── utils/
│   │   └── main.tsx
│   ├── tsconfig.json
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── index.html
│
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── types/
│   │   └── index.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── .env.example
│
└── README.md
```

### Preview
Coming soon — screenshot placeholder.

### Notes
- The codebase follows strict TypeScript conventions and includes comments only where non-obvious.
- ESLint + Prettier configured for both server and client.


