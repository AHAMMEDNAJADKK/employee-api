const mongoose = require("mongoose")

const connectDB = async() =>{
    try{
        await mongoose.connect("mongodb://localhost:27017/");
        console.log("MongoDB connected");
        
    }catch(err){
        console.log("DB error :",err);
        process.exit(1);
        
    }
};

module.exports =connectDB;