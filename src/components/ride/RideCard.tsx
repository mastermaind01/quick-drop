import { motion } from 'motion/react';
import { MapPin, Clock, Star } from 'lucide-react';

interface RideCardProps {
  ride: {
    id: string;
    pickup: string;
    dropoff: string;
    status: string;
    driver?: { name: string; rating: number };
  };
}

export default function RideCard({ ride }: RideCardProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm mb-4"
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
          ride.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
        }`}>
          {ride.status}
        </span>
        <span className="text-gray-400 text-sm font-mono">#{ride.id.slice(-6)}</span>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <p className="text-sm text-gray-600 truncate">{ride.pickup}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <p className="text-sm text-gray-600 truncate">{ride.dropoff}</p>
        </div>
      </div>

      {ride.driver && (
        <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-200" />
            <div>
              <p className="text-sm font-bold text-gray-800">{ride.driver.name}</p>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-xs text-gray-500">{ride.driver.rating}</span>
              </div>
            </div>
          </div>
          <Clock className="w-4 h-4 text-gray-400" />
        </div>
      )}
    </motion.div>
  );
}
