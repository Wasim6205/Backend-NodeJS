import { body } from "express-validator"

export const addToCartValidator = [
    body("productId")
        .exists().withMessage("Product ID is required").bail()
        .isString().withMessage("Product ID must be a string").bail()
        .isMongoId().withMessage("Product ID must be a valid MongoDB ObjectId"),
    body("quantity")
        .exists().withMessage("Quantity is required").bail()
        .isInt({ min: 1 }).withMessage("Quantity must be an integer and must be greater than or equal to 1"),
    body("size")
        .exists().withMessage("Size is required").bail()
        .isString().withMessage("Size must be a string").bail()
        .isIn(["XS", "S", "M", "L", "XL", "XXL"]).withMessage("Size must be one of the following: XS, S, M, L, XL, XXL"),

    (req, res, next) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: "Invalid Request", errors: errors.array() })
        }
        next()
    }
]