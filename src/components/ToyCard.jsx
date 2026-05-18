import React from "react";

function ToyCard({ toy }) {
  return (
    <div>
      <img src={toy.image} alt={toy.name} />
      <h2>{toy.name}</h2>
      <p>{toy.likes} Likes</p>
    </div>
  );
}

export default ToyCard;
