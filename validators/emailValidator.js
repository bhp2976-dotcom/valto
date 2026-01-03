const Joi = require('joi');

const emailSchema = Joi.object({
  username: Joi.string().trim().min(1).max(100).required()
    .messages({
      'string.empty': 'Username is required',
      'any.required': 'Username is required'
    }),
  email: Joi.string().email().trim().required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
  valtoPersonContactno: Joi.string().trim().pattern(/^[0-9]{10,15}$/).required()
    .messages({
      'string.pattern.base': 'Valto person contact number must be 10-15 digits',
      'any.required': 'Valto person contact number is required'
    }),
  valtopersonname: Joi.string().trim().min(1).max(100).required()
    .messages({
      'string.empty': 'Valto person name is required',
      'any.required': 'Valto person name is required'
    }),
  carnumber: Joi.string().trim().min(1).max(50).required()
    .messages({
      'string.empty': 'Car number is required',
      'any.required': 'Car number is required'
    }),
  parkedlocation: Joi.string().trim().min(1).max(200).required()
    .messages({
      'string.empty': 'Parked location is required',
      'any.required': 'Parked location is required'
    })
});

const validateEmailPayload = (req, res, next) => {
  const { error, value } = emailSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }));

    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  req.validatedData = value;
  next();
};

module.exports = { validateEmailPayload };

