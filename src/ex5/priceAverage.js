function priceAverage(numbers) {
  if (numbers.length === 0) return 0;

  const sum = numbers.reduce((acc, value) => acc + value, 0);
  return sum / numbers.length;
}

export default priceAverage;
