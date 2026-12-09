import express from "express"
import {body} from "express-validator"

import { registerUser, loginUser } from "../controllers/user.controller.js";

const router = express.Router();


router.post("/register", [], registerUser);
router.post("/login", [], loginUser);




export default router;