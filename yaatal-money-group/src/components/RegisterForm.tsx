import React, { useState, useEffect } from 'react';
import { ChevronLeft, Eye, EyeOff, Check, ArrowRight } from 'lucide-react';
import { RegisterFormData } from '../types';

interface RegisterFormProps {
  onBack: () => void;
  onNext: (data: RegisterFormData) => void;
  onLogin: () => void;
  initialData: RegisterFormData;
}

export default function RegisterForm({ onBack, onNext, onLogin, initialData }: RegisterFormProps) {
  const [formData, setFormData] = useState<RegisterFormData>(initialData);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Real-time touched indicators to show messages
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  
  // Password strength score (0 to 4)
  const [pwdStrength, setPwdStrength] = useState(0);

  // Validation messages
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isValid, setIsValid] = useState(false);

  // Phone code options
  const countryCodes = [
    { code: '+221', name: 'Sénégal' },
    { code: '+225', name: "Côte d'Ivoire" },
    { code: '+223', name: 'Mali' },
    { code: '+226', name: 'Burkina Faso' },
    { code: '+237', name: 'Cameroun' },
    { code: '+241', name: 'Gabon' }
  ];

  // Calculate password strength
  const calculateStrength = (pwd: string): number => {
    if (!pwd) return 0;
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd) || /[^A-Z0-9]/i.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd) && /[a-z]/.test(pwd)) score += 1;
    return score;
  };

  // Format phone number
  const formatPhoneNumber = (val: string): string => {
    const raw = val.replace(/\D/g, ''); // strip out letters
    // Insert spaces every 2 digits after the first digits
    const parts = [];
    for (let i = 0; i < raw.length; i += 2) {
      parts.push(raw.slice(i, i + 2));
    }
    return parts.join(' ').substring(0, 19); // Max reasonable length for a formatted West African phone number
  };

  const handleInputChange = (field: keyof RegisterFormData, value: any) => {
    let finalValue = value;
    if (field === 'phone') {
      finalValue = formatPhoneNumber(value);
    }
    setFormData(prev => ({
      ...prev,
      [field]: finalValue
    }));
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  // Real-time validation handler
  useEffect(() => {
    const tempErrors: Record<string, string> = {};

    // First Name
    if (touched.firstName && !formData.firstName.trim()) {
      tempErrors.firstName = 'Prénom requis';
    } else if (touched.firstName && formData.firstName.length < 2) {
      tempErrors.firstName = 'Prénom doit faire au moins 2 lettres';
    }

    // Last Name
    if (touched.lastName && !formData.lastName.trim()) {
      tempErrors.lastName = 'Nom de famille requis';
    } else if (touched.lastName && formData.lastName.length < 2) {
      tempErrors.lastName = 'Nom de famille doit faire au moins 2 lettres';
    }

    // Phone
    const digitsOnly = formData.phone.replace(/\s/g, '');
    if (touched.phone && !digitsOnly) {
      tempErrors.phone = 'Numéro de téléphone requis';
    } else if (touched.phone && digitsOnly.length < 7) {
      tempErrors.phone = 'Numéro invalide ou incomplet';
    }

    // Email (optional)
    if (touched.email && formData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        tempErrors.email = 'Format email incorrect';
      }
    }

    // Password
    if (formData.password !== undefined) {
      const strength = calculateStrength(formData.password);
      setPwdStrength(strength);

      if (touched.password) {
        if (!formData.password) {
          tempErrors.password = 'Mot de passe requis';
        } else if (formData.password.length < 6) {
          tempErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
        }
      }
    }

    // Confirm Password
    if (formData.confirmPassword !== undefined && touched.confirmPassword) {
      if (!formData.confirmPassword) {
        tempErrors.confirmPassword = 'Confirmation requise';
      } else if (formData.confirmPassword !== formData.password) {
        tempErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
      }
    }

    // Checkbox Terms
    if (touched.agreeTerms && !formData.agreeTerms) {
      tempErrors.agreeTerms = 'Vous devez accepter les conditions';
    }

    setErrors(tempErrors);

    // Global validity determination
    const overallValid = 
      formData.firstName.trim().length >= 2 &&
      formData.lastName.trim().length >= 2 &&
      digitsOnly.length >= 7 &&
      (!formData.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) &&
      (formData.password && formData.password.length >= 6) &&
      formData.password === formData.confirmPassword &&
      formData.agreeTerms;

    setIsValid(!!overallValid);
  }, [formData, touched]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      onNext(formData);
    } else {
      // Touch all required fields to trigger validation display
      setTouched({
        firstName: true,
        lastName: true,
        phone: true,
        password: true,
        confirmPassword: true,
        agreeTerms: true
      });
    }
  };

  return (
    <div className="w-full h-full min-h-[100vh] bg-bg-primary text-white flex flex-col justify-between py-6 px-5 overflow-y-auto no-scrollbar animate-fade-in">
      {/* Header with Navigation */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={onBack}
            className="w-10 h-10 border border-neutral-900 rounded-lg flex items-center justify-center hover:bg-neutral-900 active:scale-95 transition-all cursor-pointer"
            aria-label="Retour"
            type="button"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          <span className="font-display tracking-[0.15em] text-[10px] text-white uppercase font-light">
            Yaatal Money Group
          </span>

          <div className="w-10 h-10" /> {/* Balancer */}
        </div>

        {/* Step Indicator */}
        <div className="flex justify-between items-center px-2 mb-8 bg-neutral-950 border border-neutral-900 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-white text-black font-semibold text-[10px] flex items-center justify-center">
              1
            </span>
            <span className="font-sans font-medium text-[12px] text-white">
              Informations
            </span>
          </div>

          <div className="w-8 h-[1px] bg-neutral-800" />

          <div className="flex items-center gap-2 opacity-50">
            <span className="w-5 h-5 rounded-full border border-neutral-800 text-text-third font-semibold text-[10px] flex items-center justify-center bg-transparent">
              2
            </span>
            <span className="font-sans text-[12px] text-text-third">
              Vérification KYC
            </span>
          </div>
        </div>

        <h2 className="font-display font-medium text-2xl mb-1 text-white">
          Créer un compte
        </h2>
        <p className="font-sans font-light text-text-second text-[13px] tracking-wide mb-6">
          Renseignez vos informations personnelles
        </p>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* First Name & Last Name (Side by Side) */}
          <div className="grid grid-cols-2 gap-3" id="name-fields">
            <div>
              <label htmlFor="firstName" className="block text-[11px] font-sans font-medium text-text-second uppercase tracking-wider mb-1.5">
                Prénom
              </label>
              <input
                id="firstName"
                type="text"
                autoComplete="given-name"
                value={formData.firstName}
                onChange={e => handleInputChange('firstName', e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, firstName: true }))}
                className={`w-full bg-bg-tertiary border text-sm text-white rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-white transition-all ${
                  touched.firstName && errors.firstName 
                    ? 'border-error' 
                    : touched.firstName && !errors.firstName 
                      ? 'border-white' 
                      : 'border-neutral-800'
                }`}
                placeholder="Ex. Mamadou"
              />
              {touched.firstName && errors.firstName && (
                <p id="error-firstName" className="text-red-500 text-[10px] mt-1 font-sans font-light">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label htmlFor="lastName" className="block text-[11px] font-sans font-medium text-text-second uppercase tracking-wider mb-1.5">
                Nom
              </label>
              <input
                id="lastName"
                type="text"
                autoComplete="family-name"
                value={formData.lastName}
                onChange={e => handleInputChange('lastName', e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, lastName: true }))}
                className={`w-full bg-bg-tertiary border text-sm text-white rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-white transition-all ${
                  touched.lastName && errors.lastName 
                    ? 'border-error' 
                    : touched.lastName && !errors.lastName 
                      ? 'border-white' 
                      : 'border-neutral-800'
                }`}
                placeholder="Ex. Ndiaye"
              />
              {touched.lastName && errors.lastName && (
                <p id="error-lastName" className="text-red-500 text-[10px] mt-1 font-sans font-light">{errors.lastName}</p>
              )}
            </div>
          </div>

          {/* Phone Number with Selection */}
          <div>
            <label htmlFor="phone" className="block text-[11px] font-sans font-medium text-text-second uppercase tracking-wider mb-1.5">
              Numéro de téléphone
            </label>
            <div className="flex gap-2">
              <select
                aria-label="Code pays"
                value={formData.countryCode}
                onChange={e => handleInputChange('countryCode', e.target.value)}
                className="bg-bg-tertiary border border-neutral-800 text-sm font-mono text-white rounded-lg px-2.5 py-2.5 focus:border-white focus:outline-none transition-all cursor-pointer"
              >
                {countryCodes.map(c => (
                  <option key={c.code} value={c.code} className="bg-bg-tertiary text-white">
                    {c.code} ({c.name.substring(0, 3)}.)
                  </option>
                ))}
              </select>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={e => handleInputChange('phone', e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, phone: true }))}
                className={`flex-1 bg-bg-tertiary border text-sm text-white font-mono rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-white transition-all ${
                  touched.phone && errors.phone 
                    ? 'border-error' 
                    : touched.phone && !errors.phone 
                      ? 'border-white' 
                      : 'border-neutral-800'
                }`}
                placeholder="77 123 45 67"
              />
            </div>
            {touched.phone && errors.phone && (
              <p id="error-phone" className="text-red-500 text-[10px] mt-1 font-sans font-light">{errors.phone}</p>
            )}
          </div>

          {/* Email Optional */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor="email" className="block text-[11px] font-sans font-medium text-text-second uppercase tracking-wider">
                Adresse Email
              </label>
              <span className="text-[10px] text-text-third lowercase italic font-light">facultatif</span>
            </div>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={e => handleInputChange('email', e.target.value)}
              onBlur={() => setTouched(prev => ({ ...prev, email: true }))}
              className={`w-full bg-bg-tertiary border text-sm text-white rounded-lg px-3 py-2.5 outline-none focus:ring-1 focus:ring-white transition-all ${
                touched.email && errors.email 
                  ? 'border-error' 
                  : touched.email && formData.email && !errors.email
                    ? 'border-white' 
                    : 'border-neutral-800'
              }`}
              placeholder="votre@adresse.com"
            />
            {touched.email && errors.email && (
              <p id="error-email" className="text-red-500 text-[10px] mt-1 font-sans font-light">{errors.email}</p>
            )}
          </div>

          {/* Password with Strength Bar */}
          <div>
            <label htmlFor="password" className="block text-[11px] font-sans font-medium text-text-second uppercase tracking-wider mb-1.5">
              Mot de passe
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password || ''}
                onChange={e => handleInputChange('password', e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, password: true }))}
                className={`w-full bg-bg-tertiary border text-sm text-white rounded-lg px-3 pr-10 py-2.5 outline-none focus:ring-1 focus:ring-white transition-all ${
                  touched.password && errors.password 
                    ? 'border-error' 
                    : touched.password && !errors.password 
                      ? 'border-white' 
                      : 'border-neutral-800'
                }`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:text-white text-text-second cursor-pointer"
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            
            {/* Strength indicator */}
            {formData.password && (
              <div className="mt-2 flex flex-col gap-1.5">
                <div className="flex gap-1" aria-label="Force du mot de passe">
                  {[1, 2, 3, 4].map((index) => (
                    <div
                      key={index}
                      className={`h-[3px] flex-1 rounded-full transition-all duration-300 ${
                        pwdStrength >= index ? 'bg-white' : 'bg-neutral-800'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-text-second font-sans font-light text-right">
                  {pwdStrength === 1 && 'Très faible'}
                  {pwdStrength === 2 && 'Moyen'}
                  {pwdStrength === 3 && 'Fort'}
                  {pwdStrength === 4 && 'Excellent'}
                </span>
              </div>
            )}

            {touched.password && errors.password && (
              <p id="error-password" className="text-red-500 text-[10px] mt-1 font-sans font-light">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block text-[11px] font-sans font-medium text-text-second uppercase tracking-wider mb-1.5">
              Confirmer le mot de passe
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword || ''}
                onChange={e => handleInputChange('confirmPassword', e.target.value)}
                onBlur={() => setTouched(prev => ({ ...prev, confirmPassword: true }))}
                className={`w-full bg-bg-tertiary border text-sm text-white rounded-lg px-3 pr-10 py-2.5 outline-none focus:ring-1 focus:ring-white transition-all ${
                  touched.confirmPassword && errors.confirmPassword 
                    ? 'border-error' 
                    : touched.confirmPassword && !errors.confirmPassword 
                      ? 'border-white' 
                      : 'border-neutral-800'
                }`}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:text-white text-text-second cursor-pointer"
                aria-label={showConfirmPassword ? 'Masquer la confirmation' : 'Afficher la confirmation'}
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {touched.confirmPassword && errors.confirmPassword && (
              <p id="error-confirmPassword" className="text-red-500 text-[10px] mt-1 font-sans font-light">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Custom Checkbox */}
          <div className="flex items-start gap-2.5 mt-2">
            <div className="relative flex items-center h-5">
              <input
                id="agreeTerms"
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={e => handleInputChange('agreeTerms', e.target.checked)}
                onBlur={() => setTouched(prev => ({ ...prev, agreeTerms: true }))}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => handleInputChange('agreeTerms', !formData.agreeTerms)}
                className={`w-4 h-4 rounded border flex items-center justify-center transition-all cursor-pointer ${
                  formData.agreeTerms 
                    ? 'bg-white border-white' 
                    : 'bg-bg-tertiary border-neutral-700'
                }`}
                aria-checked={formData.agreeTerms}
                role="checkbox"
                id="checkbox-terms"
              >
                {formData.agreeTerms && <Check className="w-3 h-3 text-black stroke-[3px]" />}
              </button>
            </div>
            <label htmlFor="agreeTerms" className="text-text-second text-[11px] font-sans font-light leading-snug">
              J'accepte les{' '}
              <a href="#" className="text-white underline hover:no-underline" onClick={e => e.preventDefault()}>
                Conditions d'utilisation
              </a>{' '}
              et la{' '}
              <a href="#" className="text-white underline hover:no-underline" onClick={e => e.preventDefault()}>
                Politique de confidentialité
              </a>
            </label>
          </div>
          {touched.agreeTerms && errors.agreeTerms && (
            <p id="error-terms" className="text-red-500 text-[10px] font-sans font-light">{errors.agreeTerms}</p>
          )}

        </form>
      </div>

      {/* Footer Navigation */}
      <div className="flex flex-col gap-4 mt-8">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!isValid}
          className={`w-full text-sm font-sans font-medium py-3.5 px-6 rounded-full transition-all duration-300 active:scale-[0.99] flex items-center justify-center gap-1.5 ${
            isValid 
              ? 'bg-white hover:bg-accent-second text-black cursor-pointer' 
              : 'opacity-35 cursor-not-allowed bg-[#555555] text-white'
          }`}
        >
          Continuer vers la vérification <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onLogin}
          className="w-full bg-transparent hover:text-white text-text-second text-xs font-sans text-center transition-all py-1 cursor-pointer"
        >
          Déjà inscrit ? <span className="text-white underline font-medium hover:no-underline">Connexion →</span>
        </button>
      </div>
    </div>
  );
}
