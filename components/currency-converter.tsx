"use client"

import { useState, useEffect } from "react"
import { ArrowRightLeft, Loader } from "lucide-react"

interface Rates {
  [key: string]: number
}

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("1")
  const [fromCurrency, setFromCurrency] = useState("INR")
  const [toCurrency, setToCurrency] = useState("USD")
  const [rates, setRates] = useState<Rates>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState<number | null>(null)

  const currencies = ["INR", "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "SEK"]

  const fetchRates = async () => {
    setLoading(true)
    setError("")
    try {
      const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
      const data = await response.json()

      if (data.rates) {
        setRates(data.rates)
        // Calculate conversion
        const convertedAmount = (Number.parseFloat(amount) || 0) * (data.rates[toCurrency] || 0)
        setResult(convertedAmount)
      }
    } catch (err) {
      setError("Failed to fetch exchange rates. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRates()
  }, [])

  useEffect(() => {
    if (Object.keys(rates).length > 0) {
      const convertedAmount = (Number.parseFloat(amount) || 0) * (rates[toCurrency] || 0)
      setResult(convertedAmount)
    }
  }, [amount, toCurrency, rates])

  const handleSwap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
  }

  const handleRefresh = () => {
    fetchRates()
  }

  return (
    <div className="p-6 sm:p-8">
      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">{error}</div>
      )}

      {/* Converter Card */}
      <div className="space-y-6">
        {/* From Currency */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">From Currency</label>
          <div className="flex gap-3">
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            >
              {currencies.map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="flex-1 px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            />
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </button>
        </div>

        {/* To Currency */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">To Currency</label>
          <div className="flex gap-3">
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
            >
              {currencies.map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={result !== null ? result.toFixed(2) : "0.00"}
              readOnly
              className="flex-1 px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white focus:outline-none"
            />
          </div>
        </div>

        {/* Result Summary */}
        {!loading && result !== null && (
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg p-4">
            <p className="text-slate-300 text-sm mb-1">Current Exchange Rate</p>
            <p className="text-2xl font-bold text-cyan-400">
              1 {fromCurrency} = {(rates[toCurrency] || 0).toFixed(4)} {toCurrency}
            </p>
          </div>
        )}

        {/* Refresh Button */}
        <button
          onClick={handleRefresh}
          disabled={loading}
          className="w-full px-4 py-3 bg-slate-700 border border-slate-600 text-white rounded-lg hover:bg-slate-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Updating rates...
            </>
          ) : (
            "Refresh Rates"
          )}
        </button>

        {/* All Rates */}
        {Object.keys(rates).length > 0 && (
          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
            <h3 className="text-sm font-medium text-slate-300 mb-4">Exchange Rates</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-64 overflow-y-auto">
              {currencies.map((curr) => (
                <div key={curr} className="text-sm">
                  <p className="text-slate-400">{curr}</p>
                  <p className="font-semibold text-cyan-400">{(rates[curr] || 0).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
