import React, { useState, useRef, useEffect } from 'react';
import { Check, Upload, Lock, Clock, FileText, ArrowLeft, ArrowUp } from 'lucide-react';
import { KycFormData } from '../types';

interface KycVerificationProps {
  onBack: () => void;
  onSubmitSuccess: () => void;
}

export default function KycVerification({ onBack, onSubmitSuccess }: KycVerificationProps) {
  const [docType, setDocType] = useState<'cni' | 'passport' | 'resident'>('cni');
  const [docNumber, setDocNumber] = useState('');
  const [ninea, setNinea] = useState('');
  
  // Simulated files
  const [rectoFile, setRectoFile] = useState<string | null>(null);
  const [versoFile, setVersoFile] = useState<string | null>(null);
  const [selfieFile, setSelfieFile] = useState<string | null>(null);

  // Hidden file inputs
  const rectoInputRef = useRef<HTMLInputElement>(null);
  const versoInputRef = useRef<HTMLInputElement>(null);
  const selfieInputRef = useRef<HTMLInputElement>(null);

  // Loading Modal state
  const [showStatusModal, setShowStatusModal] = useState(false);

  // Check form validity
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    // Check if required items are filled
    const formValid = 
      docNumber.trim().length > 4 && 
      rectoFile !== null && 
      (docType === 'passport' ? true : versoFile !== null) && // Passport might not need back-side, but let's allow it
      selfieFile !== null;
    
    setIsValid(formValid);
  }, [docNumber, rectoFile, versoFile, selfieFile, docType]);

  const handleFileSelect = (zone: 'recto' | 'verso' | 'selfie', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (zone === 'recto') {
        setRectoFile(file.name);
      } else if (zone === 'verso') {
        setVersoFile(file.name);
      } else if (zone === 'selfie') {
        setSelfieFile(file.name);
      }
    }
  };

  const handleUploadClick = (zone: 'recto' | 'verso' | 'selfie') => {
    if (zone === 'recto') rectoInputRef.current?.click();
    if (zone === 'verso') versoInputRef.current?.click();
    if (zone === 'selfie') selfieInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) {
      setShowStatusModal(true);
      // Wait 2.5 seconds, then go back to login screen
      setTimeout(() => {
        setShowStatusModal(false);
        onSubmitSuccess();
      }, 2500);
    }
  };

  return (
    <div className="w-full h-full min-h-[100vh] bg-bg-primary text-white flex flex-col justify-between py-6 px-5 overflow-y-auto no-scrollbar animate-fade-in relative">
      
      {/* File inputs, hidden */}
      <input
        ref={rectoInputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={e => handleFileSelect('recto', e)}
      />
      <input
        ref={versoInputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={e => handleFileSelect('verso', e)}
      />
      <input
        ref={selfieInputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={e => handleFileSelect('selfie', e)}
      />

      {/* Header section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <button 
            type="button" 
            onClick={onBack}
            className="w-10 h-10 border border-neutral-900 rounded-lg flex items-center justify-center hover:bg-neutral-900 active:scale-95 transition-all cursor-pointer"
            aria-label="Retour"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          
          <span className="font-display tracking-[0.15em] text-[10px] text-white uppercase font-light">
            Yaatal Money Group
          </span>

          <div className="w-10 h-10" />
        </div>

        {/* Step Indicator */}
        <div className="flex justify-between items-center px-2 mb-8 bg-neutral-950 border border-neutral-900 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-neutral-900 text-white font-semibold text-[10px] flex items-center justify-center border border-neutral-800">
              <Check className="w-3 h-3 text-white" />
            </span>
            <span className="font-sans font-medium text-[12px] text-text-second">
              Informations
            </span>
          </div>

          <div className="w-8 h-[1px] bg-neutral-800" />

          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-white text-black font-semibold text-[10px] flex items-center justify-center">
              2
            </span>
            <span className="font-sans text-[12px] text-white">
              Vérification KYC
            </span>
          </div>
        </div>

        <h2 className="font-display font-medium text-2xl mb-1.5 text-white">
          Vérification d'identité
        </h2>
        
        {/* Compliance info notice */}
        <div className="bg-bg-secondary border-l-2 border-white p-3.5 rounded-r-lg mb-6 shadow-sm">
          <p className="font-sans font-normal text-text-second text-[12.5px] leading-relaxed">
            Conformément à la réglementation BCEAO et la loi sénégalaise sur la monnaie électronique, nous devons vérifier votre identité.
          </p>
        </div>

        {/* Document verification forms */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          
          {/* Section 1: Doc Type */}
          <div>
            <span className="block text-[11px] font-sans font-medium text-text-third uppercase tracking-[0.15em] mb-2.5">
              Type de document
            </span>
            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Type de pièce d'identité">
              <button
                type="button"
                onClick={() => setDocType('cni')}
                role="radio"
                aria-checked={docType === 'cni'}
                className={`text-center py-3 px-1 rounded-lg border transition-all duration-300 text-xs font-sans font-medium cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                  docType === 'cni' 
                    ? 'border-white bg-[#161616]' 
                    : 'border-neutral-800 bg-[#0D0D0D] text-text-second hover:border-neutral-700'
                }`}
              >
                <span>CNI</span>
                <span className="text-[9px] text-text-third uppercase tracking-wider">National</span>
              </button>

              <button
                type="button"
                onClick={() => setDocType('passport')}
                role="radio"
                aria-checked={docType === 'passport'}
                className={`text-center py-3 px-1 rounded-lg border transition-all duration-300 text-xs font-sans font-medium cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                  docType === 'passport' 
                    ? 'border-white bg-[#161616]' 
                    : 'border-neutral-800 bg-[#0D0D0D] text-text-second hover:border-neutral-700'
                }`}
              >
                <span>Passeport</span>
                <span className="text-[9px] text-text-third uppercase tracking-wider">Inter.</span>
              </button>

              <button
                type="button"
                onClick={() => setDocType('resident')}
                role="radio"
                aria-checked={docType === 'resident'}
                className={`text-center py-3 px-1 rounded-lg border transition-all duration-300 text-xs font-sans font-medium cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                  docType === 'resident' 
                    ? 'border-white bg-[#161616]' 
                    : 'border-neutral-800 bg-[#0D0D0D] text-text-second hover:border-neutral-700'
                }`}
              >
                <span>Résident</span>
                <span className="text-[9px] text-text-third uppercase tracking-wider">Carte</span>
              </button>
            </div>
          </div>

          {/* Section 2: Doc Number */}
          <div>
            <label htmlFor="docNumber" className="block text-[11px] font-sans font-medium text-text-second uppercase tracking-wider mb-2">
              Numéro du document
            </label>
            <input
              id="docNumber"
              type="text"
              value={docNumber}
              onChange={e => setDocNumber(e.target.value)}
              className="w-full bg-bg-tertiary border border-neutral-800 text-sm font-mono text-white rounded-lg px-3 py-2.5 outline-none focus:border-white transition-all"
              placeholder="Ex. 1548 1994 00382"
              required
            />
          </div>

          {/* Section 3: Document uploads */}
          <div className="flex flex-col gap-3">
            <span className="block text-[11px] font-sans font-medium text-text-third uppercase tracking-wider">
              UPLOADS DE DOCUMENTS
            </span>
            
            <div className="grid grid-cols-2 gap-3">
              {/* Recto upload zone */}
              <button
                type="button"
                onClick={() => handleUploadClick('recto')}
                className="group border border-dashed border-neutral-800 hover:border-white bg-[#0D0D0D] rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 transition-all duration-300 min-h-[120px] cursor-pointer"
              >
                {rectoFile ? (
                  <div className="flex flex-col items-center gap-1 animate-fade-in">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                      <Check className="w-4 h-4 text-black font-semibold" />
                    </div>
                    <span className="text-[11px] text-white font-sans max-w-full truncate px-1">
                      {rectoFile}
                    </span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-sans font-medium text-white">Recto document</span>
                    <span className="text-[10px] text-text-third font-light">JPG, PNG ou PDF</span>
                  </>
                )}
              </button>

              {/* Verso upload zone (disabled if passport is selected) */}
              <button
                type="button"
                onClick={() => handleUploadClick('verso')}
                disabled={docType === 'passport'}
                className={`group border border-dashed border-neutral-800 hover:border-white bg-[#0D0D0D] rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 transition-all duration-300 min-h-[120px] cursor-pointer ${
                  docType === 'passport' ? 'opacity-30 cursor-not-allowed hover:border-neutral-800' : ''
                }`}
              >
                {docType === 'passport' ? (
                  <>
                    <FileText className="w-5 h-5 text-text-third" />
                    <span className="text-xs font-sans font-medium text-text-third">Non requis</span>
                    <span className="text-[10px] text-text-third font-light">Pour Passeport</span>
                  </>
                ) : versoFile ? (
                  <div className="flex flex-col items-center gap-1 animate-fade-in">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                      <Check className="w-4 h-4 text-black font-semibold" />
                    </div>
                    <span className="text-[11px] text-white font-sans max-w-full truncate px-1">
                      {versoFile}
                    </span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-sans font-medium text-white">Verso document</span>
                    <span className="text-[10px] text-text-third font-light">JPG, PNG ou PDF</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Section 4: Selfie upload */}
          <div>
            <span className="block text-[11px] font-sans font-medium text-text-third uppercase tracking-wider mb-2">
              SELFIE DE CONTRÔLE
            </span>
            
            <button
              type="button"
              onClick={() => handleUploadClick('selfie')}
              className="w-full group border border-dashed border-neutral-800 hover:border-white bg-[#0D0D0D] rounded-xl py-5 px-4 flex flex-col items-center justify-center text-center gap-2 transition-all duration-300 cursor-pointer"
            >
              {selfieFile ? (
                <div className="flex flex-col items-center gap-1.5 animate-fade-in">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                    <Check className="w-4 h-4 text-black font-semibold" />
                  </div>
                  <span className="text-xs text-white font-sans font-semibold">
                    Selfie chargé avec succès
                  </span>
                  <span className="text-[10px] text-text-second font-mono font-medium truncate max-w-[200px]">
                    {selfieFile}
                  </span>
                </div>
              ) : (
                <>
                  <Upload className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-sans font-medium text-white">Upload de selfie avec votre document</span>
                  <span className="text-[11px] text-text-second font-sans font-light">Tenez votre document à côté de votre visage</span>
                </>
              )}
            </button>
          </div>

          {/* Section 5: NIF/NINEA Optional */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label htmlFor="ninea" className="text-[11px] font-sans font-medium text-text-second uppercase tracking-wider">
                NINEA (Compte professionnel)
              </label>
              <span className="text-[10px] text-text-third lowercase italic font-light">facultatif</span>
            </div>
            <input
              id="ninea"
              type="text"
              value={ninea}
              onChange={e => setNinea(e.target.value)}
              className="w-full bg-bg-tertiary border border-neutral-800 text-sm font-mono text-white rounded-lg px-3 py-2.5 outline-none focus:border-white transition-all"
              placeholder="Ex. 4022372 2G3"
            />
          </div>

        </form>
      </div>

      {/* Trust Badge and Submit */}
      <div className="flex flex-col gap-4 mt-8">
        
        {/* Security badge block */}
        <div className="flex items-start gap-2 px-1">
          <Lock className="w-4 h-4 text-text-second mt-0.5 flex-none" />
          <p className="font-sans text-[11px] text-text-third leading-relaxed">
            Vos données sont chiffrées et ne seront jamais partagées avec des tiers. Système certifié conforme aux normes BCEAO.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!isValid}
          className={`w-full text-sm font-sans font-medium py-3.5 px-6 rounded-full transition-all duration-300 active:scale-[0.99] flex items-center justify-center gap-1.5 select-none ${
            isValid 
              ? 'bg-white hover:bg-accent-second text-black cursor-pointer' 
              : 'opacity-35 cursor-not-allowed bg-[#555555] text-white'
          }`}
        >
          Soumettre ma vérification
        </button>
      </div>

      {/* Overlay Status Modal (Demande envoyée!) */}
      {showStatusModal && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center text-center p-6" role="dialog" aria-modal="true">
          <div className="flex flex-col items-center">
            {/* Animated circle ticker */}
            <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center mb-6 relative overflow-hidden">
              <Check className="w-8 h-8 text-white relative animate-fade-in stroke-[2px]" />
              <div className="absolute inset-0 border-2 border-white rounded-full animate-ping opacity-25" />
            </div>

            <h3 className="font-sans text-xl font-semibold text-white mb-3">
              Demande envoyée !
            </h3>
            
            <p className="font-sans text-[14px] text-text-second leading-relaxed max-w-[280px]">
              Votre compte sera activé sous 24h. Un SMS vous sera envoyé.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
