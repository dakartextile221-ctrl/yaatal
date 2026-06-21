import { MobileModule, Transaction } from './types';

export const MOBILE_MODULES: MobileModule[] = [
  {
    id: '01',
    number: '01',
    title: 'PORTEFEUILLE YAATAL',
    description: "Envoyez et recevez de l'argent instantanément entre membres du groupe Yaatal.",
    iconName: 'wallet',
    status: 'Disponible'
  },
  {
    id: '02',
    number: '02',
    title: 'TRANSFERT INTERWALLET',
    description: 'Transférez vers Orange Money, Wave, Free Money, YAS et autres wallets en quelques secondes.',
    iconName: 'arrow-left-right',
    status: 'Disponible'
  },
  {
    id: '03',
    number: '03',
    title: 'NAAT (TONTINE)',
    description: "Gérez votre tontine numérique. Créez, rejoignez et suivez vos cycles d'épargne collective.",
    iconName: 'users',
    status: 'Disponible'
  },
  {
    id: '04',
    number: '04',
    title: 'CARTE VIRTUELLE',
    description: 'Obtenez une carte Visa virtuelle pour vos achats en ligne, locaux et internationaux.',
    iconName: 'credit-card',
    status: 'Disponible'
  },
  {
    id: '05',
    number: '05',
    title: 'COMPTABILITÉ',
    description: 'Suivez vos dépenses, revenus et catégories. Exportez vos relevés PDF facilement.',
    iconName: 'bar-chart-2',
    status: 'Disponible'
  },
  {
    id: '06',
    number: '06',
    title: 'PAIEMENT DE FACTURES',
    description: 'Payez eau, électricité (SENELEC, SDE), impôts et autres factures en un tap.',
    iconName: 'receipt',
    status: 'Disponible'
  },
  {
    id: '07',
    number: '07',
    title: 'CRÉDIT TÉLÉPHONIQUE',
    description: 'Rechargez votre crédit et celui de vos proches pour Expresso, Orange, Free Sénégal.',
    iconName: 'smartphone',
    status: 'Disponible'
  },
  {
    id: '08',
    number: '08',
    title: 'SCAN QR CODE',
    description: "Scannez un QR code pour payer, recevoir ou transférer de l'argent instantanément.",
    iconName: 'qr-code',
    status: 'Disponible'
  }
];

export const RECENT_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Fatoumata D.',
    date: 'Hier',
    amount: 12500,
    isNegative: true,
  },
  {
    id: 'tx-2',
    title: 'Orange Money',
    date: '20 juin',
    amount: 8000,
    isNegative: true,
  },
  {
    id: 'tx-3',
    title: 'Aliou S.',
    date: '19 juin',
    amount: 50000,
    isNegative: false,
  },
  {
    id: 'tx-4',
    title: 'SENELEC',
    date: '18 juin',
    amount: 27300,
    isNegative: true,
  }
];
