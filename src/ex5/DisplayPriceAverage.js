import extractPriceFromCarList from "./extractPriceFromCarList";
import priceAverage from "./priceAverage";

function DisplayPriceAverage({ cars }) {
  const prices = extractPriceFromCarList(cars);
  const average = priceAverage(prices);

  return (
    <h2>
      Prix moyen : {average.toFixed(2)} €
    </h2>
  );
}

export default DisplayPriceAverage;
