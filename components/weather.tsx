"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Wind, Droplets, Eye, Loader } from "lucide-react"

interface WeatherData {
  temperature: number
  condition: string
  feelsLike: number
  humidity: number
  windSpeed: number
  visibility: number
  icon: string
}

export default function Weather() {
  const [city, setCity] = useState("London")
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const fetchWeather = async (cityName: string) => {
    setLoading(true)
    setError("")
    try {
      // Geocode the city name to get coordinates
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          cityName,
        )}&count=1&language=en&format=json`,
      )
      const geoData = await geoResponse.json()

      if (!geoData.results || geoData.results.length === 0) {
        setError("City not found. Please try another search.")
        setLoading(false)
        return
      }

      const { latitude, longitude } = geoData.results[0]

      // Get weather data
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,visibility&timezone=auto`,
      )
      const weatherData = await weatherResponse.json()
      const current = weatherData.current

      // Map weather codes to conditions
      const weatherConditions: Record<number, string> = {
        0: "Clear sky",
        1: "Mainly clear",
        2: "Partly cloudy",
        3: "Overcast",
        45: "Foggy",
        48: "Depositing rime fog",
        51: "Light drizzle",
        53: "Moderate drizzle",
        55: "Dense drizzle",
        61: "Slight rain",
        63: "Moderate rain",
        65: "Heavy rain",
        71: "Slight snow",
        73: "Moderate snow",
        75: "Heavy snow",
        80: "Slight rain showers",
        81: "Moderate rain showers",
        82: "Violent rain showers",
        85: "Slight snow showers",
        86: "Heavy snow showers",
        95: "Thunderstorm",
        96: "Thunderstorm with hail",
        99: "Thunderstorm with heavy hail",
      }

      const iconMap: Record<string, string> = {
        "Clear sky": "☀️",
        "Mainly clear": "🌤️",
        "Partly cloudy": "⛅",
        Overcast: "☁️",
        Foggy: "🌫️",
        "Light drizzle": "🌦️",
        "Moderate drizzle": "🌧️",
        "Dense drizzle": "🌧️",
        "Slight rain": "🌧️",
        "Moderate rain": "🌧️",
        "Heavy rain": "⛈️",
        "Slight snow": "❄️",
        "Moderate snow": "❄️",
        "Heavy snow": "❄️",
        Thunderstorm: "⛈️",
        "Thunderstorm with hail": "⛈️",
      }

      const condition = weatherConditions[current.weather_code] || "Unknown"
      const icon = iconMap[condition] || "🌡️"

      setWeather({
        temperature: Math.round(current.temperature_2m),
        condition,
        feelsLike: Math.round(current.apparent_temperature),
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m),
        visibility: Math.round(current.visibility / 1000),
        icon,
      })
    } catch (err) {
      setError("Failed to fetch weather data. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather(city)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (city.trim()) {
      fetchWeather(city)
    }
  }

  return (
    <div className="p-6 sm:p-8">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="flex-1 px-4 py-3 rounded-lg bg-slate-700 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">{error}</div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <Loader className="w-8 h-8 text-cyan-400 animate-spin" />
        </div>
      )}

      {/* Weather Display */}
      {weather && !loading && (
        <div className="space-y-6">
          {/* Main Weather Card */}
          <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-xl p-6 sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-300 text-sm mb-2">{city}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl sm:text-7xl font-bold text-white">{weather.temperature}°</span>
                  <span className="text-4xl">{weather.icon}</span>
                </div>
                <p className="text-slate-400 mt-2">{weather.condition}</p>
                <p className="text-slate-500 text-sm mt-1">Feels like {weather.feelsLike}°</p>
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <Droplets className="w-4 h-4" />
                <span className="text-xs">Humidity</span>
              </div>
              <p className="text-2xl font-bold text-cyan-400">{weather.humidity}%</p>
            </div>
            <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <Wind className="w-4 h-4" />
                <span className="text-xs">Wind Speed</span>
              </div>
              <p className="text-2xl font-bold text-blue-400">{weather.windSpeed} km/h</p>
            </div>
            <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <Eye className="w-4 h-4" />
                <span className="text-xs">Visibility</span>
              </div>
              <p className="text-2xl font-bold text-purple-400">{weather.visibility} km</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
