import express from "express"
import { addToCartValidator } from "../validators/cart.validator.js"
import { authenticate } from "../middlewares/auth.middleware.js"
import { addToCart, getCart } from "../controller/cart.controller.js"

const router = express.Router()

router.post("/", authenticate, addToCartValidator, addToCart)

router.get("/", authenticate, getCart)

export default router