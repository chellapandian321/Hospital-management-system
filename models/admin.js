const mongoose=require('mongoose');

const adminSchema=mongoose.Schema({
    name:
    {
        type:String,
        required:true
    },
    email:
    {
        type:String,
        required:true,
        unique:true
    },
    password:
    {
        type:String,
        required:true
    },
    confirmpassword:
    {
        type:String,
        required:true,
    },
    role:
    {
        type:String
    },
    department:
    {
        type:String,
        required:true
    }
})

module.exports=mongoose.model("adminSchema",adminSchema);