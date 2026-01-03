const nodemailer = require('nodemailer');
const config = require('../config');
const QRService = require('./qrService');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: config.EMAIL_HOST,
      port: config.EMAIL_PORT,
      secure: false,
      auth: {
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASSWORD
      }
    });
  }

  generateEmailTemplate(data) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Valto Parking Details</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f4f4f4;
            padding: 20px;
        }
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #ffffff;
            padding: 30px 20px;
            text-align: center;
        }
        .header h1 {
            font-size: 28px;
            margin-bottom: 10px;
        }
        .header p {
            font-size: 16px;
            opacity: 0.9;
        }
        .content {
            padding: 30px 20px;
        }
        .details-section {
            background-color: #f8f9fa;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 25px;
        }
        .details-section h2 {
            color: #333333;
            font-size: 20px;
            margin-bottom: 15px;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
        }
        .detail-row {
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid #e0e0e0;
        }
        .detail-row:last-child {
            border-bottom: none;
        }
        .detail-label {
            font-weight: 600;
            color: #555555;
            flex: 1;
        }
        .detail-value {
            color: #333333;
            flex: 1;
            text-align: right;
        }
        .qr-section {
            text-align: center;
            padding: 30px 20px;
            background-color: #ffffff;
            border: 2px dashed #667eea;
            border-radius: 8px;
            margin: 25px 0;
        }
        .qr-section h3 {
            color: #333333;
            font-size: 18px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        .qr-code {
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 15px;
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            margin: 0 auto;
            width: fit-content;
        }
        .qr-code img {
            width: 250px;
            height: 250px;
            display: block;
            margin: 0 auto;
            object-fit: contain;
        }
        .footer {
            background-color: #f8f9fa;
            padding: 20px;
            text-align: center;
            color: #666666;
            font-size: 14px;
        }
        .footer p {
            margin: 5px 0;
        }
        .note {
            background-color: #fff3cd;
            border-left: 4px solid #ffc107;
            padding: 15px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .note p {
            color: #856404;
            margin: 0;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="header">
            <h1>🚗 Valto Parking</h1>
            <p>Your Parking Details & QR Code</p>
        </div>
        <div class="content">
            <div class="details-section">
                <h2>Parking Information</h2>
                <div class="detail-row">
                    <span class="detail-label">Username:</span>
                    <span class="detail-value">${data.username}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Email:</span>
                    <span class="detail-value">${data.email}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Car Number:</span>
                    <span class="detail-value">${data.carnumber}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Valto Person Name:</span>
                    <span class="detail-value">${data.valtopersonname}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Valto Person Contact Number:</span>
                    <span class="detail-value">${data.valtoPersonContactno}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Parked Location:</span>
                    <span class="detail-value">${data.parkedlocation}</span>
                </div>
            </div>

            <div class="qr-section">
                <h3>📱 Scan QR Code</h3>
                <div class="qr-code">
                    <img src="cid:qrcode@valto" alt="QR Code" />
                </div>
                <p style="margin-top: 20px; color: #666; font-size: 14px;">
                    Scan this QR code to view your parking details
                </p>
            </div>

            <div class="note">
                <p><strong>Note:</strong> Please keep this QR code safe. You may need it for verification purposes.</p>
            </div>
        </div>
        <div class="footer">
            <p><strong>Valto Parking Services</strong></p>
            <p>Thank you for using our service</p>
            <p style="margin-top: 10px; font-size: 12px;">This is an automated email. Please do not reply.</p>
        </div>
    </div>
</body>
</html>
    `;
  }

  async sendEmailWithQR(data) {
    try {
      const baseUrl = config.BASE_URL;
      const qrCode = await QRService.generateQRCode(data, baseUrl);
    
      
      const htmlContent = this.generateEmailTemplate(data);

      const mailOptions = {
        from: `"Valto Parking" <${config.EMAIL_USER}>`,
        to: data.email,
        subject: `Valto Parking Details - ${data.carnumber}`,
        html: htmlContent,
        attachments: [
          {
            filename: 'qrcode.png',
            content: qrCode.buffer,
            cid: 'qrcode@valto',
            contentType: 'image/png',
            contentDisposition: 'inline'
          }
        ]
      };

      const info = await this.transporter.sendMail(mailOptions);
      
      return {
        success: true,
        messageId: info.messageId,
        qrCode: qrCode.base64,
        qrUrl: qrCode.url
      };
    } catch (error) {
      throw new Error(`Email sending failed: ${error.message}`);
    }
  }

  async verifyConnection() {
    try {
      await this.transporter.verify();
      return true;
    } catch (error) {
      return false;
    }
  }
}

module.exports = new EmailService();

