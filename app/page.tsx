"use client"

import { useState } from "react"
import Weather from "@/components/weather"
import CurrencyConverter from "@/components/currency-converter"
import QuoteGenerator from "@/components/quote-generator"
import { Cloud, DollarSign, Lightbulb } from "lucide-react"

type TabType = "weather" | "currency" | "quote"

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("weather")

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">IH</span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">InfoHub</h1>
              <p className="text-xs sm:text-sm text-slate-400">Dashboard</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-3 mb-8">
          {[
            { id: "weather" as TabType, label: "Weather", icon: Cloud },
            { id: "currency" as TabType, label: "Currency", icon: DollarSign },
            { id: "quote" as TabType, label: "Quote", icon: Lightbulb },
          ].map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50"
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Content Area */}
        <div className="rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl overflow-hidden">
          {activeTab === "weather" && <Weather />}
          {activeTab === "currency" && <CurrencyConverter />}
          {activeTab === "quote" && <QuoteGenerator />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 backdrop-blur-sm mt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-sm text-slate-400"> </p>
        </div>
      </footer>
    </div>
  )
}
