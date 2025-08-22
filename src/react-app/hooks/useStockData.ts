import { useQuery } from '@tanstack/react-query';

// Stock data types
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  pe: number;
  sector: string;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface Sector {
  name: string;
  change: number;
  stocks: number;
  marketCap: number;
}

// Mock data generators for demonstration
const generateMockStocks = (): Stock[] => {
  const companies = [
    { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', sector: 'Technology' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'Consumer' },
    { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'Consumer' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', sector: 'Technology' },
    { symbol: 'JPM', name: 'JPMorgan Chase', sector: 'Finance' },
    { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare' },
    { symbol: 'V', name: 'Visa Inc.', sector: 'Finance' },
    { symbol: 'PG', name: 'Procter & Gamble', sector: 'Consumer' },
    { symbol: 'UNH', name: 'UnitedHealth Group', sector: 'Healthcare' },
    { symbol: 'HD', name: 'Home Depot Inc.', sector: 'Consumer' },
    { symbol: 'MA', name: 'Mastercard Inc.', sector: 'Finance' },
    { symbol: 'NFLX', name: 'Netflix Inc.', sector: 'Technology' },
    { symbol: 'DIS', name: 'Walt Disney Co.', sector: 'Consumer' },
    { symbol: 'BAC', name: 'Bank of America', sector: 'Finance' },
    { symbol: 'XOM', name: 'Exxon Mobil Corp.', sector: 'Energy' },
    { symbol: 'CVX', name: 'Chevron Corp.', sector: 'Energy' },
    { symbol: 'PFE', name: 'Pfizer Inc.', sector: 'Healthcare' },
    { symbol: 'KO', name: 'Coca-Cola Co.', sector: 'Consumer' }
  ];

  return companies.map(company => ({
    ...company,
    price: Math.random() * 500 + 50,
    change: (Math.random() - 0.5) * 20,
    changePercent: (Math.random() - 0.5) * 10,
    volume: Math.floor(Math.random() * 100000000),
    marketCap: Math.random() * 3000000000000,
    pe: Math.random() * 50 + 5
  }));
};

const generateMockIndices = (): MarketIndex[] => [
  {
    symbol: 'SPY',
    name: 'S&P 500 ETF',
    price: 465.50 + (Math.random() - 0.5) * 10,
    change: (Math.random() - 0.5) * 5,
    changePercent: (Math.random() - 0.5) * 2
  },
  {
    symbol: 'QQQ',
    name: 'NASDAQ ETF',
    price: 380.25 + (Math.random() - 0.5) * 8,
    change: (Math.random() - 0.5) * 6,
    changePercent: (Math.random() - 0.5) * 2.5
  },
  {
    symbol: 'IWM',
    name: 'Russell 2000 ETF',
    price: 220.15 + (Math.random() - 0.5) * 6,
    change: (Math.random() - 0.5) * 4,
    changePercent: (Math.random() - 0.5) * 3
  },
  {
    symbol: 'DIA',
    name: 'Dow Jones ETF',
    price: 355.80 + (Math.random() - 0.5) * 7,
    change: (Math.random() - 0.5) * 4,
    changePercent: (Math.random() - 0.5) * 2
  }
];

const generateSectorData = (): Sector[] => [
  { name: 'Technology', change: 2.4, stocks: 156, marketCap: 12500000000000 },
  { name: 'Healthcare', change: 1.8, stocks: 89, marketCap: 6800000000000 },
  { name: 'Finance', change: -0.5, stocks: 124, marketCap: 4200000000000 },
  { name: 'Consumer', change: 1.2, stocks: 203, marketCap: 8900000000000 },
  { name: 'Energy', change: -1.8, stocks: 67, marketCap: 2100000000000 },
  { name: 'Industrial', change: 0.9, stocks: 145, marketCap: 3600000000000 },
  { name: 'Materials', change: -0.3, stocks: 78, marketCap: 1800000000000 },
  { name: 'Utilities', change: 0.6, stocks: 45, marketCap: 1500000000000 }
];

// Fetch stock data
export function useStockData() {
  return useQuery({
    queryKey: ['stock-data'],
    queryFn: async (): Promise<Stock[]> => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      return generateMockStocks();
    },
    refetchInterval: 30000,
    staleTime: 10000,
  });
}

// Fetch market indices
export function useMarketIndices() {
  return useQuery({
    queryKey: ['market-indices'],
    queryFn: async (): Promise<MarketIndex[]> => {
      await new Promise(resolve => setTimeout(resolve, 800));
      return generateMockIndices();
    },
    refetchInterval: 30000,
    staleTime: 10000,
  });
}

// Fetch sector performance
export function useSectorPerformance() {
  return useQuery({
    queryKey: ['sector-performance'],
    queryFn: async (): Promise<Sector[]> => {
      await new Promise(resolve => setTimeout(resolve, 1200));
      return generateSectorData();
    },
    refetchInterval: 60000,
    staleTime: 30000,
  });
}
