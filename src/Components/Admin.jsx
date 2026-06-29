import React, { useState } from 'react';
import { Form,Container,Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

export default function Admin() {

    const [admin,setAdmin]=useState({
    name:"",
    email:"",
    password:"",
    confirmpassword:"",
    role:"",
    department:""
    })

    const saveAdmin=(e)=>
    {
        setAdmin({...admin,[e.target.name]:e.target.value});
    }

    const adminSubmit=async(e)=>
    {
        e.preventDefault();
        
        if(!admin.name||!admin.email||!admin.password||!admin.confirmpassword||!admin.role||!admin.department)
        {
            alert("please fill all the fields");
            return;
        }


        if(admin.password!==admin.confirmpassword)
        {
            alert("passwords does not match");
            return;
        }

        
        try
        {
        await axios.post('http://localhost:3000/api/admin',admin)
        alert("Account created successfully");
        }
        catch(err)
        {
            console.log(err.message);
        }

        setAdmin({
            name:"",
            email:"",
            password:"",
            confirmpassword:"",
            role:"",
            department:""
        })
    }

  return (
    <>
    <h3 className='text-center mt-2'>Create Staff Account</h3>
    <Container className='admincontainer'>
    <Form className='adminform' onSubmit={adminSubmit}>
        <Form.Group>
            <Form.Label>Full Name</Form.Label>
            <Form.Control type='text' name='name' value={admin.name} onChange={saveAdmin}></Form.Control>
        </Form.Group>
        <Form.Group>
            <Form.Label>Email</Form.Label>
            <Form.Control type='email' name='email' value={admin.email} onChange={saveAdmin}></Form.Control>
        </Form.Group>
        <Form.Group>
            <Form.Label>Password</Form.Label>
            <Form.Control type='password' name='password' value={admin.password} onChange={saveAdmin}></Form.Control>
        </Form.Group>
        <Form.Group>
            <Form.Label>Confirm Password</Form.Label>
            <Form.Control type='password' name='confirmpassword' value={admin.confirmpassword} onChange={saveAdmin}></Form.Control>
        </Form.Group>
        <Form.Group>
            <Form.Label>Role</Form.Label>
            <Form.Select name='role' value={admin.role} onChange={saveAdmin}>
                <option hidden>Choose a role</option>
                <option value="Doctor" selected>Doctor</option>
            </Form.Select>
        </Form.Group>
        <Form.Group>
            <Form.Label>Department</Form.Label>
            <Form.Select name='department' value={admin.department} onChange={saveAdmin}>
                <option hidden>Choose Department</option>
                    <option value="General Medicine">General Medicine</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Gynecology">Gynecology</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="ENT">ENT</option>
                    <option value="Ophthalmology">Ophthalmology</option>
                    <option value="Emergency Medicine">Emergency Medicine</option>
            </Form.Select>
        </Form.Group>
        <div className='createaccountbutton'>
            <Button type='submit'>Create Account</Button>
        </div>
    </Form>
    </Container>
    </>
  )
}
