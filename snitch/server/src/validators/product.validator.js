import { body, param, validationResult } from "express-validator"

export const createProductValidator = [
    body("title")
        .exists().withMessage("Title is required").bail()
        .isString().withMessage("Title must be a string").bail()
        .trim()
        .isLength({ min: 2, max: 100 }).withMessage("Title length must be between 2 and 100 characters")
        .isAlpha("en-US", { ignore: " -"}).withMessage("Title must contain only alphabetic characters"),
    body("description")
        .exists().withMessage("Description is required").bail()
        .isString().withMessage("Description must be a string").bail()
        .trim()
        .isLength({ min: 20, max: 500 }).withMessage("Description length must be between 20 and 500 characters"),
    body("price.amount")
        .exists().withMessage("Price amount is required").bail()
        .isFloat({ min: 0 }).withMessage("Price amount must be a floating number and must be greater than 0").bail(),
    body("price.currency")
        .exists().withMessage("Price currency is required").bail()
        .isString().withMessage("Currency must be a string value").bail()
        .isIn(["INR", "USD"]).withMessage("Currency must be either INR or USD"),
    body("sizes")
        .exists().withMessage("Sizes are required").bail()
        .isArray({ min: 1 }).withMessage("Sizes must be an array with at least one size").bail(),
    body("sizes.*.size")
        .exists().withMessage("Size is required").bail()
        .trim()
        .isIn(["XS", "S", "M", "L", "XL", "XXL"]).withMessage("Size must be one of the following: XS, S, M, L, XL, XXL")
        .isString().withMessage("Size must be a string").bail(),
    body("sizes.*.stock")
        .exists().withMessage("Stock is required").bail()
        .isInt({ min: 0 }).withMessage("Stock must be an integer and must be greater than or equal to 0").bail(),
    (req, res, next) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: "invalid Request", errors: errors.array() })
        }
        next()
    }
]


export const unlistProductValidator = [
    param("id")
        .exists().withMessage("Product ID is required").bail()
        .isMongoId().withMessage("Product ID must be a valid MongoDB ObjectId"),
    (req, res, next) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: "Invalid Request", errors: errors.array() })
        }
        next()
    }
]


export const listProductValidator = [
    param("id")
        .exists().withMessage("Product ID is required").bail()
        .isMongoId().withMessage("Product ID must be a valid MongoDB ObjectId"),
    (req, res, next) => {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: "Invalid Request", errors: errors.array() })
        }
        next()
    }
]
