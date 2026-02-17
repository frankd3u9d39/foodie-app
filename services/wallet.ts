import api from './api';

export interface WalletBalance {
  balance: number;
  wallet_id: number;
}

export interface WalletTransaction {
  id: number;
  amount: number;
  type: 'credit' | 'debit';
  status: 'pending' | 'completed' | 'failed';
  description: string;
  reference: string | null;
  created_at: string;
}

export interface PaystackInitResponse {
  authorization_url: string;
  access_code: string;
  reference: string;
}

export interface WithdrawalRequest {
  amount: number;
  bank_name: string;
  account_number: string;
  account_name: string;
}

// Get wallet balance
export const getWalletBalance = async (): Promise<WalletBalance> => {
  const response = await api.get('/wallet');
  return response.data.data;
};

// Get wallet transactions
export const getWalletTransactions = async (): Promise<WalletTransaction[]> => {
  const response = await api.get('/wallet/transactions');
  return response.data.data;
};

// Initiate wallet topup
export const initiateTopup = async (amount: number): Promise<PaystackInitResponse> => {
  const response = await api.post('/wallet/topup/initiate', { amount });
  return response.data.data;
};

// Request withdrawal
export const requestWithdrawal = async (data: WithdrawalRequest) => {
  const response = await api.post('/wallet/withdraw', data);
  return response.data;
};
