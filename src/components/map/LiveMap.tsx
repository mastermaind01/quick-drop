import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { memo, useCallback, useState } from 'react';

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '12px'
};

interface LiveMapProps {
  center: { lat: number; lng: number };
  markers?: { id: string; position: { lat: number; lng: number }; label?: string }[];
}

function MapContent({ apiKey, center, markers }: { apiKey: string; center: { lat: number; lng: number }; markers: any[] }) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: apiKey
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);

  const onLoad = useCallback(function callback(map: google.maps.Map) {
    setMap(map);
  }, []);

  const onUnmount = useCallback(function callback(map: google.maps.Map) {
    setMap(null);
  }, []);

  if (loadError) {
    return (
      <div className="h-[400px] bg-gray-100 rounded-2xl flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-gray-200">
        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-4">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Map Load Error</h3>
        <p className="text-sm text-gray-500 max-w-xs">
          There was an error loading the Google Maps script. Please check your API key and network connection.
        </p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="h-[400px] bg-gray-100 rounded-2xl flex items-center justify-center animate-pulse">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={15}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={{
        disableDefaultUI: true,
        zoomControl: true,
      }}
    >
      <Marker position={center} label="You" />
      {markers.map((marker) => (
        <Marker key={marker.id} position={marker.position} label={marker.label} />
      ))}
    </GoogleMap>
  );
}

function LiveMap({ center, markers = [] }: LiveMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const isKeyValid = apiKey && apiKey !== "" && apiKey !== "YOUR_GOOGLE_MAPS_API_KEY";

  if (!isKeyValid) {
    return (
      <div className="h-[400px] bg-gray-100 rounded-2xl flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-gray-200">
        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 mb-4">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Maps API Key Required</h3>
        <p className="text-sm text-gray-500 max-w-xs">
          Please add your <strong>VITE_GOOGLE_MAPS_API_KEY</strong> to the Secrets panel in AI Studio to enable the live map.
        </p>
        <div className="mt-4 p-3 bg-white rounded-xl border border-gray-100 text-xs font-mono text-gray-400">
          VITE_GOOGLE_MAPS_API_KEY=...
        </div>
      </div>
    );
  }

  return <MapContent apiKey={apiKey} center={center} markers={markers} />;
}

export default memo(LiveMap);
