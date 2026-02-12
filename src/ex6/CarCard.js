function CarCard({ marque, modele, annee, prix, availableColors, onAddColor }) {
  return (
    <div style={styles.card}>
      <h3>{marque} {modele}</h3>
      <p>Année : {annee}</p>
      <p>Prix : {prix} €</p>

      <p><strong>Couleurs disponibles :</strong></p>
      <ul>
        {availableColors.length === 0 ? (
          <li>Aucune couleur</li>
        ) : (
          availableColors.map((color, index) => (
            <li key={index}>{color}</li>
          ))
        )}
      </ul>

      <button onClick={() => onAddColor(modele)}>
        Ajouter une couleur
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    margin: "10px",
    borderRadius: "8px",
    width: "250px"
  }
};

export default CarCard;
