function addColorToCar(cars, modele, color) {
  return cars.map(car => {
    if (car.modele === modele) {
      return {
        ...car,
        availableColors: [...car.availableColors, color]
      };
    }
    return car;
  });
}

export default addColorToCar;
