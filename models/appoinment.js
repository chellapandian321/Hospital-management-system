const mongoose=require('mongoose');

const Appoinment=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    mobile:
    {
        type:String,
        required:true,
        unique:true,
        minlength:10,
        maxlength:10
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    city:
    {
        type:String,
        required:true
    },
    department:
    {
        type:String,
        required:true
    },
    doctor:
    {
        type:String,
        required:true
    }


})

module.exports=mongoose.model("Appoinment",Appoinment);