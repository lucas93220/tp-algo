import { useState } from "react";
import initialCars from "./initialCars";
import addColorToCar from "./addColorToCar";
import CarCard from "./CarCard";
import AddCarForm from "./AddCarForm";

function App() {
  const [cars, setCars] = useState(initialCars);

  const handleAddCar = (newCar) => {
    setCars([...cars, newCar]);
  };

  const handleAddColor = (modele) => {
    const color = prompt("Entrez une couleur :");
    if (color) {
      const updatedCars = addColorToCar(cars, modele, color);
      setCars(updatedCars);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Gestion des voitures</h1>

      <AddCarForm onAddCar={handleAddCar} />

      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        {cars.map((car) => (
          <CarCard
            key={car.id}
            {...car}
            onAddColor={handleAddColor}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
