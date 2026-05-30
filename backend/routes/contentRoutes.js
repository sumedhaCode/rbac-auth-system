const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

const {
  publicContent,
  userContent,
  adminContent
} = require("../controllers/contentController");

router.get("/public", publicContent);

router.get(
  "/user",
  verifyToken,
  checkRole("USER", "ADMIN"),
  userContent
);

router.get(
  "/admin",
  verifyToken,
  checkRole("ADMIN"),
  adminContent
);

module.exports = router;