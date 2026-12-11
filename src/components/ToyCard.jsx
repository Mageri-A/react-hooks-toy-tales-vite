import React from "react";

const API_URL = "http://localhost:3001/toys";

function ToyCard({ toy, onDeleteToy }) {
  const { id, name, image, likes } = toy;

  // DELETE this toy on the backend, then tell App to remove it from state
  function handleDonate() {
    fetch(`${API_URL}/${id}`, { method: "DELETE" }).then(() =>
      onDeleteToy(id)
    );
  }

  return (
    <div className="card" data-testid="toy-card">
      <h2>{name}</h2>
      <img src={image} alt={name} className="toy-avatar" />
      <p>{likes} Likes </p>
      <button className="like-btn">Like {"<3"}</button>
      <button className="del-btn" onClick={handleDonate}>
        Donate to GoodWill
      </button>
    </div>
  );
}

export default ToyCard;