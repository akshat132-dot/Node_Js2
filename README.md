# Playing Card REST API (Express.js)

A simple Express.js REST API for managing a playing card collection in memory.

## Endpoints

- GET /health — service health
- GET /cards — list all cards
- POST /cards — add a new card
  - Body (JSON): { "suit": "Hearts|Diamonds|Clubs|Spades", "value": "A|2..10|J|Q|K" }
- GET /cards/:id — get a card by id
- DELETE /cards/:id — delete a card by id

Responses are JSON. Errors include appropriate HTTP status codes.

## Quick start

1. Install dependencies
2. Start the server

### Install

```powershell
npm install
```

### Run (development with hot-reload)

```powershell
npm run dev
```

### Run (production)

```powershell
npm start
```

Server runs at http://localhost:3000 by default.

## Example requests

- Add a card

```powershell
curl -X POST http://localhost:3000/cards -H "Content-Type: application/json" -d '{"suit":"Hearts","value":"A"}'
```

- List cards

```powershell
curl http://localhost:3000/cards
```

- Get by id

```powershell
curl http://localhost:3000/cards/1
```

- Delete by id

```powershell
curl -X DELETE http://localhost:3000/cards/1
```

## Notes

- Data is stored in-memory and resets when the server restarts.
- Duplicate suit+value is prevented with HTTP 409.
