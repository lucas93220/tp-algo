import React from "react";

function CarCard({ marque, modele, annee, prix }) {
  return (
    <div style={styles.card}>
      <h2>{marque} {modele}</h2>
      <p><strong>Année :</strong> {annee}</p>
      <p><strong>Prix :</strong> {prix} €</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "15px",
    margin: "10px",
    width: "200px",
    boxShadow: "2px 2px 8px rgba(0,0,0,0.1)"
  }
};

export default CarCard;
