require('dotenv').config();

module.exports = {
    PORT: process.env.PORT || 3000,
    EMAIL_USER: process.env.EMAIL,
    EMAIL_PASSWORD: process.env.PASSWORD,
    EMAIL_HOST: process.env.EMAIL_HOST || 'smtp.gmail.com',
    EMAIL_PORT: process.env.EMAIL_PORT || 587,
    BASE_URL: process.env.BASE_URL || (process.env.NODE_ENV === 'production' ? null : `http://localhost:${process.env.PORT || 3000}`)
};