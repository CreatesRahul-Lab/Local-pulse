export interface GeoLocation {
  latitude: number;
  longitude: number;
  city?: string;
  state?: string;
  country?: string;
}

export async function getUserLocation(): Promise<GeoLocation | null> {
  if (!navigator.geolocation) {
    console.error('Geolocation is not supported');
    return null;
  }

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Reverse geocode to get city/state
        try {
          const location = await reverseGeocode(latitude, longitude);
          resolve(location);
        } catch (error) {
          console.error('Reverse geocoding failed:', error);
          resolve({ latitude, longitude });
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        resolve(null);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
}

async function reverseGeocode(
  latitude: number,
  longitude: number
): Promise<GeoLocation> {
  // Using OpenStreetMap Nominatim API (free, no API key required)
  const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'LocalPulse/1.0',
      },
    });

    if (!response.ok) {
      throw new Error('Reverse geocoding failed');
    }

    const data = await response.json();
    
    return {
      latitude,
      longitude,
      city: data.address?.city || data.address?.town || data.address?.village || 'Unknown',
      state: data.address?.state || 'Unknown',
      country: data.address?.country || 'India',
    };
  } catch (error) {
    console.error('Reverse geocode error:', error);
    return { latitude, longitude };
  }
}

// Get default location based on IP (fallback)
export async function getLocationFromIP(): Promise<GeoLocation | null> {
  try {
    const response = await fetch('https://ipapi.co/json/');
    if (!response.ok) throw new Error('IP geolocation failed');
    
    const data = await response.json();
    
    return {
      latitude: data.latitude,
      longitude: data.longitude,
      city: data.city,
      state: data.region,
      country: data.country_name,
    };
  } catch (error) {
    console.error('IP geolocation error:', error);
    return null;
  }
}

// Store location in localStorage
export function saveLocation(location: GeoLocation) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('userLocation', JSON.stringify(location));
  }
}

// Get saved location from localStorage
export function getSavedLocation(): GeoLocation | null {
  if (typeof window === 'undefined') return null;
  
  const saved = localStorage.getItem('userLocation');
  if (!saved) return null;
  
  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
}
