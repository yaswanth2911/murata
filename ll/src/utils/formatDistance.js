const formatDistance = distance => {
  const meters = Number(distance);

  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(
      1
    )} km`;
  }

  return `${meters} m`;
};

export default formatDistance;