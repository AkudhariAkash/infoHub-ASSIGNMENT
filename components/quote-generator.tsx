"use client"

import { useState, useEffect } from "react"
import { Loader, Copy, Check } from "lucide-react"

interface Quote {
  content: string
  author: string
}

export default function QuoteGenerator() {
  const [quote, setQuote] = useState<Quote | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)

  const fetchQuote = async (retries = 3) => {
    setLoading(true)
    setError("")
    try {
      // Using multiple quote sources for better reliability
      const quoteApis = ["https://api.api-ninjas.com/v1/quotes", "https://zenquotes.io/api/random"]

      let response: Response | null = null
      let data: any = null

      for (const apiUrl of quoteApis) {
        try {
          response = await fetch(apiUrl)
          if (!response.ok) throw new Error(`API returned ${response.status}`)

          data = await response.json()

          // Handle different API response formats
          if (Array.isArray(data) && data.length > 0) {
            const quoteData = data[0]
            setQuote({
              content: quoteData.quote || quoteData.content || "",
              author: (quoteData.author || quoteData.a || "Unknown Author").replace(/[,]/g, "").trim(),
            })
            return
          } else if (data.quote || data.content) {
            setQuote({
              content: data.quote || data.content || "",
              author: (data.author || data.a || "Unknown Author").replace(/[,]/g, "").trim(),
            })
            return
          }
        } catch (apiErr) {
          console.log(`[v0] ${apiUrl} failed, trying next...`)
          continue
        }
      }

      // Fallback quotes if all APIs fail
      const fallbackQuotes = [
        { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
        { content: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
        { content: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
        {
          content: "The future belongs to those who believe in the beauty of their dreams.",
          author: "Eleanor Roosevelt",
        },
        { content: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
        { content: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
        { content: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
      ]

      const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)]
      setQuote(randomQuote)
    } catch (err) {
      setError("Failed to fetch quote. Please try again.")
      console.error("[v0] Quote fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuote()
  }, [])

  const handleCopy = () => {
    if (quote) {
      const text = `"${quote.content}" — ${quote.author}`
      navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="p-6 sm:p-8">
      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">{error}</div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader className="w-8 h-8 text-cyan-400 animate-spin" />
        </div>
      ) : quote ? (
        <div className="space-y-6">
          {/* Quote Card */}
          <div className="bg-gradient-to-br from-purple-500/20 via-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-xl p-6 sm:p-8 min-h-64 flex flex-col justify-between">
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-white leading-relaxed mb-6">"{quote.content}"</p>
              <p className="text-lg text-slate-300">— {quote.author}</p>
            </div>

            {/* Stats */}
            <div className="flex gap-4 pt-6 border-t border-cyan-500/20">
              <div>
                <p className="text-xs text-slate-400">Word Count</p>
                <p className="text-lg font-bold text-cyan-400">{quote.content.split(" ").length}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Character Count</p>
                <p className="text-lg font-bold text-blue-400">{quote.content.length}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleCopy}
              className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 text-white rounded-lg hover:bg-slate-600 transition-all flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Quote
                </>
              )}
            </button>
            <button
              onClick={() => fetchQuote()}
              disabled={loading}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50 font-medium"
            >
              Get New Quote
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
