import genToken from "../config/token.js"
import User from "../models/user.model.js"
import { verifyFirebaseToken } from "../services/firebaseAuth.service.js"


export const googleAuth = async (req,res) => {
    try {
        const { idToken, isDevBypass, name, email } = req.body

        // Local Development Bypass when Firebase credentials are not populated in .env
        if (isDevBypass && process.env.NODE_ENV !== "production") {
            const devEmail = email || "candidate@interviewiq.dev";
            const devName = name || "Demo Candidate";
            
            let user = await User.findOne({ email: devEmail })
            if(!user){
                user = await User.create({
                    name: devName,
                    email: devEmail,
                    credits: 500 // Abundant testing credits
                })
            }
            let token = await genToken(user._id)
            res.cookie("token" , token , {
                httpOnly:true,
                secure:false,
                sameSite:"strict",
                maxAge:7 * 24 * 60 * 60 * 1000
            })
            return res.status(200).json(user)
        }

        if (!idToken) {
            return res.status(400).json({ message: "Firebase ID Token is required." })
        }

        const decoded = await verifyFirebaseToken(idToken)
        const { name: decodedName, email: decodedEmail } = decoded

        let user = await User.findOne({ email: decodedEmail })
        if(!user){
            user = await User.create({
                name: decodedName,
                email: decodedEmail
            })
        }
        let token = await genToken(user._id)
        res.cookie("token" , token , {
            httpOnly:true,
            secure:process.env.NODE_ENV === "production",
            sameSite:"strict",
            maxAge:7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(user)

    } catch (error) {
        console.error("Google Auth Error Stack:", error);
        return res.status(500).json({message:`Google auth error ${error.message}`})
    }
    
}

export const logOut = async (req,res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        })
        return res.status(200).json({message:"LogOut Successfully"})
    } catch (error) {
         return res.status(500).json({message:`Logout error ${error.message}`})
    }
    
}