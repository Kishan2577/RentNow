"use client"

import { Heart, Star, MapPin } from "lucide-react"
import { useState } from "react"
import ProductDetail from "../../pages/ProductDetail"
import { useNavigate } from "react-router-dom"

export default function ItemCard({ item }) {
  const [isFavorited, setIsFavorited] = useState(false)
  const navigate = useNavigate();
  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={item.images[0] || "/placeholder.svg"}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={() => setIsFavorited(!isFavorited)}
          className="absolute top-3 right-3 p-2 bg-black/20 backdrop-blur-sm rounded-full hover:bg-black/40 transition-colors"
        >
          <Heart className={`w-5 h-5 ${isFavorited ? "text-red-500 fill-current" : "text-white"}`} />
        </button>
        <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-full text-sm font-medium">
          ${item.price}/day
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">{item.name}</h3>

        <div className="flex items-center space-x-1 mb-2">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span className="text-sm font-medium text-white">{item.rating}</span>
          <span className="text-sm text-gray-400">({item.reviews} reviews)</span>
        </div>

        <div className="flex items-center text-sm text-gray-400 mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          {item.location}
        </div>

        <button className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors font-medium"
        onClick={()=>{
          console.log("HERE BUTON CLICKED",item.name);
          
          navigate("/productDetail", { state: item });
        }}>
          Rent Now
        </button>
      </div>
    </div>
  )
}
