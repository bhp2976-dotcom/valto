const QRCode = require('qrcode');
const config = require('../config');

class QRService {
  static async generateQRCode(data, baseUrl = null) {
    try {
      const qrData = this.formatQRData(data);
      const url = this.generateParkingURL(qrData, baseUrl);
      
      console.log('Generating QR code with URL:', url);
      
      const qrCodeBuffer = await QRCode.toBuffer(url, {
        errorCorrectionLevel: 'H',
        type: 'png',
        quality: 1.0,
        margin: 3,
        width: 250,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });

      const qrCodeBase64 = qrCodeBuffer.toString('base64');
      
      console.log('QR code generated successfully, size:', qrCodeBuffer.length, 'bytes');
      
      return {
        buffer: qrCodeBuffer,
        base64: qrCodeBase64,
        dataUrl: `data:image/png;base64,${qrCodeBase64}`,
        url: url
      };
    } catch (error) {
      console.error('QR code generation error:', error);
      throw new Error(`QR code generation failed: ${error.message}`);
    }
  }

  static formatQRData(data) {
    return {
      username: data.username,
      email: data.email,
      valtoPersonContactno: data.valtoPersonContactno,
      valtopersonname: data.valtopersonname,
      carnumber: data.carnumber,
      parkedlocation: data.parkedlocation,
      timestamp: new Date().toISOString()
    };
  }

  static generateParkingURL(data, baseUrl = null) {
    let host = baseUrl || config.BASE_URL;
    
    if (!host) {
      if (process.env.NODE_ENV === 'production') {
        throw new Error('BASE_URL environment variable is required in production');
      }
      host = `http://localhost:${config.PORT}`;
    }
    
    const jsonData = JSON.stringify(data);
    const encodedData = Buffer.from(jsonData).toString('base64url');
    const url = `${host}/parking/${encodedData}`;
    
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      throw new Error('BASE_URL must include protocol (http:// or https://)');
    }
    
    return url;
  }

  static decodeParkingData(encodedData) {
    try {
      const decoded = Buffer.from(encodedData, 'base64url').toString('utf-8');
      const data = JSON.parse(decoded);
      return data;
    } catch (error) {
      console.error('Error decoding parking data:', error);
      throw new Error('Invalid QR code data');
    }
  }
}

module.exports = QRService;

