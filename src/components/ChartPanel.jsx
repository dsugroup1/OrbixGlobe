import { useState } from 'react'
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import { getCandleData } from '../data/mockCandles'
import { formatCurrency, formatNumber } from '../utils/formatters'

const TIMEFRAMES = ['1D', '1W', '1M', '1Y']

const SYMBOLS = [
  { value: 'BTCUSD', label: 'Bitcoin (BTC/USD)' },
  { value: 'ETHUSD', label: 'Ethereum (ETH/USD)' },
  { value: 'AAPL', label: 'Apple (AAPL)' },
  { value: 'SPY', label: 'S&P 500 (SPY)' },
  { value: 'XAUUSD', label: 'Gold (XAU/USD)' },
  { value: 'EURUSD', label: 'EUR/USD' },
]

export default function ChartPanel() {
  const [selectedSymbol, setSelectedSymbol] = useState('BTCUSD')
  const [selectedTimeframe, setSelectedTimeframe] = useState('1D')
  const [chartType, setChartType] = useState('line') // 'line' or 'candle'

  const data = getCandleData(selectedSymbol, selectedTimeframe)

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-neutral-200">
          <p className="text-sm font-semibold text-neutral-700 mb-2">
            {data.time}
          </p>
          {chartType === 'candle' ? (
            <>
              <p className="text-xs text-neutral-600">
                Open: <span className="font-semibold">{formatCurrency(data.open)}</span>
              </p>
              <p className="text-xs text-neutral-600">
                High: <span className="font-semibold text-profit">{formatCurrency(data.high)}</span>
              </p>
              <p className="text-xs text-neutral-600">
                Low: <span className="font-semibold text-loss">{formatCurrency(data.low)}</span>
              </p>
              <p className="text-xs text-neutral-600">
                Close: <span className="font-semibold">{formatCurrency(data.close)}</span>
              </p>
            </>
          ) : (
            <p className="text-xs text-neutral-600">
              Price: <span className="font-semibold">{formatCurrency(data.close)}</span>
            </p>
          )}
          <p className="text-xs text-neutral-600">
            Volume: <span className="font-semibold">{formatNumber(data.volume)}</span>
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <section className="py-16 bg-neutral">
      <div className="section-container">
        {/* Header */}
        <div className="mb-8">
          <h2 className="section-title mb-2">Interactive Market Chart</h2>
          <p className="section-subtitle">
            Analyze price movements with our advanced charting tools
          </p>
        </div>

        {/* Controls */}
        <div className="card mb-6">
          <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            {/* Symbol Selector */}
            <div className="flex-1">
              <label
                htmlFor="symbol-select"
                className="block text-sm font-semibold text-neutral-700 mb-2"
              >
                Select Instrument
              </label>
              <select
                id="symbol-select"
                value={selectedSymbol}
                onChange={(e) => setSelectedSymbol(e.target.value)}
                className="input-field"
                aria-label="Select trading instrument"
              >
                {SYMBOLS.map((symbol) => (
                  <option key={symbol.value} value={symbol.value}>
                    {symbol.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Timeframe Selector */}
            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-2">
                Timeframe
              </label>
              <div
                className="flex gap-2 bg-neutral-100 p-1 rounded-lg"
                role="group"
                aria-label="Select timeframe"
              >
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setSelectedTimeframe(tf)}
                    className={`px-4 py-2 rounded-md font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary ${
                      selectedTimeframe === tf
                        ? 'bg-primary text-white shadow-md'
                        : 'text-neutral-600 hover:bg-neutral-200'
                    }`}
                    aria-pressed={selectedTimeframe === tf}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            {/* Chart Type Toggle */}
            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-2">
                Chart Type
              </label>
              <div
                className="flex gap-2 bg-neutral-100 p-1 rounded-lg"
                role="group"
                aria-label="Select chart type"
              >
                <button
                  onClick={() => setChartType('line')}
                  className={`px-4 py-2 rounded-md font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary ${
                    chartType === 'line'
                      ? 'bg-primary text-white shadow-md'
                      : 'text-neutral-600 hover:bg-neutral-200'
                  }`}
                  aria-pressed={chartType === 'line'}
                >
                  Line
                </button>
                <button
                  onClick={() => setChartType('candle')}
                  className={`px-4 py-2 rounded-md font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary ${
                    chartType === 'candle'
                      ? 'bg-primary text-white shadow-md'
                      : 'text-neutral-600 hover:bg-neutral-200'
                  }`}
                  aria-pressed={chartType === 'candle'}
                >
                  Candle
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="card">
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={data}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="time"
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  tickFormatter={(value) => {
                    if (selectedTimeframe === '1D') return value
                    return value.split('-')[1] + '/' + value.split('-')[2]
                  }}
                />
                <YAxis
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  domain={['auto', 'auto']}
                  tickFormatter={(value) => `$${value.toFixed(0)}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />

                {chartType === 'line' ? (
                  <Line
                    type="monotone"
                    dataKey="close"
                    stroke="#0B2340"
                    strokeWidth={2}
                    dot={false}
                    name="Price"
                    animationDuration={500}
                  />
                ) : (
                  <>
                    <Bar
                      dataKey="high"
                      fill="#00B37E"
                      name="High"
                      opacity={0.6}
                      animationDuration={500}
                    />
                    <Bar
                      dataKey="low"
                      fill="#FF4D4F"
                      name="Low"
                      opacity={0.6}
                      animationDuration={500}
                    />
                    <Line
                      type="monotone"
                      dataKey="open"
                      stroke="#D4AF37"
                      strokeWidth={1}
                      dot={false}
                      name="Open"
                    />
                    <Line
                      type="monotone"
                      dataKey="close"
                      stroke="#0B2340"
                      strokeWidth={2}
                      dot={false}
                      name="Close"
                    />
                  </>
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Chart Info */}
          <div className="mt-6 pt-6 border-t border-neutral-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-neutral-500">Current Price</span>
                <p className="font-semibold text-lg text-primary">
                  {formatCurrency(data[data.length - 1]?.close || 0)}
                </p>
              </div>
              <div>
                <span className="text-neutral-500">Period High</span>
                <p className="font-semibold text-lg text-profit">
                  {formatCurrency(Math.max(...data.map((d) => d.high)))}
                </p>
              </div>
              <div>
                <span className="text-neutral-500">Period Low</span>
                <p className="font-semibold text-lg text-loss">
                  {formatCurrency(Math.min(...data.map((d) => d.low)))}
                </p>
              </div>
              <div>
                <span className="text-neutral-500">Total Volume</span>
                <p className="font-semibold text-lg text-primary">
                  {formatNumber(data.reduce((sum, d) => sum + d.volume, 0))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

