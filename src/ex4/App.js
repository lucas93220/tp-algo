import { useState } from "react";
import initialCars from "./initialCars";
import deleteElement from "./deleteElement";
import CarCard from "./CarCard";

function App() {
  const [cars, setCars] = useState(initialCars);

  const handleDelete = (index) => {
    const updatedCars = deleteElement(cars, index);
    setCars(updatedCars);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Suppression de voitures</h1>

      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        {cars.map((car, index) => (
          <CarCard
            key={car.id}
            {...car}
            onDelete={() => handleDelete(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
