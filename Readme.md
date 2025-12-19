# Ledger System Backend

This is a Ledger System backend built using Node.js, Express, and MongoDB.  
It supports role-based access, immutable ledger entries, and prevents duplicate entries.

## Features
- Create Ledger (Admin only)
- Read Ledger (Admin & Viewer)
- Immutable entries (no update/delete)
- Duplicate entry prevention
- Role-based access control
- Error handling

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- ES Modules (`import/export`)
- dotenv for environment variables

## Folder Structure
ledger-system/
├─ src/
│ ├─ config/
│ │ └─ db.js
│ ├─ models/
│ │ └─ ledger.model.js
│ ├─ controllers/
│ │ └─ ledger.controller.js
│ ├─ routes/
│ │ └─ ledger.routes.js
│ ├─ middleware/
│ │ ├─ auth.middleware.js
│ │ └─ error.middleware.js
│ ├─ app.js
│ └─ server.js
├─ .env
├─ package.json
└─ README.md


## Setup & Installation
1. Clone the repo:  
```bash
git clone https://github.com/Saif6767/Ledger_System.git
cd ledger-system

2. Install dependencies:
npm install

3. Create .env in root:
PORT=3001
MONGO_URI=mongodb://127.0.0.1:27017/ledgerDB

4. Start server (development mode):
npm run dev

Server runs on http://localhost:3000

API Endpoints

Headers:
x-role: admin or x-role: viewer

Create Ledger (Admin only)

POST /ledger
Body:
{
  "amount": 500,
  "note": "Test entry"
}


Get All Ledgers (Admin & Viewer)

GET /ledger

Get Ledger By ID (Admin & Viewer)

GET /ledger/:id
