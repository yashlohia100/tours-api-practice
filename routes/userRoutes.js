const express = require("express");
const authController = require("../controllers/authController");
const userCotroller = require("../controllers/userCotroller");

const router = express.Router();

router.post("/signup", authController.signup);
router.post("/login", authController.login);

router.post("/forgotPassword", authController.forgotPassword);
router.patch("/resetPassword/:token", authController.resetPassword);

router.patch(
  "/updatePassword",
  authController.protect,
  authController.updatePassword
);

router.route("/").get(userCotroller.getAllUsers);

module.exports = router;
