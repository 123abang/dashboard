import { BrowserRouter as Router, Routes, Route } from "react-router";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from "@/react-app/components/Layout";
import HomePage from "@/react-app/pages/Home";
import StockDashboard from "@/react-app/pages/stocks/StockDashboard";
import CryptoMarketOverview from "@/react-app/pages/crypto/MarketOverview";
import CryptoPortfolio from "@/react-app/pages/crypto/Portfolio";
import MarketSectors from "@/react-app/pages/stocks/MarketSectors";
import StockScreener from "@/react-app/pages/stocks/StockScreener";
import StockPortfolio from "@/react-app/pages/stocks/Portfolio";

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 30000, // 30 seconds
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/crypto/market" element={<CryptoMarketOverview />} />
            <Route path="/crypto/portfolio" element={<CryptoPortfolio />} />
            <Route path="/stocks" element={<StockDashboard />} />
            <Route path="/stocks/sectors" element={<MarketSectors />} />
            <Route path="/stocks/screener" element={<StockScreener />} />
            <Route path="/stocks/portfolio" element={<StockPortfolio />} />
          </Routes>
        </Layout>
      </Router>
    </QueryClientProvider>
  );
}
