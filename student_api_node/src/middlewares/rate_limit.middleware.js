const rate_limit = require("express-rate-limit");

const ai_rate_limiter = rate_limit({
    windowMs: 60 * 1000,
    limit: 1,

    handler: (req, res) => {
        return res.status(429).json({
            success: false,
            message: "Too many requests. Try again after 1 minute."
        });
    }
});

module.exports = ai_rate_limiter;