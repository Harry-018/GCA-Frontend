const currencyFormatter = new Intl.NumberFormat("en-PH", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const distanceFormatter = new Intl.NumberFormat("en-PH", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const toFiniteNumber = (value) => {
  const number = Number(value);

  return Number.isFinite(number) ? number : 0;
};

export const formatCurrency = (value) =>
  `₱${currencyFormatter.format(toFiniteNumber(value))}`;

export const formatDistanceKm = (value) =>
  `${distanceFormatter.format(toFiniteNumber(value))} km`;
