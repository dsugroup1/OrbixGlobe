import { useState, useEffect, useCallback } from 'react'
import { INITIAL_MARKETS, updateMarketPrice } from '../data/mockMarkets'

export const useMarkets = (updateInterval = 3000) => {
  const [markets, setMarkets] = useState(INITIAL_MARKETS)
  const [isLoading, setIsLoading] = useState(true)

  const updateMarkets = useCallback(() => {
    setMarkets((prevMarkets) => prevMarkets.map(updateMarketPrice))
  }, [])

  useEffect(() => {
    // Simulate initial load
    const loadTimeout = setTimeout(() => {
      setIsLoading(false)
    }, 500)

    // Set up live updates
    const interval = setInterval(updateMarkets, updateInterval)

    return () => {
      clearTimeout(loadTimeout)
      clearInterval(interval)
    }
  }, [updateInterval, updateMarkets])

  return { markets, isLoading, updateMarkets }
}
