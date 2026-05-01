export type TransactionStatus = 'pending' | 'success' | 'failed';
export type TransactionType = 'transfer' | 'bill' | 'airtime' | 'data' | 'loan' | 'savings';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  status: TransactionStatus;
  date: string;
  reference: string;
  sender: {
    name: string;
    accountNumber: string;
    bank: string;
  };
  receiver: {
    name: string;
    accountNumber: string;
    bank: string;
  };
  description?: string;
  category: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  accountNumber: string;
  balance: number;
  phoneNumber: string;
  bvn: string;
  createdAt: string;
}

export interface BillProvider {
  id: string;
  name: string;
  category: 'electric' | 'internet' | 'tv';
  logo: string;
}
