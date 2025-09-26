"use client"
import { Link } from "react-router-dom";
import { useState } from "react"
import { ShoppingBag, User, Bell, Menu, X } from "lucide-react"

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="relative z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 px-6 py-4 shadow-2xl">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-xl">RentNow</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="" className="text-white hover:text-orange-400 transition-colors duration-300">
                Home
              </Link>
              <Link to="/products" className="text-white hover:text-orange-400 transition-colors duration-300">
                Products
              </Link>
              <Link to="/dashboard" className="text-white hover:text-orange-400 transition-colors duration-300">
                Dashboard
              </Link>
              <Link to="/rentItem" className="text-white hover:text-orange-400 transition-colors duration-300">
                Rent Your product
              </Link>
              <Link to="/about" className="text-white hover:text-orange-400 transition-colors duration-300">
                About
              </Link>
              <Link to="/login" className="text-white hover:text-orange-400 transition-colors duration-300">
                Login
              </Link>
              
            </div>

            {/* Right side */}
            <div className="hidden md:flex items-center space-x-4">
              <div className="relative">
                <Bell className="w-6 h-6 text-white hover:text-orange-400 cursor-pointer transition-colors duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <div className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity duration-300">
                <User className="w-6 h-6 text-white" />
                <span className="text-white">Sign In</span>
              </div>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-white/20">
              <div className="flex flex-col space-y-4">
                <Link to="" className="text-white hover:text-orange-400 transition-colors duration-300">
                Home
              </Link>
              <Link to="/products" className="text-white hover:text-orange-400 transition-colors duration-300">
                Products
              </Link>
              <Link to="/rentItem" className="text-white hover:text-orange-400 transition-colors duration-300">
                Rent Your product
              </Link>
              <Link to="/dashboard" className="text-white hover:text-orange-400 transition-colors duration-300">
                Dashboard
              </Link>
              <Link to="/about" className="text-white hover:text-orange-400 transition-colors duration-300">
                About
              </Link>
              <Link to="/login" className="text-white hover:text-orange-400 transition-colors duration-300">
                Login
              </Link>
              
                <div className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity duration-300">
                  <User className="w-6 h-6 text-white" />
                  <span className="text-white">Sign In</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
