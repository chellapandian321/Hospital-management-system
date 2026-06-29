import React, { useState } from 'react';
import { Navbar,Nav,Container,Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './hos.css';
import { Link, useNavigate } from 'react-router-dom';

export default function Navigation() {
  const navigate=useNavigate();
  const [click,setClick]=useState("home");
  return (
    <Navbar id='navbar' expand="lg">
      <Container>
        <Navbar.Brand><img src='medicare.jpeg' alt='logo'></img>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls='nav-hos'/>
          <Navbar.Collapse id='nav-hos'>
            <Nav id='nav'>
            <Nav.Link as={Link} to='/' onClick={()=>setClick("home")}style={{color:click=="home"?"#1F2937":"white"}}>Home</Nav.Link>
            <Nav.Link as={Link} to='/Service' onClick={()=>setClick("service")} style={{color:click=="service"?"#1F2937":"white"}}>Service</Nav.Link>
            <Nav.Link as={Link} to='/Doctors' onClick={()=>setClick("doctors")} style={{color:click=="doctors"?"#1F2937":"white"}}>Doctors</Nav.Link>
            <Nav.Link as={Link} to='/AboutUs' onClick={()=>setClick("aboutus")} style={{color:click=="aboutus"?"#1F2937":"white"}}>About us</Nav.Link>
            <Nav.Link as={Link} to='/ContactUs' onClick={()=>setClick("contactus")} style={{color:click=="contactus"?"#1F2937":"white"}}>Contact us</Nav.Link>
            </Nav>
            <div id='buttons'>
          <Button className='button' onClick={()=>navigate('/StaffLogin')}>Staff Login</Button>
          </div>
          </Navbar.Collapse>
      </Container>
            
    </Navbar>
  )
}
