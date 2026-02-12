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
      prix: Number(prix),
      availableColors: []
    };

    onAddCar(newCar);

    setMarque("");
    setModele("");
    setAnnee("");
    setPrix("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input placeholder="Marque" value={marque} onChange={(e) => setMarque(e.target.value)} required />
      <input placeholder="Modèle" value={modele} onChange={(e) => setModele(e.target.value)} required />
      <input type="number" placeholder="Année" value={annee} onChange={(e) => setAnnee(e.target.value)} required />
      <input type="number" placeholder="Prix" value={prix} onChange={(e) => setPrix(e.target.value)} required />
      <button type="submit">Ajouter</button>
    </form>
  );
}

export default AddCarForm;
