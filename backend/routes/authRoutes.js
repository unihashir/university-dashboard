const express = require("express");
const controller = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", controller.signup);
router.post("/login", controller.login);
router.get("/me", authMiddleware, controller.me);
router.post("/me", authMiddleware, controller.me);

module.exports = router;
