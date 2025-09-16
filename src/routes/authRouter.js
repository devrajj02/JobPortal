const express = require("express");
const User = require("../models/User")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {validateSignUpData} = require("../utils/validateSignUpData")
const authRouter = express.Router();
authRouter.post("/register",async(req,res)=>{
    try{
        validateSignUpData(req)
        const {name,email,password} = req.body;
        const hashPassword = await bcrypt.hash(password,10);
        const addUser = new User({name,email,password:hashPassword})
        await addUser.save();
        res.send("User Registered Successfullyy");
    }
    catch(err){
        res.status(400).send(err.message)
    }
})
authRouter.post("/login",async(req,res)=>{
    try{
     const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        res.send("User Not Found")
    }
    const comparePassword = await bcrypt.compare(password,user.password);
    if(!comparePassword){
        res.send("Invalid Credentialss")
    }
    if(comparePassword){
        const token = await jwt.sign({_id:user._id},"DevrajMakwana");
        res.cookie("token",token);
         res.send(user.name + " Loggedd Innn")
        
    }
    else{
        res.json({
            error:"Oops Something Went Wrong"
        })
    }
    }
    catch(err){
        res.status(400).send(err.message)
    }
})
module.exports = authRouter;