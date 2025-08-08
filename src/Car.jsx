import React from 'react';
import { Carousel } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Car.css'; // ensure this CSS file is created and linked

const Car = () => {
  const images = [
    { src: '/1.jpg', alt: 'Taj Mahal' },
    { src: '/2.jpg', alt: 'Golden Temple' },
    { src: '/3.jpg', alt: 'Kerala Backwaters' },
    { src: '/4.jpg', alt: 'Red Fort' },
  ];

  const handleScrollDown = () => {
    const target = document.getElementById('places');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="carousel-wrapper">
      <Carousel fade controls indicators interval={3000}>
        {images.map((img, index) => (
          <Carousel.Item key={index}>
            <img
              className="d-block w-100"
              src={img.src}
              alt={img.alt}
              style={{
                objectFit: 'cover',
                height: '90vh',
              }}
            />
          </Carousel.Item>
        ))}
      </Carousel>

      {/* Center Scroll Button */}
      <button className="center-scroll-btn" onClick={handleScrollDown}>
        ↓
      </button>
    </div>
  );
};

export default Car;
