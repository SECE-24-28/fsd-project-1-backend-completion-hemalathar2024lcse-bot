const express = require("express");
const router = express.Router();

router.get("/stats", (req, res) => {
    res.json({ 
        totalUsers: 1,
        totalProducts: 32,
        totalAdoptions: 0,
        pendingAdoptions: 0,
        unreadMessages: 0
    });
});

router.get("/users", (req, res) => {
    res.json({ users: [] });
});

module.exports = router;