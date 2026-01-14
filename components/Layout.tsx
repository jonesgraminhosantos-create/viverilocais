
import React from 'react';
import { Home, Search, Heart, User, Briefcase } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white border-x border-gray-100 overflow-x-hidden relative">
      <header className="p-6 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold italic tracking-tight text-neutral-900 serif">Vivere</h1>
        <div className="flex gap-4">
          <button onClick={() => setActiveTab('business')} className="text-xs font-medium uppercase tracking-widest text-neutral-400 hover:text-neutral-900 transition-colors">
            Parceiros
          </button>
        </div>
      </header>

      <main className="flex-grow pb-24 px-4">
        {children}
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-8 py-4 flex justify-between items-center z-50">
        <NavItem 
          icon={<Home size={22} />} 
          label="Home" 
          active={activeTab === 'home'} 
          onClick={() => setActiveTab('home')} 
        />
        <NavItem 
          icon={<Search size={22} />} 
          label="Busca" 
          active={activeTab === 'search'} 
          onClick={() => setActiveTab('search')} 
        />
        <NavItem 
          icon={<Heart size={22} />} 
          label="Favoritos" 
          active={activeTab === 'favorites'} 
          onClick={() => setActiveTab('favorites')} 
        />
        <NavItem 
          icon={<User size={22} />} 
          label="Perfil" 
          active={activeTab === 'profile'} 
          onClick={() => setActiveTab('profile')} 
        />
      </nav>
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-300 ${active ? 'text-neutral-900 scale-110' : 'text-neutral-300'}`}
  >
    {icon}
    <span className="text-[10px] font-medium uppercase tracking-tighter">{label}</span>
  </button>
);
