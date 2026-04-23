const mongoose = require("mongoose");
const BookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        min:3,

    },
    author:{
        type:String,
        required:true,
        
    },
    Price:{
        type:Number,
        required:true,
        min:0,
    },
    category:{
        typeof:String,
        enum:["Fiction","Non-Fiction"],
    },
    inStock:{
        type:Boolean,
        default:true,
    }

},{
    timestamps:true
})
module.exports=mongoose.model("Books",BookSchema);