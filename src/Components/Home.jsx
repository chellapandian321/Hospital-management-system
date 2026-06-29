import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate=useNavigate();
  return (
    <>
    <div id='home'>
    <section id='homesection'>
      <div id='section'>
        <section>
         <h2><span>We care</span> <br />about your health</h2>
        <p>Technology in healthcare is not just about systems <br />it’s about improving lives.</p>
      </section>

      <section>
        <Button id='homebutton' onClick={()=>navigate('/Appoinment')}>Book Appoinment</Button>
      </section>
      </div>
      <aside>
        <div id='asideimage'>
          <img src="doctors.png" alt="image" width="350px" height="350px" style={{borderRadius:'50%',margin:'10px 0px 10px 10px'}}/>
        </div>
      </aside>      
    </section> 
    </div>
    </>
  )
}
