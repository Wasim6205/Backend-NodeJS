import express from "express"
import { authenticate } from "../middlewares/auth.middleware.js"
import { createProduct } from "../controller/product.controller.js"

import multer from "multer"

const upload = multer({storage: multer.memoryStorage()})

const router = express.Router()

router.post("/", authenticate, (req,res,next) => {
    if(req.user.role !== "seller"){
        return res.status(403).json({ message: "Forbidden: Only sellers can create products" })
    }
    next()
}, upload.array("images"), createProduct)

export default router