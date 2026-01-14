
import React from 'react';
import { Place } from '../types';
import { MapPin, ArrowUpRight } from 'lucide-react';

interface PlaceCardProps {
  place: Place;
  onClick: (place: Place) => void;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ place, onClick }) => {
  return (
    <div 
      className="group relative overflow-hidden rounded-2xl bg-white premium-shadow transition-all duration-500 hover:-translate-y-1 mb-6 cursor-pointer"
      onClick={() => onClick(place)}
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img 
          src={place.images[0]} 
          alt={place.name} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-[10px] uppercase tracking-widest font-semibold text-white/70 mb-1 block">
              {place.category} • {place.styles[0]}
            </span>
            <h3 className="text-xl font-bold mb-2 serif">{place.name}</h3>
            <p className="text-sm text-white/90 italic line-clamp-2 max-w-[85%] font-light leading-relaxed">
              "{place.emotionalDescription}"
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 transition-all hover:bg-white/20">
            <ArrowUpRight size={20} />
          </div>
        </div>

        <div className="flex items-center gap-1 mt-4 text-[10px] text-white/60">
          <MapPin size={10} />
          <span>{place.city}, {place.region}</span>
        </div>
      </div>
    </div>
  );
};
