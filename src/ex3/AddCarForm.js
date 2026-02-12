import { useState } from "react";

function AddCarForm({ onAddCar }) {
  const [marque, setMarque] = useState("");
  const [modele, setModele] = useState("");
  const [annee, setAnnee] = useState("");
  const [prix, setPrix] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCar = {
      id: Date.now(),
      marque,
      modele,
      annee: Number(annee),
      prix: Number(prix)
    };

    onAddCar(newCar);

    // Reset formulaire
    setMarque("");
    setModele("");
    setAnnee("");
    setPrix("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Marque"
        value={marque}
        onChange={(e) => setMarque(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Modèle"
        value={modele}
        onChange={(e) => setModele(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Année"
        value={annee}
        onChange={(e) => setAnnee(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Prix"
        value={prix}
        onChange={(e) => setPrix(e.target.value)}
        required
      />

      <button type="submit">Ajouter</button>
    </form>
  );
}

const styles = {
  form: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    marginBottom: "20px"
  }
};

export default AddCarForm;
