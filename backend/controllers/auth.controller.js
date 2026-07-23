import User from "../models/user.model.js"
import generateTokenAndSetCookie from "../utils/token.js"
export const signUp =async(req,res)=>{
    try {
        const {fullName , username, password, confirmPassword, gender} = req.body
        if(password !== confirmPassword){
            res.status(400).json({
                success: false,
                error: "passwords didnt match"
            })
        }
        const user = await User.findOne({username})
        if(user){
            res.status(400).json({
                success: false,
                error: "account already exists"
            })
        }
        const newUser = new User({
            fullName,
            username,
            password,
            gender,
        })

        if(newUser){
            generateTokenAndSetCookie(newUser._id, res)
            await newUser.save()
            res.status(201).json({
                _id : newUser._id,
                fullName : newUser.fullName,
                username: newUser.username,
                profilePic: newUser.profilePic

            })
        }

    } catch (error) {
        res.status(500).json({
            message:"internal server error"
        })
    }
}

export const login = async(req,res)=>{
    try {
        const {username, password}= req.body
        const user= await User.findOne({username})
        if(!user){
            res.status(404).json({
                success: false,
                error: "user not found"
            })
        }
        const isPswdCorrect = await user.comparePassword(password)
        if(!isPswdCorrect){
            res.status(401).json({
                success:false,
                error: "invalid credentials"
            })
        }

        generateTokenAndSetCookie(user._id,res)
        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            username: user.username,
            profilePic: user.profilePic,
            gender: user.gender
        })

    } catch (error) {
        res.status(500).json({
            message:"internal server error"
        })
    }
}

export const logout = async(req,res)=> {
    try {
        res.cookie("jwt", "", {maxAge: 0})
        res.status(200).json({
            success: true,
            message: "logged out successfully"
        })
    } catch (error) {
        res.status(500).json({
            message:"internal server error"
        })
    }
}