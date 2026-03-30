import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { SocketProvider } from './context/SocketContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import Home from './pages/Home';
import Tracking from './pages/Tracking';
import { Home as HomeIcon, History, User as UserIcon, Map as MapIcon, LogIn } from 'lucide-react';

function AppContent() {
  const { user, isAuthReady, login } = useAuth();

  if (!isAuthReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
        <div className="w-24 h-24 bg-blue-600 rounded-3xl flex items-center justify-center text-white mb-8 shadow-2xl shadow-blue-200">
          <MapIcon className="w-12 h-12" />
        </div>
        <h1 className="text-4xl font-black text-gray-800 mb-4 tracking-tight">Quick Drop</h1>
        <p className="text-gray-500 mb-12 max-w-xs">Your reliable ride-sharing partner. Sign in to start your journey.</p>
        <button
          onClick={login}
          className="w-full max-w-xs py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-3"
        >
          <LogIn className="w-6 h-6" />
          Sign in with Google
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl relative">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tracking/:rideId" element={<Tracking />} />
        <Route path="/history" element={<div className="p-10 text-center font-bold text-gray-400">Ride History Coming Soon</div>} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-lg border-t border-gray-100 px-6 py-4 flex justify-between items-center z-50">
        <NavLink to="/" icon={<HomeIcon className="w-6 h-6" />} label="Home" />
        <NavLink to="/tracking/demo" icon={<MapIcon className="w-6 h-6" />} label="Track" />
        <NavLink to="/history" icon={<History className="w-6 h-6" />} label="History" />
        <NavLink to="/profile" icon={<UserIcon className="w-6 h-6" />} label="Profile" />
      </nav>
    </div>
  );
}

function Profile() {
  const { user, logout } = useAuth();
  return (
    <div className="p-8">
      <div className="flex flex-col items-center gap-4 mb-12">
        <img src={user?.photoURL || ''} alt="" className="w-24 h-24 rounded-full border-4 border-blue-100" referrerPolicy="no-referrer" />
        <div className="text-center">
          <h2 className="text-2xl font-black text-gray-800">{user?.displayName}</h2>
          <p className="text-gray-500">{user?.email}</p>
        </div>
      </div>
      <button
        onClick={logout}
        className="w-full py-4 bg-red-50 text-red-600 font-bold rounded-2xl hover:bg-red-100 transition-colors"
      >
        Sign Out
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <SocketProvider>
          <Router>
            <AppContent />
          </Router>
        </SocketProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

function NavLink({ to, icon, label, active = false }: { to: string; icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <Link to={to} className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-blue-600 scale-110' : 'text-gray-400 hover:text-gray-600'}`}>
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
    </Link>
  );
}
