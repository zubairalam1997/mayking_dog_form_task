const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

const formatValidationErrors = (error) => {
  if (!error.errors) {
    return [];
  }

  return Object.values(error.errors).map((item) => item.message);
};

const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      message: "Invalid JSON payload",
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: formatValidationErrors(error),
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      message: `Invalid ${error.path}: ${error.value}`,
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      message: "Duplicate record",
      fields: Object.keys(error.keyValue || {}),
    });
  }

  const statusCode = error.statusCode || 500;
  const message = statusCode === 500 ? "Server error" : error.message;

  if (statusCode === 500) {
    console.error(error);
  }

  return res.status(statusCode).json({ message });
};

module.exports = {
  errorHandler,
  notFound,
};
