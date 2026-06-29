const mongoose=require('mongoose');
const ContactUs=mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        email:
        {
            type:String,
            required:true,
            unique:true
        },
        phone:
        {
            type:Number,
            required:true,
            unique:true
        },
        command:
        {
            type:String,
            required:true
        }
    }
)
module.exports=mongoose.model("ContactUs",ContactUs);