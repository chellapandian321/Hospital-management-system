import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card,Container } from 'react-bootstrap';

export default function Service() {
  return (
    <>
    <div id='service'>
      <h3>Our Services</h3>
    <h2 style={{color:'#14B8A6'}}>We Provide The Best Healthcare Services</h2>
    <p>We are committed to providing good healthcare services.With the best team of doctors and advanced technology.</p>
    <Container id="servicecontainer">
       <Card className='servicecard'>
      <Card.Img src='general.jpg' className='serviceimage'></Card.Img>
      <Card.Body>
        <Card.Title>General Care</Card.Title>
        <Card.Text>Expert doctors for regular checkups and healthcare consultations.</Card.Text>
      </Card.Body>
    </Card>
    <Card className='servicecard'>
      <Card.Img src='alarm.jpg' className='serviceimage'></Card.Img>
      <Card.Body>
        <Card.Title>Emergency Care </Card.Title>
        <Card.Text>24/7 Emergency services for critical medical situations.</Card.Text>
      </Card.Body>
    </Card>
    <Card className='servicecard'>
      <Card.Img src='heart.jpg' className='serviceimage'></Card.Img>
      <Card.Body>
        <Card.Title>Cardiology</Card.Title>
        <Card.Text>Advanced care for heart conditions and cordiovascular health.</Card.Text>
      </Card.Body>
    </Card>
    <Card className='servicecard'>
      <Card.Img src='bone.jpg' className='serviceimage'></Card.Img>
      <Card.Body>
        <Card.Title>Orthopedics</Card.Title>
        <Card.Text>Specialized care for bones,joints,muscles and sports injuries.</Card.Text>
      </Card.Body>
    </Card>
    <Card className='servicecard'>
      <Card.Img src='child.jpg' className='serviceimage'></Card.Img>
      <Card.Body>
        <Card.Title>Pediatrics</Card.Title>
        <Card.Text>Complete healthcare and wellness for infants.childrens and adolescents</Card.Text>
      </Card.Body>
    </Card>
    <Card className='servicecard'>
      <Card.Img src="medicine.jpg" className='serviceimage'></Card.Img>
      <Card.Body>
        <Card.Title>Pharmacy</Card.Title>
        <Card.Text>A wide range of medicines and healthcare products are available.</Card.Text>
      </Card.Body>
    </Card>
    </Container>
    </div>
    
   
    </>
     
  )
}
