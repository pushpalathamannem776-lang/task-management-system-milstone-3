
const errorMiddleware = (err, req, res, next) => {
    console.error(err.message);

    // Invalid MongoDB ID or date
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid ID or date format"
        });
    }

    // Validation errors
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    // Invalid JSON
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request"
        });
    }

    // Server error
    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

module.exports = errorMiddleware;
