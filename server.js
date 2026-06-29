const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const Appoinment = require('./models/appoinment.js');
const Login = require("./models/login.js");
const ContactUs=require('./models/contactus.js');
const adminSchema=require('./models/admin.js');

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect("mongodb://localhost:27017/medicare")
    .then(() => console.log("Database connected"))
    .catch((err) => console.log("Can't connect to the database", err));

app.get('/', (req, res) => {
    res.send("home page");
})

app.post('/api/login', async (req, res) => {
    try
    {
    console.log("body",req.body)
    const log = new Login(req.body);
    await log.save();
    res.send("Logged in successfully");
    }
    catch(err)
    {
        console.log(err);
        res.status(500).send(err.message);
        console.log("loggin");
    }
})

app.get('/api/login', async (req, res) => {
    try
    {
    const findLogin = await Login.find();
    res.send(findLogin);
    }
    catch(err)
    {
        res.status(500).send(err.message);
    }
})

app.delete('/api/login/:id',async(req,res)=>
{
    try{
        await Login.findByIdAndDelete(req.params.id);
        res.send("User deleted successfully");
    }
    catch(err)
    {
        res.status(500).send(err.message);
    }
})

app.post('/api/appoinment', async (req, res) => {
    try
    {
    const bookappoinment = new Appoinment(req.body);
    await bookappoinment.save();
    res.send("Appoinment Booked successfully");
    }
    catch(err)
    {
        res.status(500).send(err.message);
    }
})

app.get('/api/appoinment', async (req, res) => {
    try
    {
    const findAppoinment = await Appoinment.find();
    res.send(findAppoinment);
    }
    catch(err)
    {
        res.status(500).send(err.message);
    }
})

app.delete('/api/appoinment/:id',async(req,res)=>
{
    try
    {
    await Appoinment.findByIdAndDelete(req.params.id);
    res.send("Appoinment Deleted");
    }
    catch(err)
    {
        res.status(500).send(err.message);
    }
}
)

app.get('/api/contactus',async(req,res)=>
{
    try{
    const showMessage=await ContactUs.find();
    res.send(showMessage);
    }
    catch(err)
    {
        res.status(500).send(err.message);
    }
})

app.post('/api/contactus',async(req,res)=>
{
    try{
    const message=await new ContactUs(req.body);
    await message.save();  
    }
    catch(err)
    {
        res.status(500).send(err.message);
    }
})


app.post('/api/admin',async(req,res)=>
{
    try
    {
    const addAdmin=new adminSchema(req.body);
    await addAdmin.save();
    res.status(201).send("Account created successfully");
    }
    catch(err)
    {
        console.log(err);
        res.status(500).send(err.message);
    }  
})

app.get("/api/admin",async(req,res)=>
{
    try
    {
    const saveAdmin=await adminSchema.find();
    res.send(saveAdmin);
    }
    catch(err)
    {
        res.status(500).send(err.message);
    }
    
})

app.delete('/api/admin/:id',async(req,res)=>
{
    try
    {
    await adminSchema.findByIdAndDelete(req.params.id);
    res.send("User deleted successfully");
    }
    catch(err)
    {
        res.status(500).send(err);
    }
    
})

app.listen(3000, () => console.log("Server running on port 3000"));