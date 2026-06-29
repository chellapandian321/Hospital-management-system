import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container } from 'react-bootstrap';
import { Form, Button, Card } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useState } from 'react';
import axios from 'axios';


export default function ContactUs() {
  const datas = [
    { icon: "bi bi-geo-alt-fill ", name: "address", value: "Medicare Hospital123\n Health Care Avenue, Anna Nagar,Chennai – 600040,Tamil Nadu, India." }, { icon: "bi-telephone-fill", name: "phone", value: "+91 1234567890" },
    { icon: "bi bi-envelope-fill", name: "email", value: "sankar@gamil.com" }, { icon: "bi bi-clock-fill", name: "working hours", value: "Mon-Sat:10am - 9Pm" }
  ];

  const [message, setMessage] = useState({
    name: "",
    email: "",
    phone: "",
    command: "",
  });

  const saveMessage = (event) => {
    setMessage({ ...message, [event.target.name]: event.target.value });
  }

  const messageSubmit = async (e) => {
    e.preventDefault();
    if (!message.name || !message.email || !message.phone || !message.command) {
      alert("Please fill all the details");
      return;
    }
    try {
      await axios.post('http://localhost:3000/api/contactus', message)
      alert("Message submitted successfully");
    }
    catch (error) {
      console.log(error);
    }

    setMessage({
        name: "",
        email: "",
        phone: "",
        command: ""
      });
  }

  return (
    <>
      <Container className="contactuscontainer" fluid={true}>
        <h6>--GET IN TOUCH</h6>
        <h2>Contact Us</h2>
        <p>We are here to help you.Reach out to us for any <br />enquiries,appoinments or assistance</p>
      </Container>
      <Container id='messagecontainer'>
        <div className='message'>
          <h3>Send Us a Message</h3><br />
          <Form onSubmit={messageSubmit}>
            <Form.Group>
              <Form.Control type='text' placeholder=' Your Name' name='name' value={message.name} onChange={saveMessage}></Form.Control><br />
            </Form.Group>
            <Form.Group>
              <Form.Control type='email' placeholder='Your Email' name="email" value={message.email} onChange={saveMessage}></Form.Control><br />
            </Form.Group>
            <Form.Group>
              <Form.Control type='number' placeholder='Your Phone Number' name="phone" value={message.phone} onChange={saveMessage}></Form.Control><br />
            </Form.Group>
            <Form.Group>
              <Form.Control as={'textarea'} placeholder='Your Message' name='command' value={message.command} onChange={saveMessage}></Form.Control>
            </Form.Group><br />
            <Button type='submit'><i className="bi bi-send"></i>Send Message</Button> 
          </Form>
          </div>
        

        <div className='connectwithus'>
          <h3>Connect With Us</h3>
          {datas.map((data, index) =>
          (
            <div key={index} className='contactinfo'>
              <i className={`bi ${data.icon}`} style={{marginLeft:"20px"}}></i>
              <div className='contactvalue'>
                <h4>{data.name}</h4>
                <p>{data.value}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <Container id='map'>
          <img src="map.png" alt="location" width="100%" />
        </Container>

        <Container id='emergency'>
          <div className='d-flex'>
            <div className='phoneicon'>
              <i className='bi bi-telephone-fill'style={{fontSize:'30px', color:'#14B8A6'}}></i>
            </div>
          <div className='align-content-center mt-3'>
          <h4>Emergency Services</h4>
          <p>For medical emergencies call us 24/7</p>
          </div>
          </div>

          <div className='align-content-center'>
            <Button  id='emergencybutton'><i className='bi bi-telephone-fill'></i>+91 1234567890</Button>
          </div>
            
        </Container>
    </>
  )
}
