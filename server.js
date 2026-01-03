// const express = require('express');
// const cors = require('cors');
// const config = require('./config');
// const emailRoutes = require('./routes/emailRoutes');
// const parkingRoutes = require('./routes/parkingRoutes');
// const emailService = require('./services/emailService');

// const app = express();

// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.get('/health', (req, res) => {
//   res.json({
//     success: true,
//     message: 'Valto API is running',
//     timestamp: new Date().toISOString()
//   });
// });

// app.get('/email/verify', async (req, res) => {
//   try {
//     const isConnected = await emailService.verifyConnection();
//     if (isConnected) {
//       res.json({
//         success: true,
//         message: 'Email service is configured correctly'
//       });
//     } else {
//       res.status(500).json({
//         success: false,
//         message: 'Email service configuration error'
//       });
//     }
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Email verification failed',
//       error: error.message
//     });
//   }
// });

// app.use('/', parkingRoutes);
// app.use('/api', emailRoutes);

// app.use((err, req, res, next) => {
//   console.error('Error:', err);
//   res.status(500).json({
//     success: false,
//     message: 'Internal server error',
//     error: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
//   });
// });

// app.use((req, res) => {
//   res.status(404).json({
//     success: false,
//     message: 'Route not found'
//   });
// });

// const PORT = config.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`🚀 Valto API server running on port ${PORT}`);
//   console.log(`📧 Email service: ${config.EMAIL_USER ? 'Configured' : 'Not configured'}`);
// });

// module.exports = app;

const express = require('express');
const cors = require('cors');
const config = require('./config');
const emailRoutes = require('./routes/emailRoutes');
const parkingRoutes = require('./routes/parkingRoutes');
const emailService = require('./services/emailService');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Valto API is running',
    timestamp: new Date().toISOString()
  });
});

// Email verification
app.get('/email/verify', async (req, res) => {
  try {
    const isConnected = await emailService.verifyConnection();

    if (isConnected) {
      return res.json({
        success: true,
        message: 'Email service is configured correctly'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Email service configuration error'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Email verification failed',
      error: error.message
    });
  }
});

// Routes
app.use('/', parkingRoutes);
app.use('/api', emailRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development'
      ? err.message
      : 'Something went wrong'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// 🔴 IMPORTANT FOR VERCEL
// ❌ REMOVE app.listen()
// ✅ EXPORT app only

module.exports = app;
