import React from "react";
import styled from 'styled-components';
import destinations from './Destinations.js';

const DetailContainer =  styled.div`
max-width: 600px;
margin: auto;`;

const DetailImage = styled.img`
width: 100%;
height: auto;
border-radius:8px;
margin-bottom: 20px;
`;

const DetailButton = styled.button`
background: #3498db;
color: white;
border: none;
padding: 10px; 
border-radius: 5px;
cursor: pointer;
;`

const DestinationDetail = ({match}) => {
    const destinationsId = parseInt(match.params.id);
    const destination = destinations.find(dest=> dest.id === destinationsId);
    if (!destination) {
        return <div style={{textAlign: 'center', }}>Destination not Found</div>;
    }

    return (
        <DetailContainer>
            <h2>{destination.name}</h2>
            <DetailImage src={destination.image} alt={destination.name} />
            <p>{destination.description}</p>
            <p>Rating:
                {destination.rating || 'Not Available'}
            </p>
            <p>
                Best Time to Visit: 
                {destination.bestTime || 'Not Specified'}
            </p>
            <DetailButton>Book Now</DetailButton>
        </DetailContainer>
    );
};

export default DestinationDetail;