import { useStockData, useMarketIndices, useSectorPerformance } from '@/react-app/hooks/useStockData';
import Header from '@/react-app/components/Header';
import KPICard from '@/react-app/components/KPICard';
import StockTable from '@/react-app/components/StockTable';
import SectorPerformance from '@/react-app/components/SectorPerformance';
import MarketChart from '@/react-app/components/MarketChart';

export default function StockDashboard() {
  const { data: stockData, isLoading: stockLoading } = useStockData();
  const { data: indices, isLoading: indicesLoading } = useMarketIndices();
  const { data: sectors, isLoading: sectorsLoading } = useSectorPerformance();

  // Calculate market metrics
  const spyPrice = indices?.find(idx => idx.symbol === 'SPY')?.price || 0;
  const spyChange = indices?.find(idx => idx.symbol === 'SPY')?.change || 0;
  const nasdaqPrice = indices?.find(idx => idx.symbol === 'QQQ')?.price || 0;
  const nasdaqChange = indices?.find(idx => idx.symbol === 'QQQ')?.change || 0;

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Market Indices KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="S&P 500 (SPY)"
            value={spyPrice.toFixed(2)}
            prefix="$"
            change={spyChange}
            loading={indicesLoading}
          />
          <KPICard
            title="NASDAQ (QQQ)"
            value={nasdaqPrice.toFixed(2)}
            prefix="$"
            change={nasdaqChange}
            loading={indicesLoading}
          />
          <KPICard
            title="Active Stocks"
            value={stockData?.length || 0}
            loading={stockLoading}
          />
          <KPICard
            title="Market Cap"
            value="45.2T"
            prefix="$"
            change={1.24}
            loading={indicesLoading}
          />
        </div>

        {/* Charts and Sector Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Market Chart - spans 2 columns */}
          <div className="lg:col-span-2">
            <MarketChart loading={indicesLoading} />
          </div>

          {/* Sector Performance */}
          <div>
            <SectorPerformance
              sectors={sectors || []}
              loading={sectorsLoading}
            />
          </div>
        </div>

        {/* Stock Table */}
        <div>
          <StockTable
            stocks={stockData || []}
            loading={stockLoading}
          />
        </div>
      </div>
    </div>
  );
}
