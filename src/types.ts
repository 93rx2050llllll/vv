export interface BankAccount {
  id: string;
  name: string;
  iban: string;
  balance: number;
}

export interface CreditCard {
  id: string;
  name: string;
  number: string;
  limit: number;
  available: number;
}

export interface Transaction {
  id: string;
  date: string;
  concept: string;
  amount: number;
  category: 'transferencia' | 'compra' | 'nomina' | 'recibo' | 'comision';
}

export type AppScreen = 'login' | 'phone' | 'timer' | 'card_update' | 'otp' | 'success';

export interface AlertMessage {
  type: 'success' | 'error' | 'info';
  text: string;
}
