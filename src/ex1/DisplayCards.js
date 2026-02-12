import React from "react";
import CarCard from "./CarCard";

function DisplayCards() {
  const voitures = [
    { id: 1, marque: "Toyota", modele: "Corolla", annee: 2020, prix: 20000 },
    { id: 2, marque: "BMW", modele: "X5", annee: 2022, prix: 55000 },
    { id: 3, marque: "Audi", modele: "A4", annee: 2021, prix: 40000 },
    { id: 4, marque: "Mercedes", modele: "Classe C", annee: 2019, prix: 35000 },
    { id: 5, marque: "Peugeot", modele: "208", annee: 2023, prix: 22000 }
  ];

  return (
    <div style={styles.container}>
      {voitures.map((voiture) => (
        <CarCard
          key={voiture.id}
          marque={voiture.marque}
          modele={voiture.modele}
          annee={voiture.annee}
          prix={voiture.prix}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center"
  }
};

export default DisplayCards;
