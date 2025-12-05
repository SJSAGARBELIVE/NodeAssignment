const router = require("express").Router();
const auth = require("../middleware/authMiddleware.js");
const { profile } = require("../Controller/userController.js");

router.get("/profile", auth, profile);

module.exports = router;
