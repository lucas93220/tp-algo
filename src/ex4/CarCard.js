import DeleteButton from "./DeleteButton";

function CarCard({ marque, modele, annee, prix, onDelete }) {
  return (
    <div style={styles.card}>
      <h3>{marque} {modele}</h3>
      <p>Année : {annee}</p>
      <p>Prix : {prix} €</p>

      <DeleteButton onDelete={onDelete} />
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    margin: "10px",
    borderRadius: "8px",
    width: "200px"
  }
};

export default CarCard;
