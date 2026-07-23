import mongoose, { mongo, Mongoose } from "mongoose";
const ConvSchema = new mongoose.Schema({
    participants:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    ],
    messages:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Message",
            default:[],
        },
    ],
},{ timestamps: true})

const Conv= mongoose.model("Conv", ConvSchema)
export default Conv