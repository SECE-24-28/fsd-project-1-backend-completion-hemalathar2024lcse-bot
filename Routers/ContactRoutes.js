const express = require("express");
const router = express.Router();
const {
    submitContact,
    getMessages,
    markAsRead,
} = require("../Controllers/ContactControllers");
const { authMiddleware, adminMiddleware } = require("../Middleware/AuthMiddleware");

router.post("/submit", submitContact);
router.get("/messages", authMiddleware, adminMiddleware, getMessages);
router.put("/messages/:id/read", authMiddleware, adminMiddleware, markAsRead);

module.exports = router;