import userModel from "../models/user.model.js"
import bcrypt from "bcryptjs"
import { createAccessToken, createRefreshToken, readRefreshToken } from "../utils/auth.utils.js"

export const register = async (req,res) => {
    try {
        const {email,name,password} = req.body

        const isUserALreadyExists = await userModel.findOne({email})

        if(isUserALreadyExists){
            return res.status(400).json({
                message:"User already exists with this email address",
                errors:[
                    {
                        path:"email",
                        msg:"User already exists with this email address"
                    }
                ]
            })
        }

        const user = await userModel.create({
            email,
            name,
            passwordHash: await bcrypt.hash(password,12)
        })

        const accessToken = createAccessToken({
            userId: user._id,
            role: user.role
        })
        const refreshToken = createRefreshToken({
            userId: user._id,
            role: user.role
        })

        res.cookie("refreshToken",refreshToken,{
            httpOnly:true
        })

        await userModel.findByIdAndUpdate(user._id,{
            refreshToken
        })

        res.status(201).json({
            message:"User registered successfully",
            data:{
                user:{
                    email: user.email,
                    name: user.name,
                    id: user._id
                },
                accessToken
            }
        })

    } catch (error) {
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}


export const login = async (req,res) => {
    try {
        const {email,password} = req.body
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(400).json({
                message:"invalid email or password"
            })
        }

        const isPasswordValid = await bcrypt.compare(password,user.passwordHash)
        if(!isPasswordValid){
            return res.status(400).json({
                message:"invalid email or password"
            })
        }

        const accessToken = createAccessToken({
            userId: user._id,
            role: user.role
        })
        const refreshToken = createRefreshToken({
            userId: user._id,
            role: user.role
        })

        await userModel.findOneAndUpdate({email},{
            refreshToken
        })

        res.cookie("refreshToken",refreshToken,{
            httpOnly:true
        })

        res.status(200).json({
            message:"User logged in successfully",
            data:{
                user:{
                    email: user.email,
                    name: user.name,
                    id: user._id
                },
                accessToken
            }
        })
        
    } catch (error) {
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

export const refresh = async (req,res) => {
    try {
        const refreshToken = req.cookies.refreshToken

        if(!refreshToken){
            return res.status(401).json({
                message:"Refresh token is required."
            })
        }

        try {
            const decoded = readRefreshToken(refreshToken)
            const {userId, role} = decoded
            const user = await userModel.findById(userId)

            if(refreshToken !== user.refreshToken){
                await userModel.findByIdAndUpdate(user._id,{
                    refreshToken: null,
                })
                return res.status(401).json({
                    message:"refresh token mismatch"
                })
            }

            const accessToken = createAccessToken({
                userId, role
            })

            const newRefreshToken = createRefreshToken({
                userId, role
            })

            await userModel.findByIdAndUpdate(user._id,{
                refreshToken: newRefreshToken
            })

            res.cookie("refreshToken",newRefreshToken,{
                httpOnly:true
            })

            res.status(200).json({
                message:"Token refreshed successfully",
                data:{
                    user:{
                        email: user.email,
                        name: user.name,
                        id: user._id
                    },
                    accessToken
                }
            })
            
        } catch (error) {
            return res.status(401).json({
                message:"Invalid refresh token."
            })
        }
        
    } catch (error) {
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

export const getMe = async (req,res) => {
    try {
        const {userId,role} = req.user
        const user = await userModel.findById(userId)

        res.status(200).json({
            message:"User data fetched successfully",
            data:{
                user:{
                    email: user.email,
                    name: user.name,
                    id: user._id
                }
            }
        })
        
    } catch (error) {
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}