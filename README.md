# MERN Dog Registration App

Full-stack dog registration app with:

- React frontend
- Express backend
- MongoDB with Mongoose schema
- Docker Compose for local MongoDB

## Project Structure

```text
backend/       Express API and MongoDB schema
dog_form/      React frontend
mongo-init/    MongoDB collection validation script
```

## Run MongoDB

```bash
docker compose up -d mongo
```

Or with the minimal Mongo compose file:

```bash
docker compose -f mongo-compose.yml up -d
```

## Run Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

## Run Frontend

```bash
cd dog_form
npm install
npm start
```

Frontend runs at:

```text
http://localhost:3000
```

## Environment

Create `backend/.env` from `backend/.env.example`.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/dog_form
CLIENT_ORIGIN=http://localhost:3000
```

## API

- `GET /api/health`
- `POST /api/register-dog`
- `GET /api/dogs`
