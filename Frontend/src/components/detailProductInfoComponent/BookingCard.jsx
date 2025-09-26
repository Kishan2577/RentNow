"use client"

import { useState } from "react"
import { Calendar, Clock, Shield } from "lucide-react"

export default function BookingCard({ item }) {
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [rentalDays, setRentalDays] = useState(1)

  const calculateTotal = () => {
    const subtotal = item.price * rentalDays
    const serviceFee = subtotal * 0.1
    const insurance = 15
    return subtotal + serviceFee + insurance
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-3xl font-bold text-white">${item.price}</span>
          <span className="text-gray-400 ml-2">per day</span>
        </div>
        <div className="flex items-center text-sm text-gray-400">
          <Calendar className="w-4 h-4 mr-1" />
          Min {item.availability.minRental} day
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {/* Date Selection */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        {/* Rental Duration */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Rental Duration</label>
          <select
            value={rentalDays}
            onChange={(e) => setRentalDays(Number(e.target.value))}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {Array.from({ length: item.availability.maxRental }, (_, i) => i + 1).map((day) => (
              <option key={day} value={day}>
                {day} {day === 1 ? "day" : "days"}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3 mb-6 p-4 bg-gray-700 rounded-lg">
        <div className="flex justify-between text-gray-300">
          <span>
            ${item.price} × {rentalDays} days
          </span>
          <span>${item.price * rentalDays}</span>
        </div>
        <div className="flex justify-between text-gray-300">
          <span>Service fee</span>
          <span>${(item.price * rentalDays * 0.1).toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-300">
          <span>Insurance</span>
          <span>$15.00</span>
        </div>
        <div className="border-t border-gray-600 pt-3">
          <div className="flex justify-between text-white font-semibold text-lg">
            <span>Total</span>
            <span>${calculateTotal().toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Book Button */}
      <button className="w-full bg-orange-500 text-white py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors font-semibold text-lg mb-4">
        Reserve Now
      </button>

      {/* Policies */}
      <div className="space-y-2 text-sm text-gray-400">
        <div className="flex items-center">
          <Shield className="w-4 h-4 mr-2 text-orange-500" />
          <span>Protected by RentGuard</span>
        </div>
        <div className="flex items-center">
          <Clock className="w-4 h-4 mr-2 text-orange-500" />
          <span>Free cancellation up to 24h</span>
        </div>
      </div>
    </div>
  )
}
