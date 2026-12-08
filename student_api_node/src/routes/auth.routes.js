const express = require("express");
const router = express.Router();

const {
    register_user,
    login_user
} = require("../controllers/auth.controller");

// Register route
router.post("/register", register_user);

// Login route
router.post("/login", login_user);

module.exports = router;