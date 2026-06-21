import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  Eye, 
  EyeOff, 
  Fingerprint, 
  UserCheck, 
  ShieldCheck, 
  Shield, 
  Check, 
  Loader2 
} from 'lucide-react';

interface LoginFormProps {
  onLoginSuccess: (phone: string) => void;
  onRegister: () => void;
}

export default function LoginForm({ onLoginSuccess, onRegister }: LoginFormProps) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [countryCode, setCountryCode] = useState('+221');

  // Bio states
  const [bioActive, setBioActive] = useState(false);
  const [bioType, setBioType] = useState<'fingerprint' | 'faceid' | null>(null);
  const [bioSuccess, setBioSuccess] = useState(false);

  // Simple touched states
  const [touched, setTouched] = useState({ phone: false, password: false });
  const [errorMsg, setErrorMsg] = useState('');

  // Auto phone formatting
  const formatPhoneNumber = (val: string): string => {
    const raw = val.replace(/\D/g, '');
    const parts = [];
    for (let i = 0; i < raw.length; i += 2) {
      parts.push(raw.slice(i, i + 2));
    }
    return parts.join(' ').substring(0, 19);
  };

  const handlePhoneChange = (val: string) => {
    setPhone(formatPhoneNumber(val));
    setErrorMsg('');
  };

  const startBiometricSimulation = (type: 'fingerprint' | 'faceid') => {
    setBioType(type);
    setBioActive(true);
    setBioSuccess(false);

    // Simulate authenticating
    setTimeout(() => {
      setBioSuccess(true);
      // Success delay, then log in
      setTimeout(() => {
        setBioActive(false);
        onLoginSuccess('+221 77 485 75 00'); // Simulated phone login
      }, 80000); // Wait, make it responsive: let's do 1 second and then call success!
    }, 1500);
  };

  // Immediate transitions on success
  useEffect(() => {
    if (bioSuccess) {
      const timer = setTimeout(() => {
        setBioActive(false);
        onLoginSuccess('+221 77 485 75 00');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [bioSuccess, onLoginSuccess]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ phone: true, password: true });

    const cleanPhone = phone.replace(/\s/g, '');
    if (cleanPhone.length < 7) {
      setErrorMsg('Numéro de téléphone invalide');
      return;
    }
    if (password.length < 5) {
      setErrorMsg('Le mot de passe doit faire au moins 5 caractères');
      return;
    }

    // Success simulation
    onLoginSuccess(`${countryCode} ${phone}`);
  };

  return (
    <div className="w-full h-full min-h-[100vh] bg-bg-primary text-white flex flex-col justify-between py-6 px-5 overflow-y-auto no-scrollbar animate-fade-in relative">
      
      {/* Header with Centered Brand Logo */}
      <div>
        <div className="flex flex-col items-center text-center mt-4 mb-8">
          <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center font-display text-base tracking-widest text-white mb-3">
            YMG
          </div>
          
          <span className="font-display tracking-[0.15em] text-[11px] text-white uppercase font-light mb-1.5">
            Yaatal Money Group
          </span>
          
          <h2 className="font-display font-light italic text-[24px] xs:text-[26px] text-white tracking-wide leading-tight mb-2">
            Bon retour parmi nous
          </h2>
          
          <p className="font-sans font-light text-text-second text-[13px] tracking-wide">
            Connectez-vous à votre espace sécurisé
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Phone Field */}
          <div>
            <label htmlFor="loginPhone" className="block text-[11px] font-sans font-medium text-text-second uppercase tracking-wider mb-2">
              Numéro de téléphone
            </label>
            <div className="flex gap-2">
              <select
                aria-label="Code pays de connexion"
                value={countryCode}
                onChange={e => setCountryCode(e.target.value)}
                className="bg-bg-tertiary border border-neutral-800 text-sm font-mono text-white rounded-lg px-2.5 py-2.5 outline-none focus:border-white transition-all cursor-pointer"
              >
                <option value="+221" className="bg-bg-tertiary text-white">+221 (Sén.)</option>
                <option value="+225" className="bg-bg-tertiary text-white">+225 (C.I.)</option>
                <option value="+223" className="bg-bg-tertiary text-white">+223 (Mali)</option>
                <option value="+226" className="bg-bg-tertiary text-white">+226 (B.F.)</option>
                <option value="+237" className="bg-bg-tertiary text-white">+237 (Cam.)</option>
                <option value="+241" className="bg-bg-tertiary text-white">+241 (Gab.)</option>
              </select>
              <input
                id="loginPhone"
                type="tel"
                value={phone}
                onChange={e => handlePhoneChange(e.target.value)}
                className="flex-1 bg-bg-tertiary border border-neutral-800 focus:border-white text-sm text-white font-mono rounded-lg px-3 py-2.5 outline-none transition-all"
                placeholder="77 123 45 67"
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="loginPassword" className="text-[11px] font-sans font-medium text-text-second uppercase tracking-wider">
                Mot de passe
              </label>
              <a 
                href="#" 
                onClick={e => { e.preventDefault(); alert("Simulation: Réinitialisation envoyée par SMS."); }}
                className="text-[11px] text-white underline hover:no-underline font-sans font-light"
              >
                Mot de passe oublié ?
              </a>
            </div>
            
            <div className="relative">
              <input
                id="loginPassword"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-bg-tertiary border border-neutral-800 focus:border-white text-sm text-white rounded-lg px-3 pr-10 py-2.5 outline-none transition-all"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-text-second hover:text-white cursor-pointer"
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {errorMsg && (
            <p id="login-error" className="text-error text-xs font-sans mt-1">{errorMsg}</p>
          )}

          {/* Bottom Login Button */}
          <button
            type="submit"
            className="w-full bg-white hover:bg-accent-second text-black font-sans font-medium text-sm py-3.5 px-6 rounded-full transition-all duration-300 mt-2 active:scale-[0.99] cursor-pointer"
          >
            Se connecter
          </button>
        </form>

        {/* Separator OR */}
        <div className="flex items-center gap-3 my-8">
          <div className="flex-1 h-[1px] bg-border-custom" />
          <span className="text-[10px] font-sans font-medium text-text-third uppercase tracking-widest">OU</span>
          <div className="flex-1 h-[1px] bg-border-custom" />
        </div>

        {/* Biometric Alternatives */}
        <div className="grid grid-cols-2 gap-3" id="bio-authenticators">
          <button
            type="button"
            onClick={() => startBiometricSimulation('fingerprint')}
            className="border border-neutral-800 bg-[#0D0D0D] hover:border-white hover:bg-neutral-900 rounded-xl py-3 px-2 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group"
          >
            <Fingerprint className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            <span className="text-[12px] font-sans font-medium text-text-second">Empreinte</span>
          </button>

          <button
            type="button"
            onClick={() => startBiometricSimulation('faceid')}
            className="border border-neutral-800 bg-[#0D0D0D] hover:border-white hover:bg-neutral-900 rounded-xl py-3 px-2 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group"
          >
            <UserCheck className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            <span className="text-[12px] font-sans font-medium text-text-second">Face ID</span>
          </button>
        </div>
      </div>

      {/* Bottom Link & Safe Cert Security Badges */}
      <div className="flex flex-col gap-6 mt-8">
        <button
          type="button"
          onClick={onRegister}
          className="w-full bg-transparent hover:text-white text-text-second text-xs font-sans text-center transition-all cursor-pointer"
        >
          Nouveau sur Yaatal ? <span className="text-white underline font-medium hover:no-underline">Créer un compte</span>
        </button>

        {/* Bottom Security Info Badges */}
        <div className="border-t border-border-custom pt-4 flex justify-between items-center px-1" id="security-badges-container">
          <div className="flex flex-col items-center text-center gap-1">
            <Lock className="w-4 h-4 text-white" />
            <span className="font-sans font-normal text-[10px] text-text-third whitespace-nowrap">Chiffrement SSL</span>
          </div>

          <div className="h-6 w-[1px] bg-border-custom" />

          <div className="flex flex-col items-center text-center gap-1">
            <Shield className="w-4 h-4 text-white" />
            <span className="font-sans font-normal text-[10px] text-text-third whitespace-nowrap">Norme BCEAO</span>
          </div>

          <div className="h-6 w-[1px] bg-border-custom" />

          <div className="flex flex-col items-center text-center gap-1">
            <ShieldCheck className="w-4 h-4 text-white" />
            <span className="font-sans font-normal text-[10px] text-text-third whitespace-nowrap">KYC Certifié</span>
          </div>
        </div>
      </div>

      {/* Overlay modal for bio simulation */}
      {bioActive && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center text-center p-6" role="dialog" aria-modal="true">
          <div className="flex flex-col items-center max-w-[280px]">
            {/* Pulsing indicator logo */}
            <div className="w-16 h-16 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-6 relative">
              {bioSuccess ? (
                <Check className="w-8 h-8 text-white animate-fade-in stroke-[2.5px]" />
              ) : (
                <div className="relative flex items-center justify-center">
                  <Loader2 className="w-10 h-10 text-white animate-spin absolute" />
                  {bioType === 'fingerprint' ? (
                    <Fingerprint className="w-6 h-6 text-white animate-pulse" />
                  ) : (
                    <UserCheck className="w-6 h-6 text-white animate-pulse" />
                  )}
                </div>
              )}
            </div>

            <h3 className="font-sans text-base font-medium text-white mb-2">
              {bioSuccess ? 'Authentification réussie' : 'Authentification biométrique...'}
            </h3>
            
            <p className="font-sans text-xs text-text-second">
              {bioSuccess 
                ? 'Accès autorisé à votre compte.' 
                : 'Scannez votre empreinte ou approchez votre visage.'}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
