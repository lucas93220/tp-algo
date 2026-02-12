import { useState } from "react";
import initialCars from "./initialCars";
import CarCard from "./CarCard";
import AddCarForm from "./AddCarForm";

function App() {
  const [cars, setCars] = useState(initialCars);

  const handleAddCar = (newCar) => {
    setCars([...cars, newCar]);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Gestion des voitures</h1>

      <AddCarForm onAddCar={handleAddCar} />

      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        {cars.map((car) => (
          <CarCard key={car.id} {...car} />
        ))}
      </div>
    </div>
  );
}

export default App;
