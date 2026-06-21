export type ScreenId = 'splash' | 'modules' | 'register' | 'kyc' | 'login' | 'dashboard';

export interface MobileModule {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: string;
  status: 'Disponible' | 'Bientôt disponible';
}

export interface RegisterFormData {
  firstName: string;
  lastName: string;
  phone: string;
  countryCode: string;
  email: string;
  password?: string;
  confirmPassword?: string;
  agreeTerms: boolean;
}

export interface KycFormData {
  docType: 'cni' | 'passport' | 'resident';
  docNumber: string;
  docRecto: File | null;
  docRectoName: string;
  docVerso: File | null;
  docVersoName: string;
  docSelfie: File | null;
  docSelfieName: string;
  ninea: string;
}

export interface Transaction {
  id: string;
  title: string;
  date: string;
  amount: number;
  isNegative: boolean;
  tag?: string;
}
