const express = require('express');
const dotenv = require('dotenv').config();
const connectDB = require('./config/dbConnection');
const constants = require('./constants');

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  switch (statusCode) {
    case constants.NOT_FOUND:
      res.status(statusCode).json({
        title: 'Not Found',
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
      });
      break;
    case constants.UNAUTHORIZED:
      res.status(statusCode).json({
        title: 'Unauthorized',
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
      });
      break;
    case constants.SERVER_ERROR:
      res.status(statusCode).json({
        title: 'Server Error',
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
      });
      break;
    case constants.FORBIDDEN:
      res.status(statusCode).json({
        title: 'Forbidden',
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
      });
      break;
    case constants.VALIDATION_ERROR:
      res.status(statusCode).json({
        title: 'Validation Failed',
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
      });
      break;
    default:
      console.log('No error, all good!');
      break;
  }
};

const app = express();

connectDB();

app.use(express.json());
app.use('/api/contacts', require('./Routes/contactRoutes'));
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});