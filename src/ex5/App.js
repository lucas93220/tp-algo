import { useState } from "react";
import initialCars from "./initialCars";
import CarCard from "./CarCard";
import DisplayPriceAverage from "./DisplayPriceAverage";

function App() {
  const [cars] = useState(initialCars);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Liste des voitures</h1>

      <DisplayPriceAverage cars={cars} />

      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        {cars.map((car) => (
          <CarCard key={car.id} {...car} />
        ))}
      </div>
    </div>
  );
}

export default App;
