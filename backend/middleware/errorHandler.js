module.exports = function errorHandler(error, _request, response, _next) {
  if (error.name === "ValidationError") {
    return response.status(400).json({ message: error.message });
  }
  console.error(error);
  return response.status(500).json({ message: "An unexpected server error occurred." });
};
