const express = require("express");
const router = express.Router();
const User = require("../models/User");
const wrapaync = require("../utils/WrapAsync.js");
const passport = require("passport");
const { saveredirectUrl } = require("../middleware.js");
const userController=require('../Controller/user.js')

router.route('/signup')
.get( userController.renderSignupform)
.post( wrapaync(userController.signup))

router.route('/login')
.get( userController.renderLoginform)
.post(saveredirectUrl,
    passport.authenticate('local', { failureRedirect: '/login', failureFlash: true }),
    userController.login)

router.get('/logout',userController.logout);

module.exports = router;