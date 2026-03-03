'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { MapPin, Navigation, Loader2 } from 'lucide-react';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '0.75rem'
};

const defaultCenter = {
  lat: -1.286389, // Nairobi
  lng: 36.817223
};

interface LocationPickerProps {
  onLocationSelect: (lat: number, lng: number, address?: string) => void;
}

export default function LocationPicker({ onLocationSelect }: LocationPickerProps) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ''
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [position, setPosition] = useState<google.maps.LatLngLiteral>(defaultCenter);
  const [address, setAddress] = useState<string>('');
  const [isLocating, setIsLocating] = useState(false);

  const reverseGeocode = useCallback(async (lat: number, lng: number) => {
    if (!window.google) return;
    const geocoder = new window.google.maps.Geocoder();
    try {
      const response = await geocoder.geocode({ location: { lat, lng } });
      if (response.results[0]) {
        const addr = response.results[0].formatted_address;
        setAddress(addr);
        onLocationSelect(lat, lng, addr);
      }
    } catch (error) {
      console.error('Geocoding failed:', error);
    }
  }, [onLocationSelect]);

  const handleMapClick = useCallback((e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const newPos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
      setPosition(newPos);
      reverseGeocode(newPos.lat, newPos.lng);
    }
  }, [reverseGeocode]);

  const getCurrentLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const newPos = {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          };
          setPosition(newPos);
          map?.panTo(newPos);
          reverseGeocode(newPos.lat, newPos.lng);
          setIsLocating(false);
        },
        () => {
          setIsLocating(false);
          alert('Could not get your location. Please select manually on the map.');
        }
      );
    }
  };

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  if (!isLoaded) return (
    <div className="h-[400px] w-full bg-slate-100 rounded-xl flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={position}
          zoom={13}
          onLoad={onLoad}
          onUnmount={onUnmount}
          onClick={handleMapClick}
          options={{
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false
          }}
        >
          <Marker position={position} />
        </GoogleMap>
        
        <button
          onClick={getCurrentLocation}
          disabled={isLocating}
          className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-slate-50 transition-colors disabled:opacity-50"
          title="Use current location"
        >
          {isLocating ? (
            <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
          ) : (
            <Navigation className="w-6 h-6 text-blue-600" />
          )}
        </button>
      </div>

      {address && (
        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <MapPin className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-blue-900">Selected Location</p>
            <p className="text-sm text-blue-700">{address}</p>
          </div>
        </div>
      )}
    </div>
  );
}
