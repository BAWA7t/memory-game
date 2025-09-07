import React from "react";
//import "./Components/Card.css"; // For styling

function Card({ image, name, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={image} alt={name} />
      <p>{name}</p>
    </div>
  );
}

export default Card;
