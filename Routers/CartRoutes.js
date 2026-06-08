const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.json({ items: [], total: 0 });
});

router.post("/add", (req, res) => {
    res.json({ message: "Item added to cart", cart: [] });
});

router.delete("/clear", (req, res) => {
    res.json({ message: "Cart cleared" });
});

module.exports = router;