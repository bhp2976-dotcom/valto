# Valto API - QR Code Email Service

A scalable API service for generating QR codes with parking details and sending them via email.

## Features

- ✅ QR code generation with embedded parking details
- ✅ Professional email template with QR code
- ✅ Input validation
- ✅ Scalable architecture (routes, services, validators)
- ✅ Error handling

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env
```

3. Update `.env` with your email credentials:

```
PORT=3000
EMAIL=your-email@gmail.com
PASSWORD=your-app-password
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
BASE_URL=http://localhost:3000
```

**Important:**

- For **local development**: `BASE_URL=http://localhost:3000`
- For **production deployment**: `BASE_URL=https://yourdomain.com` (REQUIRED - no localhost fallback in production)
- The `BASE_URL` must include the protocol (`http://` or `https://`)

## API Endpoints

### POST `/api/send-email`

Send email with QR code containing parking details.

**Request Body:**

```json
{
  "username": "John Doe",
  "email": "john@example.com",
  "valtoPersonContactno": "1234567890",
  "valtopersonname": "Valto Staff",
  "carnumber": "ABC123",
  "parkedlocation": "Parking Lot A, Slot 5"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Email sent successfully with QR code",
  "data": {
    "email": "john@example.com",
    "messageId": "message-id"
  }
}
```

### GET `/health`

Health check endpoint.

### GET `/email/verify`

Verify email service configuration.

### GET `/parking/:encodedData`

Display parking details page when QR code is scanned. This route is automatically used by the QR code.

### GET `/parking/:encodedData`

Display parking details page when QR code is scanned. This route is automatically used by the QR code.

## Project Structure

```
valto/
├── config.js              # Configuration
├── server.js              # Main server file
├── routes/
│   ├── emailRoutes.js    # Email routes
│   └── parkingRoutes.js   # Parking details page routes
├── services/
│   ├── emailService.js      # Email service
│   ├── qrService.js         # QR code service
│   └── parkingPageService.js # Parking page template service
├── validators/
│   └── emailValidator.js # Input validation
└── package.json
```

## Running the Server

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

## QR Code Functionality

When the QR code is scanned, it opens a designed web page displaying all parking details. The QR code contains a URL that points to `/parking/:encodedData` route, which decodes and displays the parking information in a format matching the email template design.

### QR Code Data Format

The QR code URL contains encoded JSON with the following structure:

```json
{
  "username": "John Doe",
  "email": "john@example.com",
  "valtoPersonContactno": "1234567890",
  "valtopersonname": "Valto Staff",
  "carnumber": "ABC123",
  "parkedlocation": "Parking Lot A, Slot 5",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

When scanned, users see a responsive, mobile-friendly page with:

- All parking details in a clean layout
- Formatted timestamp
- Professional Valto branding
- Responsive design for all devices
