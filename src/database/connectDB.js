const mongoose = require("mongoose");
const connectDB = async () => await mongoose.connect("mongodb+srv://Paresh:S2V77LzxeXVvdGnF@cluster0.iewzuvp.mongodb.net/dummy");
module.exports = connectDB;