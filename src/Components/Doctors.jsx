import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Carousel, Button, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';


export default function Doctors() {
  const navigate = useNavigate();
  return (
    <>
      <Container id='carouselcontainer'>
        <Carousel interval={3000}>
          <Carousel.Item>
            <div className='doctorcontainerdiv'>
              <img src="doc1.png" alt="doctor" />
              <div className='doctoraside'>
                <h3>Dr. Arjun Kumar MBBS, <br />MD General Medicine</h3>
                <h4>General Medicine</h4>
                <h5>18+ years experience</h5>
                <Button className='doctorappoinmentbutton' onClick={() => navigate('/Appoinment', {
                  state: {
                    department: 'General Medicine',
                    doctor: 'Dr. Arjun Kumar'
                  }
                })}>Book Appoinment</Button>
              </div>
            </div>
          </Carousel.Item>


          <Carousel.Item>
            <div className='doctorcontainerdiv'>
              <img src="doc2.png" alt="doctor" />
              <div className='doctoraside'>
                <h3>Dr. Vikram Reddy MBBS,<br /> DM Cardiology</h3>
                <h4>Cardiology</h4>
                <h5>12+ years experience</h5>
                <Button className='doctorappoinmentbutton' onClick={() => navigate('/Appoinment', {
                  state: {
                    doctor: "Dr. Vikram Reddy",
                    department: "Cardiology"
                  }
                })}>Book Appoinment</Button>
              </div>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div className='doctorcontainerdiv'>
              <img src="doc3.png" alt="doctor" />
              <div className='doctoraside'>
                <h3>Dr. Neha Gupta MBBS,<br /> MS Gynecology</h3>
                <h4>Gynecology</h4>
                <h5>15+ years experience</h5>
                <Button className='doctorappoinmentbutton' onClick={() => navigate('/Appoinment', {
                  state: {
                    doctor: "Dr. Neha Gupta",
                    department: "Gynecology"
                  }
                })}>Book Appoinment</Button>
              </div>
            </div>
          </Carousel.Item>
        </Carousel>
      </Container>


      <div id='doctorcontainer'>
        <Card className='doctorcard'>
          <Card.Header>
            <Card.Img src='doctor1.png' className='doctorimg'></Card.Img>
          </Card.Header>
          <Card.Body>
            <Card.Title>Dr. Arjun Kumar MBBS, MD (General Medicine)</Card.Title>
            <Card.Text>General Medicine</Card.Text>
            <Button onClick={() => navigate('/Appoinment', {
              state: {
                department: "General Medicine",
                doctor: "Dr. Arjun Kumar"
              }
            })}>Book Appoinment</Button>
          </Card.Body>
        </Card>
        <Card className='doctorcard'>
          <Card.Header>
            <Card.Img src='doctor2.png' className='doctorimg'></Card.Img>
          </Card.Header>
          <Card.Body>
            <Card.Title>Dr. Vikram Reddy MBBS, DM (Cardiology)</Card.Title>
            <Card.Text>Cardiology</Card.Text>
            <Button onClick={() => navigate('/Appoinment', {
              state: {
                doctor: "Dr. Vikram Reddy",
                department: "Cardiology"
              }
            })}>Book Appoinment</Button>
          </Card.Body>
        </Card>
        <Card className='doctorcard'>
          <Card.Header>
            <Card.Img src='doctor3.png' className='doctorimg'></Card.Img>
          </Card.Header>
          <Card.Body>
            <Card.Title>Dr. Neha Gupta MBBS, MS (Gynecology)</Card.Title>
            <Card.Text>Gynecology</Card.Text>
            <Button onClick={() => navigate('/Appoinment', {
              state: {
                doctor: "Dr. Neha Gupta",
                department: "Gynecology"
              }
            })}>Book Appoinment</Button>
          </Card.Body>
        </Card>
        <Card className='doctorcard'>
          <Card.Header>
            <Card.Img src='doctor4.png' className='doctorimg'></Card.Img>
          </Card.Header>
          <Card.Body>
            <Card.Title>Dr. Ananya Patel MBBS, MD (Pediatrics)</Card.Title>
            <Card.Text>Child Health & Pediatrics</Card.Text>
            <Button onClick={() => navigate('/Appoinment', {
              state: {
                doctor: "Dr. Ananya Patel",
                department: "Pediatrics"
              }
            })}>Book Appoinment</Button>
          </Card.Body>
        </Card>
        <Card className='doctorcard'>
          <Card.Header>
            <Card.Img src='doctor5.png' className='doctorimg'></Card.Img>
          </Card.Header>
          <Card.Body>
            <Card.Title>Dr. Kavya Menon MBBS, DM (Neurology)</Card.Title>
            <Card.Text>Neurology</Card.Text>
            <Button onClick={() => navigate('/Appoinment', {
              state: {
                doctor: "Dr. Kavya Menon",
                department: "Neurology"
              }
            })}>Book Appoinment</Button>
          </Card.Body>
        </Card>
        <Card className='doctorcard'>
          <Card.Header>
            <Card.Img src='doctor6.png' className='doctorimg'></Card.Img>
          </Card.Header>
          <Card.Body>
            <Card.Title>Dr. Deepak Verma MBBS, MS (Ophthalmology)</Card.Title>
            <Card.Text>Ophthalmology</Card.Text>
            <Button onClick={() => navigate('/Appoinment', {
              state: {
                doctor: "Dr. Deepak Verma",
                department: "Ophthalmology"
              }
            })}>Book Appoinment</Button>
          </Card.Body>
        </Card>
      </div>
    </>
  )
}
