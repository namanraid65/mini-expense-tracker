import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api/transactions';

export const getTransactions = async (filters = {}, page = 1, limit = 10) => {
  try {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.type && filters.type !== 'all') params.append('type', filters.type);
    if (filters.category) params.append('category', filters.category);
    params.append('page', page);
    params.append('limit', limit);

    const response = await axios.get(`${API_URL}?${params.toString()}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch transactions';
  }
};

export const getStats = async () => {
  try {
    const response = await axios.get(`${API_URL}/summary/stats`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch statistics';
  }
};

export const createTransaction = async (transactionData) => {
  try {
    const response = await axios.post(API_URL, transactionData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to create transaction';
  }
};

export const updateTransaction = async (id, transactionData) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, transactionData);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to update transaction';
  }
};

export const deleteTransaction = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to delete transaction';
  }
};
