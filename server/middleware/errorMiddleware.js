class APIError extends Error {
  constructor(message, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (err.name === 'ValidationError') {
    err.statusCode = 400;
    err.status = 'fail';
    err.message = err.message.replace('Path `', '').replace('` is invalid.', '');
  }

  if (err.code === 11000) {
    err.statusCode = 400;
    err.status = 'fail';
    const field = Object.keys(err.keyPattern || err.keyValue || { email: 1 })[0];
    err.message = `${field} already exists. Please use a different one.`;
  }

  if (err.name === 'JsonWebTokenError') {
    err.statusCode = 401;
    err.status = 'fail';
    err.message = 'Invalid token. Please login again.';
  }

  if (err.name === 'TokenExpiredError') {
    err.statusCode = 401;
    err.status = 'fail';
    err.message = 'Token expired. Please login again.';
  }

  if (err.name === 'CastError') {
    err.statusCode = 400;
    err.status = 'fail';
    err.message = 'Invalid ID format';
  }

  res.status(err.statusCode).json({
    success: false,
    status: err.status,
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    status: 'fail',
    message: `Route ${req.originalUrl} not found`,
  });
};

export { APIError };
export default errorHandler;