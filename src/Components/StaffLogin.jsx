import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Form, Button, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';



export default function StaffLogin() {
    const navigate=useNavigate();
    const [login,setLogin]=useState({
        email:"",
        password:""
    });
    const [admin,setAdmin]=useState([]);
    const [loginData,setLoginData]=useState([]);

    useEffect(()=>
    {
        axios.get('http://localhost:3000/api/admin')
        .then((res)=>
        {
            setAdmin(res.data);
        })

        axios.get('http://localhost:3000/api/login')
        .then((res)=>
        {
            setLoginData(res.data);
        })
    },[])
    const loginChange=(e)=>
    {
        setLogin({...login,[e.target.name]:e.target.value});
    }

    const loginSubmit=async(e)=>
    {
        e.preventDefault();
        if(!login.email || !login.password)
        {
            alert("Plese fill all fields");
            return;
        }

        const isMatch=admin.some((item)=>item.email===login.email&&item.password===login.password);
        const alreadyLogin=loginData.some((item)=>item.email===login.email);


        if(isMatch)
        {
            if(!alreadyLogin)
            {
                await axios.post('http://localhost:3000/api/login',login);
            }
            alert("Logged in successfully");
            setLogin({
                email:"",
                password:""
            });
            setLoginData([...loginData,login])
            navigate('/Staff');
        }
        else{
            alert("Check the username or password");
        }
            
    }

    return (
            <div id='loginpage'>
                <Container id='logincontainer'>
                    <img src="loginhos.png" alt="image" id='loginimage' width="350px" />

                    <Form id="form" onSubmit={loginSubmit}>
                        <Form.Group>
                            <img src="logonew.jpeg" alt="" width="50px" height="50px" />
                            <h3>Welcome Back</h3>
                            <p>Please login to your account</p>
                            <Form.Label className='label'>Email address</Form.Label>
                            <Form.Control type='email' name="email" value={login.email} onChange={loginChange}></Form.Control>
                        </Form.Group>
                        <Form.Group>
                            <Form.Label className='label'>Password</Form.Label>
                            <Form.Control type='password' name="password" value={login.password} onChange={loginChange}></Form.Control>
                        </Form.Group>
                        <br />
                        <Form.Control type='submit' value="Login" id='loginbutton' ></Form.Control>
                    </Form>
                </Container>
            </div>
    )
}
