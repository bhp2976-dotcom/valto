const express = require('express');
const router = express.Router();
const { validateEmailPayload } = require('../validators/emailValidator');
const emailService = require('../services/emailService');

router.post('/send-email', validateEmailPayload, async (req, res) => {
  try {
    const data = req.validatedData;
    
    const result = await emailService.sendEmailWithQR(data);
    
    res.status(200).json({
      success: true,
      message: 'Email sent successfully with QR code',
      data: {
        email: data.email,
        messageId: result.messageId,
        qrUrl: result.qrUrl
      }
    });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: error.message
    });
  }
});

module.exports = router;

