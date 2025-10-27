'use client';

import { useEffect, useState } from 'react';
import { getUserLocation, getLocationFromIP, getSavedLocation, saveLocation, type GeoLocation } from '@/lib/utils/geolocation';
import { Button } from '@/components/ui/button';

interface LocationDetectorProps {
  onLocationDetected: (location: GeoLocation) => void;
}

export function LocationDetector({ onLocationDetected }: LocationDetectorProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<GeoLocation | null>(null);

  useEffect(() => {
    // Try to load saved location on mount
    const saved = getSavedLocation();
    if (saved) {
      setLocation(saved);
      onLocationDetected(saved);
    } else {
      // Auto-detect using IP as fallback
      detectLocationFromIP();
    }
  }, []);

  const detectLocation = async () => {
    setLoading(true);
    setError(null);

    try {
      const loc = await getUserLocation();
      
      if (loc) {
        setLocation(loc);
        saveLocation(loc);
        onLocationDetected(loc);
        
  // Automatically trigger scraper to fetch news for this location
  // Use the trigger endpoint which runs the scraper server-side
  await triggerScraperForLocation(loc);
      } else {
        throw new Error('Location detection failed');
      }
    } catch (err) {
      setError('Unable to detect location. Please enable location services.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const detectLocationFromIP = async () => {
    setLoading(true);
    try {
      const loc = await getLocationFromIP();
      if (loc) {
        setLocation(loc);
        saveLocation(loc);
        onLocationDetected(loc);
        
  // Automatically trigger scraper for IP-detected location too
  await triggerScraperForLocation(loc);
      }
    } catch (err) {
      console.error('IP geolocation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const triggerScraperForLocation = async (loc: GeoLocation) => {
    try {
      console.log(`🔄 Triggering scraper for ${loc.city}, ${loc.state} via /api/scrape/trigger...`);

      const res = await fetch('/api/scrape/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          city: loc.city,
          state: loc.state,
          country: loc.country,
          latitude: loc.latitude,
          longitude: loc.longitude,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        console.log('✅ Scraper triggered successfully:', data);
        // Optionally: dispatch a custom event so the feed can refresh
        window.dispatchEvent(new CustomEvent('scrapeComplete', { detail: data }));
      } else {
        console.warn('⚠️ Scraper trigger failed:', res.status);
      }
    } catch (err) {
      console.error('Failed to trigger scraper:', err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">Your Location</h3>
          {location ? (
            <p className="text-sm text-gray-600">
              📍 {location.city}, {location.state}, {location.country}
            </p>
          ) : (
            <p className="text-sm text-gray-500">Location not detected</p>
          )}
          {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
        </div>

        <Button
          onClick={detectLocation}
          disabled={loading}
          variant="outline"
          size="sm"
        >
          {loading ? 'Detecting...' : '🎯 Detect Location'}
        </Button>
      </div>
    </div>
  );
}
