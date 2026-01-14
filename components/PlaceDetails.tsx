
import React from 'react';
import { Place } from '../types';
import { ArrowLeft, Share2, Heart, Navigation, Phone, Clock, Users } from 'lucide-react';

interface PlaceDetailsProps {
  place: Place;
  isFavorited?: boolean;
  onToggleFavorite?: () => void;
  onBack: () => void;
}

export const PlaceDetails: React.FC<PlaceDetailsProps> = ({ place, isFavorited, onToggleFavorite, onBack }) => {
  const handleRoute = () => {
    const query = encodeURIComponent(`${place.name}, ${place.city}`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const handleContact = () => {
    if (place.contact) {
      // Remove symbols for tel link
      const phone = place.contact.replace(/\D/g, '');
      window.open(`tel:+${phone}`, '_self');
    } else {
      alert("Contato não disponível para este local.");
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: place.name,
          text: place.emotionalDescription,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing', err);
      }
    } else {
      // Fallback
      navigator.clipboard.writeText(window.location.href);
      alert("Link copiado para a área de transferência!");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white overflow-y-auto hide-scrollbar animate-in slide-in-from-bottom duration-500">
      <div className="relative h-[45vh]">
        <img 
          src={place.images[0]} 
          alt={place.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
        
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 p-3 bg-white/20 backdrop-blur-lg rounded-full text-white hover:bg-white/40 transition-all active:scale-90"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="absolute top-6 right-6 flex gap-4">
          <button 
            onClick={handleShare}
            className="p-3 bg-white/20 backdrop-blur-lg rounded-full text-white hover:bg-white/40 transition-all active:scale-90"
          >
            <Share2 size={20} />
          </button>
          <button 
            onClick={onToggleFavorite}
            className={`p-3 backdrop-blur-lg rounded-full transition-all active:scale-125 ${isFavorited ? 'bg-red-500 text-white shadow-xl shadow-red-500/40' : 'bg-white/20 text-white'}`}
          >
            <Heart size={20} fill={isFavorited ? "currentColor" : "none"} />
          </button>
        </div>

        <div className="absolute bottom-10 left-8 right-8 text-white">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/70 mb-3 block">{place.category}</span>
          <h2 className="text-4xl font-bold serif leading-tight">{place.name}</h2>
        </div>
      </div>

      <div className="p-10 -mt-6 bg-white rounded-t-[40px] relative z-10 min-h-[55vh]">
        <div className="flex items-center gap-4 mb-10 overflow-x-auto hide-scrollbar pb-2">
            <InfoChip icon={<Clock size={16} />} title="Momento Ideal" value={place.bestTime} />
            <InfoChip icon={<Users size={16} />} title="Público" value={place.idealFor} />
        </div>

        <div className="mb-12">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold mb-4">A Experiência</h4>
          <p className="text-neutral-700 leading-relaxed text-lg font-light">
            {place.fullDescription}
          </p>
        </div>

        <div className="mb-12">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-bold mb-4">Localização</h4>
          <div className="flex items-start gap-4 p-6 bg-neutral-50 rounded-3xl border border-neutral-100">
            <div className="bg-white p-3 rounded-2xl shadow-sm">
              <Navigation className="text-neutral-900" size={20} />
            </div>
            <div>
              <p className="text-neutral-900 font-semibold">{place.location.address}</p>
              <p className="text-neutral-500 text-sm font-light mt-1">{place.city}, {place.region}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 sticky bottom-8 py-6 px-2 bg-white/90 backdrop-blur-md rounded-3xl mt-20 shadow-2xl shadow-black/5">
          <button 
            onClick={handleRoute}
            className="flex items-center justify-center gap-3 bg-neutral-900 text-white py-5 rounded-[20px] font-bold shadow-xl shadow-neutral-200 hover:bg-neutral-800 transition-all active:scale-95"
          >
            <Navigation size={18} />
            Traçar Rota
          </button>
          <button 
            onClick={handleContact}
            className="flex items-center justify-center gap-3 border-2 border-neutral-100 text-neutral-900 py-5 rounded-[20px] font-bold hover:bg-neutral-50 transition-all active:scale-95"
          >
            <Phone size={18} />
            Reservar
          </button>
        </div>
      </div>
    </div>
  );
};

const InfoChip: React.FC<{ icon: React.ReactNode, title: string, value: string }> = ({ icon, title, value }) => (
  <div className="flex items-center gap-4 shrink-0 bg-neutral-50 px-5 py-4 rounded-2xl border border-neutral-100">
    <div className="text-neutral-400 p-2 bg-white rounded-xl shadow-sm">{icon}</div>
    <div>
      <p className="text-[8px] uppercase tracking-widest text-neutral-400 font-bold leading-none mb-1.5">{title}</p>
      <p className="text-xs font-bold text-neutral-900">{value}</p>
    </div>
  </div>
);
