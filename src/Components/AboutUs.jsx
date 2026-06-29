import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Container, Card, Carousel } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useNavigate } from 'react-router-dom';

export default function AboutUs() {
  const navigate = useNavigate();
  return (
    <>
      <div className='aboutcontainer'>
        <div id='aboutcontent'>
          <h2 style={{ color: "#14B8A6" }} > Who Are We</h2>
          <h3>Compassionate Care <br /> For a <span style={{ color: "#14B8A6" }}>Healthier Tomorrow</span></h3>
          <Button onClick={() => navigate('/Appoinment')} style={{ marginTop: '10px' }}>Book Appoinment</Button>
        </div>
        <div>
          <img src="abouthospital.png" alt="hospital" width="700px" height="400" style={{ borderRadius: '50px' }} />
        </div>
      </div>


      <div id='missionvision'>
        <div className='missionvision'>
          <i className="bi bi-graph-up-arrow"></i>
          <div>
            <h3>Our Mission</h3>
            <p>To provide accessible, affordable and quality healthcare services with compassion and integrity.</p>
          </div>
        </div>

        <div className='missionvision'>
          <i className="bi bi-eye"></i>
          <div>
            <h3>Our Vision</h3>
            <p>To be a leading healthcare institution recognized for clinical excellence and patient trust.</p>
          </div>
        </div>

      </div>

      <div id='aboutpara'>
        <h2>Our Story</h2>
        <p>Medicare Hospital is a trusted healthcare institution dedicated to providing high-quality
          medical services with compassion and excellence. Our team of experienced doctors, skilled nurses,
          and healthcare professionals work together to ensure the best possible care for every patient.
          Equipped with modern medical technology and advanced treatment facilities, we offer comprehensive
          healthcare services across multiple specialties. Our mission is to improve the health and well-being
          of our community by delivering safe, affordable, and patient-centered care. At Medicare Hospital,
          we believe that every patient deserves respect, comfort, and personalized attention throughout
          their healthcare journey.</p>


        <div id='aboutcardcontainer'>
          <div className='cards'>
            <i className="bi bi-calendar4-week"></i>
            <div>
              <h3>10+</h3>
              <p>years of experience</p>
            </div>
          </div>
          <div className='cards'>
            <i className="bi bi-person-fill"></i>
            <div>
              <h3>50+</h3>
              <p>Expert Doctors</p>
            </div>
          </div>
          <div className='cards'>
            <i className="bi bi-people-fill"></i>
            <div>
              <h3>10,000+</h3>
              <p>Happy Patients</p>
            </div>
          </div>
        </div>
      </div>


      <Carousel interval={4000}>
        <Carousel.Item >
          <div className='aboutcarousel'>
            <Card className='aboutcard'>
              <Card.Header >
                <Card.Img src="person1.png"></Card.Img>
              </Card.Header>
              <Card.Body>
                <div className='d-flex justify-content-between'>
                  <Card.Title>Sneha R</Card.Title>
                  <Card.Text className='star'>⭐⭐⭐⭐⭐</Card.Text>
                </div>
                <Card.Text>I had a wonderful experience at Medicare Hospital. The nursing staff was supportive,
                  and the doctors provided outstanding care.</Card.Text>

              </Card.Body>
            </Card>
            <Card className='aboutcard'>
              <Card.Header>
                <Card.Img src='person6.png'></Card.Img>
              </Card.Header>
              <Card.Body>
                <div className='d-flex justify-content-between'>
                  <Card.Title> Ramesh S</Card.Title>
                  <Card.Text className='star'>⭐⭐⭐⭐⭐</Card.Text>
                </div>
                <Card.Text>The doctors took the time to understand my concerns and provided personalized treatment.
                  I am grateful for their exceptional care.</Card.Text>
              </Card.Body>
            </Card>

            <Card className='aboutcard'>
              <Card.Header>
                <Card.Img src='person2.png'></Card.Img>
              </Card.Header>
              <Card.Body>
                <div className='d-flex justify-content-between'>
                  <Card.Title>Priya M</Card.Title>
                  <Card.Text className='star'>⭐⭐⭐⭐⭐</Card.Text>
                </div>
                <Card.Text>The hospital facilities are modern and well-maintained.
                  The doctors explained every step of my treatment clearly and patiently</Card.Text>

              </Card.Body>
            </Card>

          </div>

        </Carousel.Item>

        <Carousel.Item>
          <div className='aboutcarousel'>

            <Card className='aboutcard'>
              <Card.Header>
                <Card.Img src='person5.png'></Card.Img>
              </Card.Header>
              <Card.Body>
                <div className='d-flex justify-content-between'>
                  <Card.Title>Vijay P</Card.Title>
                  <Card.Text className='star'>⭐⭐⭐⭐⭐</Card.Text>
                </div>
                <Card.Text>The emergency team responded quickly and professionally.
                  Their dedication and expertise gave me confidence during a difficult time.</Card.Text>
              </Card.Body>
            </Card>


            <Card className='aboutcard'>
              <Card.Header>
                <Card.Img src='person3.png'></Card.Img>
              </Card.Header>
              <Card.Body>
                <div className='d-flex justify-content-between'>
                  <Card.Title>Lakshmi T</Card.Title>
                  <Card.Text className='star'>⭐⭐⭐⭐⭐</Card.Text>
                </div>
                <Card.Text>The doctors and staff were very caring and professional.
                  I received excellent treatment and felt comfortable throughout my recovery.</Card.Text>
              </Card.Body>
            </Card>

            <Card className='aboutcard'>
              <Card.Header>
                <Card.Img src='person4.png'></Card.Img>
              </Card.Header>
              <Card.Body>
                <div className='d-flex justify-content-between'>
                  <Card.Title>Arun K</Card.Title>
                  <Card.Text className='star'>⭐⭐⭐⭐⭐</Card.Text>
                </div>
                <Card.Text>From appointment booking to discharge, the entire process was smooth and efficient.
                  Highly recommended for quality healthcare services.</Card.Text>
              </Card.Body>
            </Card>


          </div>
        </Carousel.Item>
      </Carousel>


      <Container className='aboutfootercontainer'>
        <div className='aboutfooterdivone'>
          <div className='aboutfooterdivtwo'>
            <i class="bi bi-calendar3"></i>
          </div>
          <div className='align-content-center text-white'>
            <h3>Need a Medical Assistance?</h3>
            <h6>Book an appoinment with our experts today.</h6>
          </div>
        </div>
        <div className='aboutfooterdivthree'>
          <Button>Book Appoinment</Button>
          <img src="logonew.jpeg" alt="img" style={{opacity:'0.5'}} />
        </div>
      </Container>

    </>
  )
}
