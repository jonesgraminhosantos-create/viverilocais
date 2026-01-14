
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Layout } from './components/Layout';
import { PlaceCard } from './components/PlaceCard';
import { PlaceDetails } from './components/PlaceDetails';
import { BusinessPitch } from './components/BusinessPitch';
import { MOCK_PLACES, CHIPS } from './constants';
import { USERS_DB, COMPANIES_DB, PLANS_DB } from './db';
import { Place, SearchIntent } from './types';
import { interpretSearchIntent } from './services/gemini';
import { 
  Search, Sparkles, X, ChevronRight, Star, 
  ArrowRight, User, Database, ShieldCheck, 
  CreditCard, LayoutDashboard, Heart, Clock,
  AlertCircle, CheckCircle2, ArrowLeft, Settings, 
  Bell, Lock, LogOut, ChevronLeft
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [activeSubTab, setActiveSubTab] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<Place[]>(MOCK_PLACES);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [currentIntent, setCurrentIntent] = useState<SearchIntent | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'info' } | null>(null);
  
  const plansRef = useRef<HTMLDivElement>(null);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const toggleFavorite = (placeId: string) => {
    setFavorites(prev => {
      const isFav = prev.includes(placeId);
      if (isFav) {
        showToast("Removido dos favoritos", "info");
        return prev.filter(id => id !== placeId);
      } else {
        showToast("Salvo nos favoritos!", "success");
        return [...prev, placeId];
      }
    });
  };

  const handleSearch = useCallback(async (query: string) => {
    setIsSearching(true);
    setActiveTab('search');
    setActiveSubTab(null);

    if (!query.trim()) {
      setSearchResults(MOCK_PLACES);
      setCurrentIntent(null);
      setIsSearching(false);
      return;
    }
    
    try {
      const intent = await interpretSearchIntent(query);
      setCurrentIntent(intent);

      const filtered = MOCK_PLACES.filter(place => {
        const matchCategory = !intent.category || place.category === intent.category;
        const matchStyle = !intent.style || place.styles.includes(intent.style);
        const matchLocation = !intent.location || 
          place.city.toLowerCase().includes(intent.location.toLowerCase()) || 
          place.region.toLowerCase().includes(intent.location.toLowerCase());
        
        return matchCategory && matchStyle && matchLocation;
      });

      setSearchResults(filtered.length > 0 ? filtered : MOCK_PLACES);
    } catch (err) {
      showToast("Erro na busca inteligente", "info");
    } finally {
      setIsSearching(false);
    }
  }, []);

  const scrollToPlans = () => {
    plansRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    setActiveSubTab(null);
  }, [activeTab]);

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {/* Toast Notification System */}
      {toast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] animate-in fade-in slide-in-from-top-4 duration-300">
          <div className={`px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-md border ${toast.type === 'success' ? 'bg-emerald-500/90 border-emerald-400 text-white' : 'bg-neutral-800/90 border-neutral-700 text-white'}`}>
            {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span className="text-sm font-medium">{toast.message}</span>
          </div>
        </div>
      )}

      {activeTab === 'home' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="mt-8 mb-12">
            <h2 className="text-4xl font-light serif leading-tight mb-2">
              O que você quer <br /><span className="font-bold italic">viver hoje?</span>
            </h2>
            <p className="text-neutral-400 font-light text-sm">Curadoria de experiências na Serra Gaúcha.</p>
          </div>

          <div className="relative mb-10">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-neutral-400">
              <Sparkles size={18} />
            </div>
            <input 
              type="text" 
              placeholder="Ex: Quero um jantar romântico em Gramado"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
              className="w-full bg-white border border-neutral-100 py-6 pl-14 pr-20 rounded-3xl premium-shadow focus:outline-none focus:ring-2 focus:ring-neutral-200 transition-all text-lg text-neutral-900 placeholder:text-neutral-300"
            />
            <button 
              onClick={() => handleSearch(searchQuery)}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-neutral-900 text-white p-3 rounded-2xl hover:bg-neutral-800 transition-all active:scale-95"
            >
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="mb-12 overflow-x-auto hide-scrollbar -mx-4 px-4 flex gap-3">
            {CHIPS.map(chip => (
              <button 
                key={chip.label}
                onClick={() => {
                  setSearchQuery(chip.label);
                  handleSearch(chip.label);
                }}
                className="shrink-0 bg-white border border-neutral-100 px-6 py-3 rounded-full text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:border-neutral-200 transition-all active:scale-95"
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end mb-6">
              <h3 className="text-xl font-bold serif">Sugestões Vivere</h3>
              <button 
                onClick={() => { setActiveTab('search'); handleSearch(''); }}
                className="text-xs font-semibold uppercase tracking-widest text-neutral-400 hover:text-neutral-900 transition-colors"
              >
                Ver tudo
              </button>
            </div>
            {MOCK_PLACES.slice(0, 2).map(place => (
              <PlaceCard key={place.id} place={place} onClick={setSelectedPlace} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'search' && (
        <div className="animate-in fade-in duration-500">
          <div className="flex items-center gap-3 mb-8 bg-neutral-50 p-4 rounded-2xl border border-neutral-100">
            <Search className="text-neutral-400" size={18} />
            <input 
              className="bg-transparent border-none outline-none flex-grow text-neutral-900" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
              placeholder="Refine seu desejo..."
            />
            {searchQuery && (
              <X 
                size={16} 
                className="text-neutral-300 cursor-pointer hover:text-neutral-900 transition-colors" 
                onClick={() => { setSearchQuery(''); handleSearch(''); }} 
              />
            )}
          </div>

          {isSearching ? (
            <div className="flex flex-col items-center justify-center py-20 text-neutral-300">
              <div className="w-10 h-10 border-2 border-neutral-100 border-t-neutral-400 rounded-full animate-spin mb-4" />
              <p className="font-light italic">Interpretando intenção por IA...</p>
            </div>
          ) : (
            <>
              {currentIntent && (
                 <div className="mb-8 p-4 bg-amber-50/50 rounded-2xl border border-amber-100/50">
                    <p className="text-xs text-amber-800 font-medium mb-2">Filtrando por:</p>
                    <div className="flex flex-wrap gap-2">
                        {currentIntent.category && <Tag label={currentIntent.category} />}
                        {currentIntent.style && <Tag label={currentIntent.style} />}
                        {currentIntent.location && <Tag label={currentIntent.location} />}
                    </div>
                 </div>
              )}

              <div className="space-y-6">
                {searchResults.length > 0 ? (
                  searchResults.map(place => (
                    <PlaceCard key={place.id} place={place} onClick={setSelectedPlace} />
                  ))
                ) : (
                  <div className="text-center py-20">
                    <p className="text-neutral-400 font-light italic">Nenhuma experiência premium encontrada.</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'favorites' && (
        <div className="animate-in fade-in duration-500">
          <div className="mt-8 mb-12">
            <h2 className="text-3xl font-bold serif mb-2">Meus Favoritos</h2>
            <p className="text-neutral-400 font-light text-sm">Sua coleção particular.</p>
          </div>
          <div className="space-y-6">
            {favorites.length > 0 ? (
              MOCK_PLACES.filter(p => favorites.includes(p.id)).map(place => (
                <PlaceCard key={place.id} place={place} onClick={setSelectedPlace} />
              ))
            ) : (
              <div className="text-center py-20 bg-neutral-50/50 rounded-3xl border border-dashed border-neutral-200">
                <Heart className="mx-auto text-neutral-200 mb-4" size={48} />
                <p className="text-neutral-400 font-light italic text-sm">Toque no coração para salvar um lugar.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'profile' && !activeSubTab && (
        <div className="animate-in slide-in-from-right duration-500 py-4">
            <div className="flex flex-col items-center mb-10">
                <div className="w-24 h-24 rounded-full bg-neutral-100 border-2 border-white shadow-lg mb-4 flex items-center justify-center overflow-hidden">
                    <User size={40} className="text-neutral-300" />
                </div>
                <h3 className="text-2xl font-bold serif">{USERS_DB[0].name}</h3>
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mt-1">
                  Membro Premium
                </span>
            </div>

            <div className="bg-neutral-900 p-8 rounded-[32px] text-white relative overflow-hidden mb-8 shadow-xl shadow-neutral-200">
                <div className="relative z-10">
                    <Star className="text-amber-400 mb-4" fill="currentColor" size={24} />
                    <h4 className="text-xl font-bold serif mb-2">Concierge Vivere</h4>
                    <p className="text-white/70 font-light text-sm mb-6 leading-relaxed">
                        Precisa de ajuda com uma reserva exclusiva? Fale com nossa equipe agora.
                    </p>
                    <button 
                      onClick={() => window.open('https://wa.me/5554999999999')}
                      className="bg-white text-neutral-900 px-8 py-3 rounded-xl font-bold text-sm hover:bg-neutral-100 transition-colors active:scale-95"
                    >
                        Chamar WhatsApp
                    </button>
                </div>
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
            </div>

            <div className="space-y-1">
                <ProfileOption 
                  label="Minhas Reservas" 
                  icon={<Clock size={18} />} 
                  onClick={() => setActiveSubTab('reservations')}
                />
                <ProfileOption 
                  label="Pagamentos" 
                  icon={<CreditCard size={18} />} 
                  onClick={() => setActiveSubTab('payments')}
                />
                <ProfileOption 
                  label="Configurações" 
                  icon={<Settings size={18} />}
                  onClick={() => setActiveSubTab('settings')}
                />
                <ProfileOption 
                  label="Ajuda e Suporte" 
                  icon={<AlertCircle size={18} />}
                  onClick={() => window.open('mailto:suporte@vivere.com')}
                />
                <button 
                  onClick={() => showToast("Saindo da conta...", "info")}
                  className="w-full flex items-center gap-4 py-5 px-4 text-red-500 font-semibold text-sm active:bg-red-50 rounded-2xl transition-all mt-4"
                >
                  <LogOut size={18} />
                  Sair da conta
                </button>
            </div>
        </div>
      )}

      {/* SUB-TELAS DO PERFIL */}
      {activeTab === 'profile' && activeSubTab === 'reservations' && (
        <SubPage title="Minhas Reservas" onBack={() => setActiveSubTab(null)}>
            <div className="space-y-4">
                <ReservationItem 
                    place="Vinícola Aurora Premium" 
                    date="Sábado, 24 de Out às 16:30" 
                    status="Confirmado"
                    image="https://picsum.photos/seed/winery1/100/100"
                />
                <div className="p-10 text-center text-neutral-300 font-light italic text-sm">
                    Fim do histórico de reservas.
                </div>
            </div>
        </SubPage>
      )}

      {activeTab === 'profile' && activeSubTab === 'payments' && (
        <SubPage title="Pagamentos" onBack={() => setActiveSubTab(null)}>
            <div className="mb-8 p-6 bg-neutral-900 text-white rounded-3xl">
                <p className="text-[10px] uppercase tracking-widest font-bold text-white/50 mb-1">Seu Plano Atual</p>
                <h4 className="text-xl font-bold serif mb-4">Vivere Premium</h4>
                <div className="flex justify-between items-center text-sm">
                    <span className="font-light">Próxima renovação: 01 Nov</span>
                    <span className="font-bold">R$ 29,90</span>
                </div>
            </div>
            <h5 className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-4 px-2">Histórico</h5>
            <div className="space-y-2">
                <PaymentItem date="01 Out 2023" amount="R$ 29,90" status="Sucesso" />
                <PaymentItem date="01 Set 2023" amount="R$ 29,90" status="Sucesso" />
            </div>
        </SubPage>
      )}

      {activeTab === 'profile' && activeSubTab === 'settings' && (
        <SubPage title="Configurações" onBack={() => setActiveSubTab(null)}>
            <div className="space-y-1">
                <ProfileOption label="Notificações" icon={<Bell size={18} />} onClick={() => showToast("Preferências salvas", "success")} />
                <ProfileOption label="Privacidade" icon={<Lock size={18} />} onClick={() => showToast("Privacidade atualizada", "success")} />
                <ProfileOption label="Idioma" onClick={() => showToast("Alterado para Português", "info")} />
            </div>
        </SubPage>
      )}

      {activeTab === 'business' && (
        <div className="animate-in slide-in-from-top duration-700 py-6">
            <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-bold serif">Vivere Business</h2>
                <div className="bg-emerald-50 text-emerald-600 text-[10px] px-3 py-1.5 rounded-full font-bold uppercase tracking-wider border border-emerald-100">Status: {COMPANIES_DB[0].status}</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-12">
                <DashboardStat icon={<LayoutDashboard size={20} />} label="Impressões" value="1.2k" />
                <DashboardStat icon={<Heart size={20} />} label="Favoritados" value="245" />
            </div>

            <BusinessPitch onStart={scrollToPlans} />

            <div ref={plansRef} className="mb-20 pt-10">
                <h3 className="text-2xl font-bold serif mb-8 text-center">Nossos Planos de Parceria</h3>
                <div className="grid gap-8">
                    {PLANS_DB.filter(p => p.type === 'company').map(plan => (
                      <PlanCard 
                          key={plan.id}
                          title={plan.name} 
                          price={`R$ ${plan.price.toFixed(0)}`} 
                          features={plan.features} 
                          featured={plan.name.includes('Essential')}
                          onSelect={() => showToast(`Iniciando checkout do plano ${plan.name}...`, "success")}
                      />
                    ))}
                </div>
            </div>

            <div className="mb-20 border-t border-neutral-100 pt-12">
                <h3 className="text-lg font-bold serif mb-6 flex items-center gap-2 text-neutral-400">
                    <Database size={20} />
                    Engenharia SaaS
                </h3>
                <div className="space-y-4">
                    <SchemaTable 
                        name="USER_REGISTRY" 
                        fields={['uuid', 'full_name', 'email_verified', 'plan_tier', 'pref_tags']} 
                    />
                    <SchemaTable 
                        name="PAYMENT_LEDGER" 
                        fields={['tx_id', 'entity_uuid', 'stripe_ref', 'status_code', 'currency']} 
                    />
                </div>
            </div>
        </div>
      )}

      {selectedPlace && (
        <PlaceDetails 
          place={selectedPlace} 
          isFavorited={favorites.includes(selectedPlace.id)}
          onToggleFavorite={() => toggleFavorite(selectedPlace.id)}
          onBack={() => setSelectedPlace(null)} 
        />
      )}
    </Layout>
  );
};

// Componentes Auxiliares Refinados
const Tag: React.FC<{ label: string }> = ({ label }) => (
    <span className="bg-amber-100 text-amber-900 text-[10px] px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider">
        {label}
    </span>
);

const ProfileOption: React.FC<{ label: string, icon?: React.ReactNode, onClick: () => void }> = ({ label, icon, onClick }) => (
    <button 
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      className="w-full flex justify-between items-center py-5 px-4 border-b border-neutral-50 hover:bg-neutral-50 transition-all cursor-pointer group rounded-2xl active:bg-neutral-100 text-left"
    >
        <div className="flex items-center gap-4">
            {icon && <span className="text-neutral-400 group-hover:text-neutral-900 transition-colors">{icon}</span>}
            <span className="text-neutral-800 font-medium text-sm">{label}</span>
        </div>
        <ChevronRight size={16} className="text-neutral-300 group-hover:translate-x-1 transition-transform group-hover:text-neutral-900" />
    </button>
);

const SubPage: React.FC<{ title: string, onBack: () => void, children: React.ReactNode }> = ({ title, onBack, children }) => (
    <div className="animate-in slide-in-from-right duration-400 min-h-[70vh]">
        <div className="flex items-center gap-4 mb-8 mt-2">
            <button onClick={onBack} className="p-2 -ml-2 hover:bg-neutral-50 rounded-full transition-colors active:scale-90">
                <ChevronLeft size={24} />
            </button>
            <h2 className="text-2xl font-bold serif">{title}</h2>
        </div>
        {children}
    </div>
);

const ReservationItem: React.FC<{ place: string, date: string, status: string, image: string }> = ({ place, date, status, image }) => (
    <div className="flex gap-4 p-4 bg-white border border-neutral-100 rounded-3xl premium-shadow">
        <img src={image} className="w-16 h-16 rounded-2xl object-cover shrink-0" alt={place} />
        <div className="flex-grow">
            <h6 className="font-bold text-sm text-neutral-900">{place}</h6>
            <p className="text-xs text-neutral-400 font-light mt-0.5">{date}</p>
            <span className={`text-[9px] uppercase tracking-widest font-bold mt-2 inline-block px-2 py-0.5 rounded ${status === 'Confirmado' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                {status}
            </span>
        </div>
        <button className="self-center p-2 text-neutral-300">
            <ChevronRight size={18} />
        </button>
    </div>
);

const PaymentItem: React.FC<{ date: string, amount: string, status: string }> = ({ date, amount, status }) => (
    <div className="flex justify-between items-center p-4 hover:bg-neutral-50 rounded-2xl transition-colors border-b border-neutral-50 last:border-0">
        <div>
            <p className="text-sm font-semibold text-neutral-800">{date}</p>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">{status}</p>
        </div>
        <span className="text-sm font-bold serif">{amount}</span>
    </div>
);

const PlanCard: React.FC<{ title: string, price: string, features: string[], featured?: boolean, onSelect: () => void }> = ({ title, price, features, featured, onSelect }) => (
    <div className={`p-10 rounded-[40px] border transition-all hover:-translate-y-1 ${featured ? 'border-neutral-900 bg-neutral-900 text-white shadow-2xl shadow-neutral-200' : 'border-neutral-100 bg-white shadow-sm'}`}>
        <h4 className="text-2xl font-bold mb-2 serif">{title}</h4>
        <div className="text-4xl font-bold mb-8 flex items-baseline gap-1">
          {price}
          <span className="text-sm font-normal opacity-60">/mês</span>
        </div>
        <ul className="space-y-4 mb-10">
            {features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 text-sm font-light opacity-80 leading-snug">
                    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${featured ? 'bg-amber-400' : 'bg-neutral-900'}`} />
                    {f}
                </li>
            ))}
        </ul>
        <button 
          onClick={onSelect}
          className={`w-full py-5 rounded-2xl font-bold text-sm transition-all active:scale-95 ${featured ? 'bg-white text-neutral-900 hover:bg-neutral-100' : 'bg-neutral-900 text-white hover:bg-neutral-800'}`}>
            Selecionar Plano
        </button>
    </div>
);

const DashboardStat: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
    <div className="bg-white p-6 rounded-[32px] border border-neutral-100 premium-shadow">
        <div className="text-neutral-300 mb-3">{icon}</div>
        <div className="text-3xl font-bold serif mb-1">{value}</div>
        <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">{label}</div>
    </div>
);

const SchemaTable: React.FC<{ name: string, fields: string[] }> = ({ name, fields }) => (
    <div className="bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
            <ShieldCheck size={16} className="text-neutral-900" />
            <span className="text-xs font-bold tracking-widest text-neutral-900 uppercase">{name}</span>
        </div>
        <div className="flex flex-wrap gap-2">
            {fields.map(f => (
                <span key={f} className="text-[10px] bg-neutral-50 text-neutral-600 px-3 py-1 rounded-full border border-neutral-100 font-mono">
                    {f}
                </span>
            ))}
        </div>
    </div>
);

export default App;
