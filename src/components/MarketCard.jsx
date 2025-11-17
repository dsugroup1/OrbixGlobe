import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { formatCurrency, formatPercentage, getPriceColorClass } from '../utils/formatters'

export default function MarketCard({ market }) {
  const { symbol, name, price, change24h, sparklineData } = market

  // Transform sparkline data for Recharts
  const chartData = sparklineData.map((value, index) => ({ value, index }))

  const priceColorClass = getPriceColorClass(change24h)
  const isPositive = change24h >= 0

  return (
    <div className="card group hover:-translate-y-1 transition-all duration-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-display font-bold text-lg text-primary mb-1">
            {symbol}
          </h3>
          <p className="text-sm text-neutral-500">{name}</p>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            isPositive
              ? 'bg-profit/10 text-profit'
              : 'bg-loss/10 text-loss'
          }`}
        >
          {formatPercentage(change24h)}
        </div>
      </div>

      {/* Price */}
      <div className="mb-4">
        <div className="text-2xl md:text-3xl font-display font-bold text-primary">
          {symbol.includes('USD') && !symbol.includes('EUR') 
            ? formatCurrency(price) 
            : price.toFixed(symbol === 'EURUSD' ? 4 : 2)}
        </div>
      </div>

      {/* Sparkline */}
      <div className="h-16 -mx-2 mb-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={isPositive ? '#00B37E' : '#FF4D4F'}
              strokeWidth={2}
              dot={false}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-xs text-neutral-500 border-t border-neutral-200 pt-3">
        <div>
          <span className="block font-semibold text-neutral-700">
            {formatCurrency(market.high24h, 'USD', 2)}
          </span>
          <span>24h High</span>
        </div>
        <div className="text-right">
          <span className="block font-semibold text-neutral-700">
            {formatCurrency(market.low24h, 'USD', 2)}
          </span>
          <span>24h Low</span>
        </div>
      </div>
    </div>
  )
}

