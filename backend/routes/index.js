const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.json({ message: "Welcome to Boost Comm API" });
});

module.exports = router;
