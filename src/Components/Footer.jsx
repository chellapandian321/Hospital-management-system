import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import {useNavigate} from 'react-router-dom';

export default function Footer() {
    const navigate=useNavigate();
    
  return (
    <>
    <Container className='footercontainer' fluid={true}>
        <div className='footerdiv'>
            <div className='d-flex'>
                <img src="medicare.jpeg" alt="logo" height="50px"/>
            </div>
            <br />
            <br />
            <p>We provide quality healthcare services with compassion and care for a healthier tomorrow.</p>
            <br />
            <p><i className='bi bi-telephone-fill'></i>+91 1234567890</p>
            <p><i className='bi bi-envelope-fill'></i>sankar@gamil.com</p>
            <p><i className='bi bi-geo-alt-fill'></i>Medicare Hospital123 Health Care Avenue, Anna Nagar,Chennai – 600040</p>
        </div>

        <div className='quicklinks'>
            <h3>Quick Links</h3><br />
            <h6 onClick={()=>navigate('/')}>Home</h6>
            <h6 onClick={()=>navigate('/Service')}>Service</h6>
            <h6 onClick={()=>navigate('/Doctors')}>Doctors</h6>
            <h6 onClick={()=>navigate('/AboutUs')}>About Us</h6>
            <h6 onClick={()=>navigate('/ContactUs')}>Contact Us</h6>
            <h6 onClick={()=>navigate('/Appoinment')}>Appoinment</h6>
        </div>

        <div>
            <h3>Our Services</h3>
            <br />
            <p>General Care</p>
            <p>Emergency Care</p>
            <p>Cardiology</p>
            <p>Orthopedics</p>
            <p>Pediatrics</p>
            <p>Pharmacy</p>

        </div>

        <div>
            <h3>Follow Us</h3>
            <br /><br />
            <p>Stay connect with us on social media</p>
            <div className='footericon'>
                <i class="bi bi-facebook"></i>
                <i class="bi bi-instagram"></i>
                <i class="bi bi-twitter-x"></i>
                <i class="bi bi-youtube"></i>
            </div>

        </div>

    </Container>
    <Container className='copywrite' fluid={true}>
        <p><i class="bi bi-c-circle"></i>Medicare Hospital All Rights Reserved.</p>
    </Container>
    </>
  )
}
