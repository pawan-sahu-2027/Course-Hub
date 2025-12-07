import express, { Router } from "express";
import { register, Login, getUserProfile,logout ,updateProfile } from "../controller/User.controller.js"; 
import isAuthenticated from "../middlewares/isAuthenticated.js";
import upLoad from "../utils/multer.js";

const router = express.Router();

router.route('/register').post(register);
router.route('/login').post(Login);
router.route("/profile").get(isAuthenticated, getUserProfile);
router.route("/logout").get(logout); 
router.route("/profile/update").put(isAuthenticated, upLoad.single("profilePhoto"),updateProfile);


export default router;