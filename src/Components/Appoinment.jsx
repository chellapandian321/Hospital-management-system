import React from 'react';
import { Form, Offcanvas, Button, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';



export default function Appoinment() {

  const location = useLocation();
  const department = location.state?.department || "";
  const doctor = location.state?.doctor || "";

  const doctors = {
    "General Medicine": "Dr. Arjun Kumar",
    "Cardiology": "Dr. Vikram Reddy",
    "Neurology": "Dr. Kavya Menon",
    "Orthopedics": "Dr. Rahul Mehta",
    "Pediatrics": "Dr. Ananya Patel",
    "Gynecology": "Dr. Neha Gupta",
    "Dermatology": "Dr. Riya Sharma",
    "ENT": "Dr. Suresh Iyer",
    "Ophthalmology": "Dr. Deepak Verma",
    "Emergency Medicine": "Dr. Aditya Rao"
  };

  const doctorToDepartment = {
    "Dr. Arjun Kumar": "General Medicine",
    "Dr. Vikram Reddy": "Cardiology",
    "Dr. Kavya Menon": "Neurology",
    "Dr. Rahul Mehta": "Orthopedics",
    "Dr. Ananya Patel": "Pediatrics",
    "Dr. Neha Gupta": "Gynecology",
    "Dr. Riya Sharma": "Dermatology",
    "Dr. Suresh Iyer": "ENT",
    "Dr. Deepak Verma": "Ophthalmology",
    "Dr. Aditya Rao": "Emergency Medicine"
  };



  const [show, setShow] = useState(false);
  const [appoinment, setAppoinment] = useState({
    name: "",
    mobile: "",
    email: "",
    city: "",
    department: location.state?.department || "",
    doctor: location.state?.doctor || ""
  });

  const saveAppoinment = (e) => {
    setAppoinment({ ...appoinment, [e.target.name]: e.target.value });
  }

  const submitAppoinment = async (e) => {
    e.preventDefault();
    if (!appoinment.name || !appoinment.mobile || !appoinment.email || !appoinment.city || !appoinment.department || !appoinment.doctor) {
      alert("Please fill all the fields");
      return;
    }
    await axios.post('http://localhost:3000/api/appoinment', appoinment);
    alert("Appoinment Booked Successfully");
    setAppoinment({
      name: "",
      mobile: "",
      email: "",
      city: "",
      department: "",
      doctor: ""
    });
    closeCanvas();
  }

  const openCanvas = () => {
    setShow(true);
  }
  const closeCanvas = () => {
    setShow(false);
  }


  return (
    <>
      <div>
        <Container id='appoinmentform'>
          <Form>
            <Form.Group>
              <h3>Appointment</h3>
              <Form.Label>Name:</Form.Label>
              <Form.Control onClick={openCanvas}></Form.Control>
            </Form.Group>
            <Form.Group>
              <Form.Label>Mobile:</Form.Label>
              <Form.Control onClick={openCanvas}></Form.Control>
            </Form.Group>
            <Form.Group>
              <Form.Label>Email:</Form.Label>
              <Form.Control onClick={openCanvas}></Form.Control>
            </Form.Group>
            <Form.Group>
              <Form.Label>City:</Form.Label>
              <Form.Control onClick={openCanvas}></Form.Control>
            </Form.Group>
            <Form.Group>
              <Form.Label>Select Department:</Form.Label>
              <Form.Select onClick={openCanvas} value={appoinment.department}>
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
            <Form.Group>
              <Form.Label>Select Doctor:</Form.Label>
              <Form.Select onClick={openCanvas} value={appoinment.doctor}>
                <option hidden>Choose a doctor</option>
                <option value="Dr. Arjun Kumar">Dr. Arjun Kumar</option>
                <option value="Dr. Vikram Reddy">Dr. Vikram Reddy</option>
                <option value="Dr. Kavya Menon">Dr. Kavya Menon</option>
                <option value="Dr. Rahul Mehta">Dr. Rahul Mehta</option>
                <option value="Dr. Ananya Patel">Dr. Ananya Patel</option>
                <option value="Dr. Neha Gupta">Dr. Neha Gupta</option>
                <option value="Dr. Riya Sharma">Dr. Riya Sharma</option>
                <option value="Dr. Suresh Iyer">Dr. Suresh Iyer</option>
                <option value="Dr. Deepak Verma">Dr. Deepak Verma</option>
                <option value="Dr. Aditya Rao">Dr. Aditya Rao</option>
              </Form.Select>
            </Form.Group>
            <br />
            <div className='appoinmentsubmit'>
              <Button >Submit</Button>
            </div>

          </Form>
        </Container>





        <Container>
          <Offcanvas show={show} onHide={closeCanvas} placement='end'>
            <Offcanvas.Header>
              <Offcanvas.Title className='heading'>Appoinment</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Form onSubmit={submitAppoinment}>
                <Form.Group>
                  <Form.Label>Name:</Form.Label>
                  <Form.Control type='text' name='name' value={appoinment.name} onChange={saveAppoinment}></Form.Control>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Mobile:</Form.Label>
                  <Form.Control type='number' name='mobile' value={appoinment.mobile} onChange={saveAppoinment}></Form.Control>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Email:</Form.Label>
                  <Form.Control type='email' name='email' value={appoinment.email} onChange={saveAppoinment}></Form.Control>
                </Form.Group>
                <Form.Group>
                  <Form.Label>City:</Form.Label>
                  <Form.Control type='text' name='city' value={appoinment.city} onChange={saveAppoinment}></Form.Control>
                </Form.Group>
                <Form.Group>
                  <Form.Label>Select Department:</Form.Label>
                  <Form.Select name='department' value={appoinment.department} onChange={(e) => {
                    const dept = e.target.value;
                    const doc = doctors[dept];
                    setAppoinment({ ...appoinment, department: dept, doctor: doc });
                  }
                  }>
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
                <Form.Group>
                  <Form.Label>Select a doctor</Form.Label>
                  <Form.Select name="doctor" value={appoinment.doctor} onChange={(e) => {
                    const doc = e.target.value;
                    const dept = doctorToDepartment[doc];
                    setAppoinment({ ...appoinment, department: dept, doctor: doc });
                  }
                  }>
                    <option hidden>Choose a doctor</option>
                    <option value="Dr. Arjun Kumar">Dr. Arjun Kumar</option>
                    <option value="Dr. Vikram Reddy">Dr. Vikram Reddy</option>
                    <option value="Dr. Kavya Menon">Dr. Kavya Menon</option>
                    <option value="Dr. Rahul Mehta">Dr. Rahul Mehta</option>
                    <option value="Dr. Ananya Patel">Dr. Ananya Patel</option>
                    <option value="Dr. Neha Gupta">Dr. Neha Gupta</option>
                    <option value="Dr. Riya Sharma">Dr. Riya Sharma</option>
                    <option value="Dr. Suresh Iyer">Dr. Suresh Iyer</option>
                    <option value="Dr. Deepak Verma">Dr. Deepak Verma</option>
                    <option value="Dr. Aditya Rao">Dr. Aditya Rao</option>
                  </Form.Select>
                </Form.Group>
                <br />
                <div className='appoinmentsubmit'>
                  <Button type='submit'>Submit</Button>
                </div>
              </Form>
            </Offcanvas.Body>
          </Offcanvas>
        </Container>
      </div>
    </>
  )
}
