const getBoundingBox = (lat, lng, radiusKm) => {
  const deltaLat = radiusKm / 111;
  const deltaLng = radiusKm / (111 * Math.cos(lat * (Math.PI / 180)));

  return {
    minLat: lat - deltaLat,
    maxLat: lat + deltaLat,
    minLng: lng - deltaLng,
    maxLng: lng + deltaLng
  };
};

const calculateScore = (distance, expiryTime) => {
  const now = new Date();
  const diffMs = new Date(expiryTime) - now;
  const minutesToExpiry = Math.max(0, diffMs / (1000 * 60));
  
  // Score logic: 70% distance, 30% urgency
  // Lower score = Higher Priority
  return (0.7 * distance) + (0.3 * (minutesToExpiry / 60));
};

module.exports = { getBoundingBox, calculateScore };