import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Eye, 
  EyeOff, 
  ArrowUpRight, 
  ArrowDownLeft, 
  PlusCircle, 
  Grid2X2, 
  Home, 
  Wallet, 
  Users, 
  CreditCard, 
  User, 
  X, 
  Check, 
  TrendingUp, 
  LogOut 
} from 'lucide-react';
import { RECENT_TRANSACTIONS } from '../data';

interface DashboardProps {
  onLogout: () => void;
  phone: string;
}

export default function Dashboard({ onLogout, phone }: DashboardProps) {
  // Balance counter animation source
  const targetBalance = 485750;
  const [animatedBalance, setAnimatedBalance] = useState(0);
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);
  const [currentTime, setCurrentTime] = useState('');
  
  // Modal states
  const [isPlusModalOpen, setIsPlusModalOpen] = useState(false);
  const [activeActionModal, setActiveActionModal] = useState<string | null>(null);
  const [actionStep, setActionStep] = useState(1);
  const [actionAmount, setActionAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [actionSuccess, setActionSuccess] = useState(false);
  
  // Real-time notifications count
  const [notificationsCount, setNotificationsCount] = useState(3);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  // Active Bottom Tab
  const [activeTab, setActiveTab] = useState<'accueil' | 'wallet' | 'naat' | 'card' | 'profile'>('accueil');

  // Sparkline path coordinates
  const sparklinePath = 'M 10 45 L 45 42 L 80 48 L 115 28 L 150 32 L 185 12 L 220 18 L 255 8';

  // Format money helper
  const formatMoney = (val: number) => {
    return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  // Run balance counter on mount
  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1200; // 1.2s counter animation

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setAnimatedBalance(Math.floor(progress * targetBalance));
      if (progress < 1) {
        window.requestAnimationFrame(animate);
      }
    };

    window.requestAnimationFrame(animate);
  }, []);

  // Time ticker
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      };
      setCurrentTime(now.toLocaleTimeString('fr-FR', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Quick Action execution handler
  const handleQuickAction = (action: string) => {
    setActionStep(1);
    setActionAmount('');
    setRecipient('');
    setActionSuccess(false);
    setActiveActionModal(action);
  };

  const handleActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActionStep(2); // Show confirmation loading screen
    setTimeout(() => {
      setActionStep(3); // Show success screen
      setActionSuccess(true);
    }, 1500);
  };

  return (
    <div className="w-full h-full min-h-[100vh] bg-bg-primary text-white flex flex-col justify-between overflow-y-auto no-scrollbar pb-24 animate-fade-in relative">
      
      {/* Top Banner Header */}
      <header className="px-5 pt-6 pb-2" role="banner">
        <div className="flex justify-between items-center bg-bg-secondary p-3 rounded-2xl border border-neutral-900 shadow-sm" id="dashboard-topbar">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white text-black font-semibold text-xs flex items-center justify-center font-display" aria-label="Mamadou Ndiaye Avatar">
              MN
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-medium text-xs text-white">Bonjour, Mamadou</span>
              <span className="font-mono text-[10px] text-text-second mt-0.5 tracking-wider">{currentTime}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications Bell */}
            <button
              onClick={() => {
                setShowNotificationCenter(!showNotificationCenter);
                if (showNotificationCenter) setNotificationsCount(0); // clear
              }}
              className="w-10 h-10 border border-neutral-800 hover:border-white rounded-xl flex items-center justify-center transition-all cursor-pointer relative"
              aria-label="Centre de notifications"
            >
              <Bell className="w-4 h-4 text-white" />
              {notificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E74C3C] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-black animate-pulse">
                  {notificationsCount}
                </span>
              )}
            </button>

            {/* Logout button */}
            <button
              onClick={onLogout}
              className="w-10 h-10 border border-neutral-800 hover:border-white rounded-xl flex items-center justify-center transition-all cursor-pointer text-text-second hover:text-white"
              aria-label="Se déconnecter"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-5 py-2 flex flex-col gap-6" role="main">
        
        {/* Balance Hero Card */}
        <section 
          id="hero-balance-card" 
          className="bg-bg-secondary border border-neutral-900 rounded-2xl p-5 relative overflow-hidden active-glow"
        >
          {/* Subtle sparkline path behind card */}
          <div className="absolute bottom-1 right-1 left-1 opacity-25" aria-hidden="true">
            <svg viewBox="0 0 260 50" className="w-full h-12">
              <path
                d={sparklinePath}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Heading with eye toggle */}
          <div className="flex justify-between items-center mb-1">
            <span className="font-sans font-light text-[10px] text-text-third tracking-[0.2em] uppercase">
              Solde disponible
            </span>
            <button
              onClick={() => setIsBalanceVisible(!isBalanceVisible)}
              className="p-1.5 hover:text-white text-text-second rounded-lg transition-colors cursor-pointer"
              aria-label={isBalanceVisible ? "Masquer le solde" : "Afficher le solde"}
            >
              {isBalanceVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Main Amount */}
          <div className="flex items-baseline gap-2 mb-2">
            <span className="font-mono font-bold text-3xl tracking-tight text-white transition-all">
              {isBalanceVisible ? formatMoney(animatedBalance) : '••••••'}
            </span>
            <span className="font-sans font-light text-[15px] text-text-second select-none">
              FCFA
            </span>
          </div>

          {/* Account information details */}
          <div className="flex items-center gap-2 pt-2 border-t border-neutral-900">
            <span className="font-mono text-[11px] text-text-third">
              N° COMPTE YMG : •••• •••• 8342
            </span>
            <span className="w-1.5 h-1.5 bg-[#FFFFFF] rounded-full animate-ping" />
          </div>
        </section>

        {/* Quick Actions (4-Column Grid) */}
        <section>
          <div className="grid grid-cols-4 gap-2" id="quick-actions-bar">
            {[
              { id: 'envoyer', label: 'Envoyer', icon: <ArrowUpRight className="w-4 h-4 text-white" /> },
              { id: 'recevoir', label: 'Recevoir', icon: <ArrowDownLeft className="w-4 h-4 text-white" /> },
              { id: 'recharger', label: 'Recharger', icon: <PlusCircle className="w-4 h-4 text-white" /> },
              { id: 'plus', label: 'Plus', icon: <Grid2X2 className="w-4 h-4 text-white" /> }
            ].map(act => (
              <button
                key={act.id}
                onClick={() => {
                  if (act.id === 'plus') {
                    setIsPlusModalOpen(true);
                  } else {
                    handleQuickAction(act.id);
                  }
                }}
                className="flex flex-col items-center gap-2 border border-neutral-900 bg-bg-secondary hover:border-neutral-600 rounded-xl py-3 px-1 transition-all cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-full bg-bg-tertiary border border-neutral-800 flex items-center justify-center transition-colors group-hover:bg-neutral-800">
                  {act.icon}
                </div>
                <span className="font-sans text-[11px] font-normal text-text-second">
                  {act.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Graph stats mini banner */}
        <div className="bg-[#050505] p-3 rounded-xl border border-neutral-950 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-white" />
            <span className="font-sans text-[12px] text-text-second">
              Revenus ce mois-ci :
            </span>
          </div>
          <span className="font-mono text-[12px] text-white font-semibold">
            +312 000 FCFA
          </span>
        </div>

        {/* Recent Transactions List */}
        <section className="flex flex-col gap-2.5">
          <div className="flex justify-between items-center mb-0.5">
            <h3 className="font-sans font-semibold text-[13.5px] uppercase tracking-wide text-white">
              Activité récente
            </h3>
            <button
              onClick={() => alert("Simulation: Affichage de l'historique complet")}
              className="text-[11px] text-text-second hover:text-white transition-colors underline"
            >
              Tout voir
            </button>
          </div>

          <div className="flex flex-col gap-2" id="transactions-list">
            {RECENT_TRANSACTIONS.map((tx) => {
              // Extract initials
              const initials = tx.title.split(' ').map(part => part.charAt(0)).join('').substring(0, 2);
              
              return (
                <div
                  key={tx.id}
                  className="flex justify-between items-center bg-[#070707] hover:bg-bg-secondary border border-neutral-950 hover:border-neutral-900 p-3 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-3">
                    {/* Circle Avatar with initials */}
                    <div className="w-9 h-9 rounded-full bg-bg-tertiary border border-neutral-800 text-white flex items-center justify-center text-xs font-sans font-medium">
                      {initials}
                    </div>
                    
                    <div className="flex flex-col">
                      <span className="font-sans font-medium text-xs text-white">{tx.title}</span>
                      <span className="font-sans text-[11px] text-text-second font-light mt-0.5">{tx.date}</span>
                    </div>
                  </div>

                  {/* Amount with proper colored display */}
                  <span className={`font-mono text-xs font-semibold ${tx.isNegative ? 'text-error' : 'text-white'}`}>
                    {tx.isNegative ? '-' : '+'}{formatMoney(tx.amount)} FCFA
                  </span>
                </div>
              );
            })}
          </div>
        </section>

      </main>

      {/* Notifications Drawer Component */}
      {showNotificationCenter && (
        <div className="absolute top-16 right-5 w-64 bg-bg-secondary border border-neutral-800 rounded-xl shadow-2xl p-4 z-40 animate-fade-in" id="notifications-drawer">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-neutral-800">
            <span className="text-xs font-sans font-semibold text-white">Notifications</span>
            <button 
              onClick={() => setShowNotificationCenter(false)} 
              className="p-1 hover:bg-neutral-800 rounded cursor-pointer"
            >
              <X className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
          <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto no-scrollbar">
            <div className="text-[11px] font-sans text-text-second">
              <span className="text-white font-medium">Vérification complétée :</span> Votre compte Yaatal est activé et entièrement opérationnel.
            </div>
            <div className="text-[11px] font-sans text-text-second">
              <span className="text-white font-medium">Naat (Tontine) :</span> Nouveau cycle d'épargne "Sénégal Emergent" disponible.
            </div>
            <div className="text-[11px] font-sans text-text-second">
              <span className="text-white font-medium">Sécurité :</span> Connexion sécurisée réussie via biométrie.
            </div>
          </div>
        </div>
      )}

      {/* Quick Action Modal Details */}
      {activeActionModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-6" role="dialog" aria-modal="true">
          <div className="bg-bg-secondary border border-neutral-800 rounded-2xl w-full max-w-[320px] p-5 relative animate-fade-in">
            {/* Close button */}
            <button
              onClick={() => setActiveActionModal(null)}
              className="absolute top-4 right-4 p-1 hover:bg-neutral-800 rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4 text-white" />
            </button>

            {/* Custom Action Name heading */}
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {activeActionModal === 'envoyer' && 'Envoyer des fonds'}
              {activeActionModal === 'recevoir' && 'Demande de fonds'}
              {activeActionModal === 'recharger' && 'Recharger mon compte'}
            </h3>

            {actionStep === 1 ? (
              <form onSubmit={handleActionSubmit} className="flex flex-col gap-4">
                {activeActionModal !== 'recharger' && (
                  <div>
                    <label htmlFor="recipient" className="block text-[10px] font-sans font-medium text-text-second uppercase tracking-wider mb-1.5">
                      Destinataire (Nom ou Téléphone)
                    </label>
                    <input
                      id="recipient"
                      type="text"
                      required
                      value={recipient}
                      onChange={e => setRecipient(e.target.value)}
                      className="w-full bg-bg-tertiary border border-neutral-800 focus:border-white text-xs text-white rounded-lg px-3 py-2 outline-none transition-all"
                      placeholder="Ex. Aminata Gueye"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="actionAmount" className="block text-[10px] font-sans font-medium text-text-second uppercase tracking-wider mb-1.5">
                    Montant de la transaction (FCFA)
                  </label>
                  <input
                    id="actionAmount"
                    type="number"
                    required
                    value={actionAmount}
                    onChange={e => setActionAmount(e.target.value)}
                    className="w-full bg-bg-tertiary border border-neutral-800 focus:border-white text-xs text-white font-mono rounded-lg px-3 py-2 outline-none transition-all"
                    placeholder="Ex. 10000"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-accent-second text-black font-sans font-medium text-xs py-2.5 px-4 rounded-full transition-all duration-300 mt-2 cursor-pointer"
                >
                  Confirmer
                </button>
              </form>
            ) : actionStep === 2 ? (
              <div className="flex flex-col items-center py-6">
                <div className="w-8 h-8 rounded-full border border-white/20 border-t-white animate-spin mb-4" />
                <span className="text-xs font-sans text-text-second">Traitement de l'opération en cours...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center py-4 animate-fade-in">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-3">
                  <Check className="w-5 h-5 text-black stroke-[3px]" />
                </div>
                <h4 className="font-sans text-sm font-semibold text-white mb-1">Opération validée !</h4>
                <p className="font-sans text-[11px] text-text-second max-w-[200px]">
                  {activeActionModal === 'envoyer' && `Le montant de ${formatMoney(Number(actionAmount))} FCFA a été transféré à ${recipient || 'destinataire'}.`}
                  {activeActionModal === 'recevoir' && `Une demande de ${formatMoney(Number(actionAmount))} FCFA a été envoyée à ${recipient || 'destinataire'}.`}
                  {activeActionModal === 'recharger' && `Votre compte a été rechargé de ${formatMoney(Number(actionAmount))} FCFA.`}
                </p>
                <button
                  onClick={() => setActiveActionModal(null)}
                  className="bg-transparent border border-neutral-800 hover:border-white text-white font-sans text-[10px] uppercase font-medium py-1.5 px-4 rounded-full mt-4 transition-all cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* "Plus" (8 Modules Display Modal) */}
      {isPlusModalOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-between py-6 px-5" role="dialog" aria-modal="true">
          <div>
            <div className="flex justify-between items-center mb-8">
              <span className="font-display tracking-[0.15em] text-[11px] text-white uppercase font-light">
                Yaatal Money Group
              </span>
              <button
                onClick={() => setIsPlusModalOpen(false)}
                className="w-10 h-10 border border-neutral-900 hover:bg-neutral-900 rounded-lg flex items-center justify-center transition-all cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <h3 className="font-display text-xl mb-1 text-white">Nos modules disponibles</h3>
            <p className="font-sans font-light text-text-second text-xs mb-6">Explorez tous les services de Yaatal Money.</p>

            {/* Modules Grid list inside model */}
            <div className="grid grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto no-scrollbar pr-1">
              {[
                { number: '01', title: 'Portefeuille Yaatal', status: 'Disponible' },
                { number: '02', title: 'Transfert Interwallet', status: 'Disponible' },
                { number: '03', title: 'Naat (Tontine)', status: 'Disponible' },
                { number: '04', title: 'Carte Virtuelle', status: 'Disponible' },
                { number: '05', title: 'Comptabilité', status: 'Disponible' },
                { number: '06', title: 'Paiement Factures', status: 'Disponible' },
                { number: '07', title: 'Crédit Téléphone', status: 'Disponible' },
                { number: '08', title: 'Scan QR Code', status: 'Disponible' }
              ].map(m => (
                <div key={m.number} className="bg-bg-secondary border border-neutral-900 p-3.5 rounded-xl flex flex-col justify-between h-[105px]">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-mono text-[9px] text-text-third">{m.number}</span>
                    <span className="text-[8px] bg-neutral-900 border border-neutral-800 text-white py-0.5 px-1.5 rounded-full">{m.status}</span>
                  </div>
                  <h4 className="font-sans font-semibold text-xs text-white uppercase tracking-tight">{m.title}</h4>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setIsPlusModalOpen(false)}
            className="w-full bg-white hover:bg-accent-second text-black font-sans font-semibold text-sm py-3 px-6 rounded-full transition-colors text-center cursor-pointer"
          >
            Retour au Tableau de bord
          </button>
        </div>
      )}

      {/* Sticky Bottom Navigation Bar */}
      <nav 
        role="navigation" 
        className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-bg-secondary border-t border-neutral-900 py-3.5 px-2 flex justify-between items-center z-30"
      >
        {[
          { tabId: 'accueil', label: 'Accueil', icon: <Home className="w-5 h-5" /> },
          { tabId: 'wallet', label: 'Wallet', icon: <Wallet className="w-5 h-5" /> },
          { tabId: 'naat', label: 'Naat', icon: <Users className="w-5 h-5" /> },
          { tabId: 'card', label: 'Carte', icon: <CreditCard className="w-5 h-5" /> },
          { tabId: 'profile', label: 'Profil', icon: <User className="w-5 h-5" /> }
        ].map(item => {
          const isActive = activeTab === item.tabId;
          return (
            <button
              key={item.tabId}
              onClick={() => {
                setActiveTab(item.tabId as any);
                if (item.tabId !== 'accueil') {
                  alert(`Simulation: Navigation vers l'onglet "${item.label}"`);
                }
              }}
              className="flex flex-col items-center gap-1 flex-1 cursor-pointer"
              aria-label={`Onglet ${item.label}`}
              aria-current={isActive ? "page" : undefined}
            >
              <div className={`transition-colors duration-200 ${isActive ? 'text-white' : 'text-text-third'}`}>
                {item.icon}
              </div>
              <span className={`font-sans text-[10px] transition-colors duration-200 ${isActive ? 'text-white' : 'text-text-third'}`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </nav>

    </div>
  );
}
