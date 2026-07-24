import User from "../models/user.model.js"
export const getUsersForSideBar= async(req, res)=>{
    try {
        const loggedInUserId= req.user._id
        const filteredUsers = await User.find({_id: {$ne : loggedInUserId}})
        res.status(200).json(filteredUsers)
    } catch (error) {
        res.status(500).json({
            message:"internal server error"
        })
    }
}

