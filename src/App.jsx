import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './Components/Nav.jsx';
import Home from './Components/Home.jsx';
import Doctors from './Components/Doctors.jsx';
import AboutUs from './Components/AboutUs.jsx';
import ContactUs from './Components/ContactUs.jsx';
import Service from './Components/Service.jsx';
import StaffLogin from './Components/StaffLogin.jsx';
import StaffSignUp from './Components/StaffSignup.jsx';
import Appoinment from './Components/Appoinment.jsx';
import Admin from './Components/Admin.jsx';
import Staff from './Components/Staff.jsx';
import Footer from './Components/Footer.jsx';

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Service" element={<Service />} />
          <Route path="/Doctors" element={<Doctors />} />
          <Route path="/AboutUs" element={<AboutUs />} />
          <Route path="/ContactUs" element={<ContactUs />} />
          <Route path='/StaffLogin' element={<StaffLogin />}></Route>
          <Route path='/StaffSignup' element={<StaffSignUp />}></Route>
          <Route path='/Appoinment' element={<Appoinment />}></Route>
          <Route path='/Admin' element={<Admin/>}></Route>
          <Route path='/Staff' element={<Staff/>}></Route>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}