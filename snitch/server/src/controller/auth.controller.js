import userModel from "../models/user.model.js"
import bcrypt from "bcryptjs"
import { createAccessToken, createRefreshToken } from "../utils/auth.utils.js"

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
    
}