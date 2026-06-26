# Dog Registration Backend

Express + MongoDB API for the React dog form.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env` from `.env.example`:

   ```bash
   copy .env.example .env
   ```

3. Start MongoDB with Docker from the project root:

   ```bash
   cd D:\merninterviewapp
   docker compose up -d mongo
   ```

   This creates the `dog_form` database and `dogs` collection with MongoDB JSON-schema validation.

4. Run the API:

   ```bash
   npm run dev
   ```

## Endpoints

- `GET /api/health`
- `POST /api/register-dog`
- `GET /api/dogs`
