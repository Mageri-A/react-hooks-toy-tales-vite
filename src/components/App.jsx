import React, { useState, useEffect } from "react";

import Header from "./Header";
import ToyForm from "./ToyForm";
import ToyContainer from "./ToyContainer";

const API_URL = "http://localhost:3001/toys";

function App() {
  const [showForm, setShowForm] = useState(false);
  // App owns the toys array because ToyForm and ToyContainer both need it
  const [toys, setToys] = useState([]);

  // GET all toys once, when the app first loads
  useEffect(() => {
    fetch(API_URL)
      .then((r) => r.json())
      .then((data) => setToys(data));
  }, []);

  function handleClick() {
    setShowForm((showForm) => !showForm);
  }

  // Called by ToyForm after a successful POST; adds the new toy to the end
  function handleAddToy(newToy) {
    setToys([...toys, newToy]);
  }

  // Called by ToyCard after a successful DELETE; keeps every toy except the deleted one
  function handleDeleteToy(deletedId) {
    setToys(toys.filter((toy) => toy.id !== deletedId));
  }

  return (
    <>
      <Header />
      {showForm ? <ToyForm onAddToy={handleAddToy} /> : null}
      <div className="buttonContainer">
        <button onClick={handleClick}>Add a Toy</button>
      </div>
      <ToyContainer toys={toys} onDeleteToy={handleDeleteToy} />
    </>
  );
}

export default App;