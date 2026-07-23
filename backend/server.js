import express from "express"
import dotenv from "dotenv"
import {app,server} from "./socket/socket.js"
import cookieParser from "cookie-parser"
import authroutes from "./routes/auth.route.js"
import { connectDB } from "./db/db.js"
import messageRoutes from "./routes/message.route.js"
dotenv.config()

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authroutes)
app.use("/api/message" , messageRoutes)
server.listen(process.env.PORT, ()=>{
    console.log(`server running on port ${process.env.PORT}`)
    connectDB()
})