import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import destinations from './Destinations.js';

const List = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  gap: 20px;
`;

const ListItem = styled.li`
  width: 250px;
  background: #fff;
  padding: 16px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;
  &:hover {
    transform: scale(1.03);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
`;

const Button = styled.button`
  background: ${props => (props.favorited ? '#e74c3c' : '#3498db')};
  color: #fff;
  border: none;
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 10px;
  font-size: 14px;
`;

const DestinationList = () => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  return (
    <div style={{ backgroundColor: "#c8e2fa", padding: "2%" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Popular Destinations</h2>
      <List>
        {destinations.map((destination) => (
          <ListItem key={destination.id}>
            <Link
              to={`/Destinations/${destination.id}`}
              style={{ textDecoration: 'none', color: '#333' }}
            >
              <Image src={destination.image} alt={destination.name} />
              <h3>{destination.name}</h3>
              <h5>Best time: {destination.bestTime}</h5>
              <h6>Rating: {destination.rating} ⭐</h6>
            </Link>
            <Button
              favorited= {favorites.includes(destination.id)}
              onClick={() => toggleFavorite(destination.id)}
            >
              {favorites.includes(destination.id)
                ? '❤️ Remove from Favorites'
                : '🤍 Add to Favorites'}
            </Button>
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default DestinationList;
