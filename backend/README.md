# ICAIH 2026 Backend Setup

## 1) Install packages
```bash
cd backend
npm install
```

## 2) Configure MySQL
Create a `.env` file based on `.env.example`:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=conference_db
```

## 3) Create database
Option A: run `database.sql` in MySQL.

Option B: just run the backend. It will create the required tables automatically after connecting to the database.

## 4) Start the backend
```bash
npm start
```

## API Endpoints
- `POST /api/register`
- `POST /api/contact`
- `POST /api/sponsor-inquiry`
- `GET /api/register`
- `GET /api/contact`
- `GET /api/sponsor-inquiry`
- `GET /api/health`

## Sample JSON bodies
### Registration
```json
{
  "name": "Pavithra",
  "email": "pavithra@example.com",
  "phone": "+91 9876543210",
  "organization": "Myth Reality Technologies",
  "role": "Delegate",
  "category": "General"
}
```

### Contact
```json
{
  "name": "Pavithra",
  "email": "pavithra@example.com",
  "phone": "+91 9876543210",
  "subject": "Conference enquiry",
  "message": "Please share sponsorship details."
}
```

### Sponsor Inquiry
```json
{
  "companyName": "ABC Healthcare",
  "contactPerson": "Pavithra",
  "email": "pavithra@example.com",
  "phone": "+91 9876543210",
  "sponsorTier": "Gold Sponsor",
  "message": "Interested in sponsorship packages."
}
```
