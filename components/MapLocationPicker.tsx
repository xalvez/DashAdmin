'use client';

import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { useState, useEffect } from 'react';
import L from 'leaflet';
import axios from 'axios';

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function LocationMarker({ onChange }: any) {
  const [position, setPosition] = useState<any>(null);

  useMapEvents({
    async click(e) {
      setPosition(e.latlng);

      const { lat, lng } = e.latlng;

      try {
        const res = await axios.get('https://nominatim.openstreetmap.org/reverse', {
          params: {
            lat,
            lon: lng,
            format: 'json',
          },
        });

        onChange({
          lat,
          lng,
          name: res.data.display_name,
        });
      } catch {
        onChange({
          lat,
          lng,
          name: 'موقع غير معروف',
        });
      }
    },
  });

  if (!position) return null;

  return <Marker position={position} />;
}

export default function MapLocationPicker({ onLocationChange }: any) {
  const [mounted, setMounted] = useState(false);
  const [locationName, setLocationName] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleChange = (loc: any) => {
    setLocationName(loc.name);
    onLocationChange(loc);
  };

  if (!mounted) return null; // يمنع الخطأ

  return (
    <div className="space-y-4">
      <div className="h-[350px] w-full rounded-xl overflow-hidden border">
        <MapContainer center={[33.5, 36.3]} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationMarker onChange={handleChange} />
        </MapContainer>
      </div>

      {locationName && (
        <div className="bg-muted p-3 rounded-lg text-sm text-right">
          📍 الموقع المختار
          <span className="block font-medium mt-1">{locationName}</span>
        </div>
      )}
    </div>
  );
}
