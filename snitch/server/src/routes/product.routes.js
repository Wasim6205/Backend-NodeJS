import express from "express"
import { authenticate, authenticateSeller } from "../middlewares/auth.middleware.js"
import { createProduct, listAllProducts, listAllProductsToSeller, listProduct, unlistProduct } from "../controller/product.controller.js"

import multer from "multer"
import { createProductValidator, listProductValidator, unlistProductValidator } from "../validators/product.validator.js"

const upload = multer({
    storage: multer.memoryStorage(),
    limits:{
        files: 5,
        fileSize: 1 * 1024 * 1024
    }
})

const router = express.Router()

router.post("/", authenticate, authenticateSeller, upload.array("images"), (req,res,next) => {
    req.body?.price && (req.body.price = JSON.parse(req.body.price))
    req.body?.sizes (req.body.sizes = JSON.parse(req.body.sizes))
    next()
}, createProductValidator, createProduct)

// read all the published products
router.get("/", authenticate, listAllProducts)

// read all the products
router.get("/seller", authenticate, authenticateSeller, listAllProductsToSeller)

router.patch("/unlist/:id", authenticate, authenticateSeller, unlistProductValidator, unlistProduct)

router.patch("/list/:id", authenticate, authenticateSeller, listProductValidator, listProduct)

export default router