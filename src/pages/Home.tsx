import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useLocation } from '../hooks/useLocation';
import LiveMap from '../components/map/LiveMap';
import RideForm from '../components/ride/RideForm';
import { Car, Shield, Clock, Navigation } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { handleFirestoreError, OperationType } from '../components/ErrorBoundary';

export default function Home() {
  const { location, error } = useLocation();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isBooking, setIsBooking] = useState(false);

  const handleBook = async (pickup: string, dropoff: string, fare: number) => {
    if (!user || !location) return;
    
    setIsBooking(true);
    try {
      const rideRef = await addDoc(collection(db, 'rides'), {
        clientUid: user.uid,
        pickup,
        dropoff,
        pickupCoords: location,
        status: 'searching',
        fare,
        createdAt: serverTimestamp()
      });
      navigate(`/tracking/${rideRef.id}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'rides');
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white pt-12 pb-24 px-6 rounded-b-[40px] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full -mr-20 -mt-20 opacity-50 blur-3xl" />
        <div className="relative z-10">
          <h1 className="text-4xl font-black mb-2 tracking-tight">Quick Drop</h1>
          <p className="text-blue-100 opacity-80">Reliable rides, anytime, anywhere.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 -mt-12 relative z-20">
        <div className="mb-8">
          <RideForm onBook={handleBook} />
        </div>

        {/* Map Preview */}
        <div className="mb-8">
          <h3 className="text-lg font-bold mb-4 text-gray-800 flex items-center gap-2">
            <Navigation className="w-5 h-5 text-blue-600" />
            Your Current Location
          </h3>
          {location ? (
            <LiveMap center={location} />
          ) : (
            <div className="h-[400px] bg-gray-200 animate-pulse rounded-2xl flex items-center justify-center text-gray-400">
              {error || 'Detecting location...'}
            </div>
          )}
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <FeatureCard icon={<Car className="w-6 h-6" />} label="Fast" />
          <FeatureCard icon={<Shield className="w-6 h-6" />} label="Safe" />
          <FeatureCard icon={<Clock className="w-6 h-6" />} label="24/7" />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2">
      <div className="text-blue-600">{icon}</div>
      <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">{label}</span>
    </div>
  );
}
