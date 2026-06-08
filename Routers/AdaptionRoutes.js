const express = require("express");
const router = express.Router();

// Temporary route handler
router.post("/apply", (req, res) => {
    res.json({ message: "Adoption application received", data: req.body });
});

router.get("/applications", (req, res) => {
    res.json({ message: "List of adoption applications" });
});

module.exports = router;