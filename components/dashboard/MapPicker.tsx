// components/MapPicker.tsx

"use client";

import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
import { useState } from "react";

export default function MapPicker({ onSelect }: { onSelect: (loc: string) => void }) {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "YOUR_API_KEY",
  });

  const [marker, setMarker] = useState<any>(null);

  if (!isLoaded) return <p>Loading map...</p>;

  return (
    <GoogleMap
      zoom={10}
      center={{ lat: 33.5, lng: 36.3 }}
      mapContainerClassName="w-full h-64 rounded-xl"
      onClick={(e) => {
        const lat = e.latLng?.lat();
        const lng = e.latLng?.lng();

        setMarker({ lat, lng });
        onSelect(`${lat},${lng}`);
      }}
    >
      {marker && <Marker position={marker} />}
    </GoogleMap>
  );
}