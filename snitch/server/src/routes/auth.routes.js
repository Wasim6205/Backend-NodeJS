import express from "express"
import { registerValidator } from "../validators/auth.validator.js"
import { login, register } from "../controller/auth.controller.js"

const router = express.Router()

router.post("/register", registerValidator, register)
router.post("/login", registerValidator, login)

export default router