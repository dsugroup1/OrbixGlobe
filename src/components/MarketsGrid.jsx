import { Link } from 'react-router-dom'
import MarketCard from './MarketCard'
import { useMarkets } from '../hooks/useMarkets'

export default function MarketsGrid({ limit = 6 }) {
  const { markets, isLoading } = useMarkets()

  const displayMarkets = limit ? markets.slice(0, limit) : markets

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(limit || 6)].map((_, i) => (
          <div
            key={i}
            className="card animate-pulse"
          >
            <div className="h-32 bg-neutral-200 rounded" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <section className="py-16 bg-white">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Live Market Snapshot</h2>
          <p className="section-subtitle mx-auto">
            Real-time pricing across global markets. Track your favorite instruments with live updates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {displayMarkets.map((market) => (
            <MarketCard key={market.id} market={market} />
          ))}
        </div>

        {limit && (
          <div className="text-center">
            <Link to="/markets" className="btn-secondary">
              View All Markets
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

