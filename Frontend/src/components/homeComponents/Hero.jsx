"use client"

import { useState } from "react"
import { Search, ArrowRight } from "lucide-react"

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <section className="relative px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main heading with animation */}
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Great Products,
            <br />
            <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              Even Cheaper Price.
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div className="animate-fade-in-up animation-delay-200">
          <p className="text-gray-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            We bring world-class design and quality with competitive pricing from community
          </p>
        </div>

        {/* Search bar */}
        <div className="animate-fade-in-up animation-delay-400">
          <div className="max-w-2xl mx-auto">
            <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 p-2 shadow-2xl">
              <div className="flex items-center">
                <div className="flex-1 flex items-center px-4">
                  <Search className="w-5 h-5 text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder="Search product by brand, category or style"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-white placeholder-gray-400 outline-none"
                  />
                </div>
                <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
                  <span>Search</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
