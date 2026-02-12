function SortCar(voitures, ordre) {
  return [...voitures].sort((a, b) =>
    ordre ? a.prix - b.prix : b.prix - a.prix
  );
}

export default SortCar;
