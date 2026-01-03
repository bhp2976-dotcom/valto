const express = require('express');
const router = express.Router();
const QRService = require('../services/qrService');
const ParkingPageService = require('../services/parkingPageService');

router.get('/parking/:encodedData', (req, res) => {
  try {
    const { encodedData } = req.params;
    if (!encodedData) {
      throw new Error('Missing encoded data');
    }
    const parkingData = QRService.decodeParkingData(encodedData);
    const htmlPage = ParkingPageService.generateParkingPage(parkingData);
    res.setHeader('Content-Type', 'text/html');
    res.send(htmlPage);
  } catch (error) {
    console.error('Error rendering parking page:', error);
    res.status(400).send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Error - Valto Parking</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            margin: 0;
          }
          .error-container {
            background: white;
            padding: 40px;
            border-radius: 10px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          }
          h1 { color: #e74c3c; margin-bottom: 20px; }
          p { color: #666; }
        </style>
      </head>
      <body>
        <div class="error-container">
          <h1>⚠️ Invalid QR Code</h1>
          <p>This QR code is invalid or corrupted. Please scan a valid Valto parking QR code.</p>
        </div>
      </body>
      </html>
    `);
  }
});

module.exports = router;

