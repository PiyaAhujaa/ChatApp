import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    fullName:{
        type: String,
        required: true,
    },
    username:{
        type: String,
        required: true,
        unique: true,
    },
    password:{
        type: String,
        required: true,
        minLength: 6,
    },
    gender:{
        type: String,
        required: true,
        enum: ["male", "female","other"],
    },
    profilePic:{
        type: String,
        default: "",
    },
},{timestamps: true})
userSchema.pre("save", async function(next){
    if(!this.isModified("password")){
        next()
    }
    this.password=await bcrypt.hash(this.password, 10)
})

userSchema.methods.comparePassword =async function(password){
    return await bcrypt.compare(password,this.password)
}

const User= mongoose.model("User", userSchema)
export default User

