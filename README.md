
# Language Factory Stage-1 Backend (Text-only)

This backend handles the full Stage-1 logic of your Language Factory:
- Reason
- B/C
- Sequences
- Entry (Text only)
- System Status

## Setup

1. Install dependencies
   ```bash
   npm install
   ```
2. Configure `.env`
   ```bash
   cp .env.example .env
   ```
3. Initialize schema
   ```bash
   psql -U postgres -d dictionarydb -f sql/001_schema.sql
   ```
4. Run server
   ```bash
   npm run dev
   ```
Server will run on port **8790**.

## Endpoints

### POST /stage1/reason:create
```json
{ "slug": "dictionary" }
```

### POST /stage1/bc:upsert
```json
{ "reason_slug": "dictionary", "bKey": "V", "bVal": "Verb", "cVal": "verb" }
```

### POST /stage1/sequences:save
```json
{ "reason_slug": "dictionary", "tokens": ["V","1","D","1","E","1"] }
```

### POST /stage1/text:upsert
```json
{
  "reason": "dictionary",
  "rows": [
    { "identifiercode": "go-V-1-D-1", "output_value": "To move." },
    { "identifiercode": "go", "output_value": "go" } // skipped (no '-')
  ]
}
```

### GET /stage1/system:status
Lists all reasons created.

---
