import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useSocket } from '../context/SocketContext';
import LiveMap from '../components/map/LiveMap';
import { Phone, MessageCircle, User, Car } from 'lucide-react';
import { db } from '../firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../components/ErrorBoundary';

export default function Tracking() {
  const { rideId } = useParams();
  const socket = useSocket();
  const [rideData, setRideData] = useState<any>(null);
  const [driverLocation, setDriverLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    if (!rideId || rideId === 'demo') return;

    const unsubscribe = onSnapshot(doc(db, 'rides', rideId), (snapshot) => {
      if (snapshot.exists()) {
        setRideData(snapshot.data());
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, `rides/${rideId}`);
    });

    return () => unsubscribe();
  }, [rideId]);

  useEffect(() => {
    if (!socket || !rideId) return;

    socket.emit('join-ride', rideId);

    socket.on('location-updated', (data) => {
      setDriverLocation(data.location);
    });

    return () => {
      socket.off('location-updated');
    };
  }, [socket, rideId]);

  // Mock driver movement for demo if no real socket data
  useEffect(() => {
    if (!driverLocation) {
      const timer = setTimeout(() => {
        setDriverLocation({ lat: 37.7749, lng: -122.4194 });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [driverLocation]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 relative">
        {driverLocation ? (
          <LiveMap 
            center={driverLocation} 
            markers={[{ id: 'driver', position: driverLocation, label: 'Driver' }]} 
          />
        ) : (
          <div className="h-full bg-gray-200 animate-pulse flex items-center justify-center">
            Locating Driver...
          </div>
        )}
        
        {/* Floating Status */}
        <div className="absolute top-6 left-6 right-6">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/20 flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Status</p>
              <p className="text-lg font-black text-gray-800">{rideData?.status || 'Driver is on the way'}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Driver Info Card */}
      <div className="bg-white p-6 rounded-t-[40px] shadow-2xl border-t border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-black text-gray-800">John Doe</h3>
              <p className="text-sm text-gray-500">Toyota Camry • ABC-1234</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 transition-colors">
              <MessageCircle className="w-6 h-6" />
            </button>
            <button className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              <Phone className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col p-4 bg-gray-50 rounded-2xl">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Arrival</span>
              <span className="text-lg font-black text-blue-600 tracking-tight">4 mins</span>
            </div>
            <div className="flex flex-col p-4 bg-gray-50 rounded-2xl">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Fare</span>
              <span className="text-lg font-black text-green-600 tracking-tight">
                {rideData?.fare ? `$${rideData.fare.toFixed(2)}` : 'Calculating...'}
              </span>
            </div>
          </div>
          <button className="w-full py-4 text-red-600 font-bold hover:bg-red-50 transition-colors rounded-xl">
            Cancel Ride
          </button>
        </div>
      </div>
    </div>
  );
}
