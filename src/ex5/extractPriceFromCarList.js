function extractPriceFromCarList(carList) {
  return carList.map(car => car.prix);
}

export default extractPriceFromCarList;
