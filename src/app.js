const express = require("express");
const mongoose = require("mongoose");
const authRouter = require("./routes/authRouter")
const cors = require("cors");
const app = express();
const connectDB = require("./database/connectDB");
const cookieParser = require("cookie-parser");
app.use(express.json())
app.use(cookieParser())
app.use("/",authRouter)
connectDB()
.then(()=>{
    console.log("Database Connection Successfull")
    app.listen(3333,()=>{
    console.log("Server Is Listening On Port 3333")
})
})
.catch(()=>{
    console.log("Database Connection Failed")
})
