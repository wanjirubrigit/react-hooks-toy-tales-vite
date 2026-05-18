import React from "react";

function handleSubmit(e) {
  e.preventDefault();

  const newToy = {
    name,
    image,
    likes: 0,
  };

  fetch("http://localhost:3000/toys", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newToy),
  })
    .then((res) => res.json())
    .then((addedToy) => {
      setToys([...toys, addedToy]);
    });
}

import { useState } from "react";

function ToyForm({ onAddToy }) {
  // ✅ ADD FORM STATE HERE
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newToy = {
      name,
      image,
      likes: 0,
    };

    onAddToy(newToy);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Toy name"
      />

      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        placeholder="Toy image URL"
      />

      <button type="submit">Add Toy</button>
    </form>
  );
}

export default ToyForm;