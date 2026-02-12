import { useState } from "react";
import cars from "./cars";
import sortCar from "./SortCar";
import CarCard from "./carCard";

function App() {
  const [ordreCroissant, setOrdreCroissant] = useState(true);

  const voituresTriees = sortCar(cars, ordreCroissant);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Tri des voitures par prix</h1>

      <button onClick={() => setOrdreCroissant(!ordreCroissant)}>
        Trier en {ordreCroissant ? "décroissant" : "croissant"}
      </button>

      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>
        {voituresTriees.map((voiture) => (
          <CarCard key={voiture.id} {...voiture} />
        ))}
      </div>
    </div>
  );
}

export default App;
