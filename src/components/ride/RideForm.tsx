import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Navigation, DollarSign, Loader2, CheckCircle2 } from 'lucide-react';
import { getFareEstimate, FareEstimate } from '../../services/geminiService';

interface RideFormProps {
  onBook: (pickup: string, dropoff: string, fare: number) => void;
}

export default function RideForm({ onBook }: RideFormProps) {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [estimate, setEstimate] = useState<FareEstimate | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetEstimate = async () => {
    if (!pickup || !dropoff) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await getFareEstimate(pickup, dropoff);
      setEstimate(result);
    } catch (err) {
      console.error("Estimation error:", err);
      setError("Failed to get estimate. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleBook = () => {
    if (estimate) {
      onBook(pickup, dropoff, estimate.minFare);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Book a Ride</h2>
      <div className="space-y-4">
        <div className="relative">
          <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Pickup Location"
            value={pickup}
            onChange={(e) => {
              setPickup(e.target.value);
              setEstimate(null);
            }}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>
        <div className="relative">
          <Navigation className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Dropoff Location"
            value={dropoff}
            onChange={(e) => {
              setDropoff(e.target.value);
              setEstimate(null);
            }}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>

        <AnimatePresence>
          {estimate && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-blue-50 p-4 rounded-xl border border-blue-100"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-blue-600 uppercase tracking-widest">Estimated Fare</span>
                <span className="text-xl font-black text-blue-800">
                  ${estimate.minFare.toFixed(2)} - ${estimate.maxFare.toFixed(2)}
                </span>
              </div>
              <p className="text-xs text-blue-600/80 leading-relaxed">
                {estimate.explanation}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <p className="text-xs text-red-500 font-medium px-1">{error}</p>
        )}

        {!estimate ? (
          <button
            onClick={handleGetEstimate}
            disabled={isLoading || !pickup || !dropoff}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <DollarSign className="w-5 h-5" />
            )}
            {isLoading ? 'Calculating...' : 'Get Estimate'}
          </button>
        ) : (
          <button
            onClick={handleBook}
            className="w-full py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-200 flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            Confirm Booking
          </button>
        )}
      </div>
    </motion.div>
  );
}
