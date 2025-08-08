import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route as RouteElement, Link } from 'react-router-dom';
import { Navbar, Nav, NavDropdown, Carousel } from 'react-bootstrap';
import DestinationList from './DestinationList.jsx';
import DestinationDetail from './DestinationDetail.jsx';
import ContactForm from './ContactForm.jsx';
import './App.css';
import  Car  from './Car.jsx';

const App = () => {
  return (
    <Router>
      <div>
        <Navbar className='custom-navbar' expand="lg">
          <Navbar.Brand className='brand-heading'>INCREDIBLE INDIA</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className='ms-auto'>
              <Nav.Link href="#places" className='nav-link'>Places</ Nav.Link>
              <Nav.Link href="#contact" className='nav-link'>Contact</Nav.Link>
              <NavDropdown title='Explore' id='basic-nav-dropdown'>
                <NavDropdown.Item href="#places">Travel</NavDropdown.Item>
                <NavDropdown.Item  href="#places">Destinations</NavDropdown.Item>
                <NavDropdown.Item href="#contact">Experience</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Navbar>


        <Car/>

        <br />
        <div id ='places'>
        <Routes>
          <RouteElement   path='/' element={<DestinationList />} />
          <RouteElement  path='/Destinations/:id' element={<DestinationDetail />} />
          <RouteElement  path='/contact' element={<ContactForm />} />
        </Routes>
        </div>

        {/* Footer */}
        <div className='custom-footer' id='contact'>
          <div className='footer-section'>
            <h3>Connect With Us</h3>
            <ul className='social-links'>
              <li><a href='https://www.facebook.com' target='_blank' rel='noopener noreferrer'>Facebook</a></li>
              <li><a href='https://www.twitter.com' target='_blank' rel='noopener noreferrer'>Twitter</a></li>
              <li><a href='https://www.instagram.com' target='_blank' rel='noopener noreferrer'>Instagram</a></li>
            </ul>
          </div>

          <div className='footer-section'>
            <h3>Contact Us</h3>
            <p>Email: Shivam@email.com</p>
            <p>Phone: +91 1234567890</p>
          </div>

          <div className='footer-section'>
            <h3>Newsletter</h3>
            <p>Subscribe to our newsletter for the latest updates.</p>
            <form>
              <input type='email' placeholder='Enter your email' />
              <button type='submit'>Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;