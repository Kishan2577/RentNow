"use client"

import { useState } from "react"
import { Heart, Star, MapPin, Shield, Users, Clock, ArrowLeft } from "lucide-react"
import ImageGallery from "./ImageGallery"
import BookingCard from "./BookingCard"
import ReviewsSection from "./ReviewsSection"
import ItemSpecs from "./ItemSpecs"
import HostInfo from "./HostInfo"

// const mockItem = {
//   id: 1,
//   name: "Professional DSLR Camera Kit",
//   price: 45,
//   images: ["/professional-camera.png", "/camera-lens.jpg", "/camera-accessories.jpg", "/camera-case.jpg"],
//   category: "Electronics",
//   rating: 4.8,
//   reviews: 124,
//   location: "New York, NY",
//   description:
//     "Complete professional camera kit perfect for photography enthusiasts and professionals. Includes camera body, multiple lenses, tripod, and carrying case. Ideal for weddings, events, and portrait photography.",
//   features: [
//     "24.2MP Full-Frame Sensor",
//     "4K Video Recording",
//     "Dual Memory Card Slots",
//     "Weather Sealed Body",
//     "In-Body Image Stabilization",
//   ],
//   specifications: {
//     Brand: "Canon",
//     Model: "EOS R5",
//     Sensor: "24.2MP Full-Frame",
//     Video: "4K at 60fps",
//     Weight: "1.2 kg",
//     "Battery Life": "320 shots",
//   },
//   availability: {
//     minRental: 1,
//     maxRental: 30,
//     availableDates: ["2024-01-15", "2024-01-16", "2024-01-17"],
//   },
//   host: {
//     name: "John Photography",
//     avatar: "/host-avatar.jpg",
//     rating: 4.9,
//     reviews: 89,
//     responseTime: "within 1 hour",
//     joinedDate: "2020",
//   },
//   policies: {
//     cancellation: "Free cancellation up to 24 hours before rental",
//     damage: "Security deposit required",
//     pickup: "Pickup available or delivery for $15",
//   },
// }

export default function ItemDetailPage({ item }) {
  console.log("HERE 1",item);
  
  console.log("IMAGES 1",item.images[0]);
  
  const [selectedImage, setSelectedImage] = useState(0)
  const [isFavorited, setIsFavorited] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-gray-900">
      {/* <Header /> */}

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        {/* <button onClick={onBack} className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to search
        </button> */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2">
            <ImageGallery images={item.images} selectedImage={selectedImage} onImageSelect={setSelectedImage} />

            {/* Item Info */}
            <div className="mt-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{item.name}</h1>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                      <span className="text-white font-medium">{item.rating}</span>
                      <span className="ml-1">({item.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {item.location}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                >
                  <Heart className={`w-6 h-6 ${isFavorited ? "text-red-500 fill-current" : "text-gray-400"}`} />
                </button>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-700 mb-6">
                <nav className="flex space-x-8">
                  {["overview", "specifications", "reviews"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-3 px-1 border-b-2 font-medium text-sm capitalize transition-colors ${
                        activeTab === tab
                          ? "border-orange-500 text-orange-500"
                          : "border-transparent text-gray-400 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Description</h3>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">What's Included</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {item.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-300">
                          <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-gray-800 rounded-lg">
                    <div className="flex items-center">
                      <Shield className="w-6 h-6 text-orange-500 mr-3" />
                      <div>
                        <p className="text-white font-medium">Protected</p>
                        <p className="text-gray-400 text-sm">Damage coverage</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-6 h-6 text-orange-500 mr-3" />
                      <div>
                        <p className="text-white font-medium">Flexible</p>
                        <p className="text-gray-400 text-sm">Easy cancellation</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Users className="w-6 h-6 text-orange-500 mr-3" />
                      <div>
                        <p className="text-white font-medium">Trusted Host</p>
                        <p className="text-gray-400 text-sm">Verified owner</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "specifications" && <ItemSpecs specifications={item.specifications} />}

              {activeTab === "reviews" && <ReviewsSection rating={item.rating} reviewCount={item.reviews} />}
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <BookingCard item={item} />
              <HostInfo host={item.host} />
            </div>
          </div>
        </div>

        {/* Related Items */}
        {/* <div className="mt-16">
          <RelatedItems category={mockItem.category} currentItemId={mockItem.id} />
        </div> */}
      </div>
    </div>
  )
}
