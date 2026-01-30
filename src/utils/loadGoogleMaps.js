/**
 * Loads Google Maps JavaScript API with Places library.
 * Requires VITE_GOOGLE_MAPS_API_KEY in .env
 * @returns {Promise<void>} Resolves when script is loaded and google.maps is ready
 */
export function loadGoogleMapsScript() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return Promise.reject(new Error('VITE_GOOGLE_MAPS_API_KEY is not set in .env'));
  }
  if (typeof window === 'undefined') return Promise.reject(new Error('window is undefined'));

  if (window.google?.maps?.places) {
    return Promise.resolve();
  }

  const existing = document.querySelector('script[src*="maps.googleapis.com"]');
  if (existing) {
    return new Promise((resolve) => {
      if (window.google?.maps?.places) return resolve();
      existing.addEventListener('load', () => resolve());
    });
  }

  const script = document.createElement('script');
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);

  return new Promise((resolve, reject) => {
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Google Maps script'));
  });
}
