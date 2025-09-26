"use client"

import { use, useContext, useEffect, useState } from "react"
import { Calendar, Heart, Star, MapPin, MessageCircle, Settings, Package, History, User, Bell } from "lucide-react"
import { UserContext } from "../../contextApi/UserContext"

export default function RenterDashboard() {
  const [activeTab, setActiveTab] = useState("current")
  const {userData,setUserData} = useContext(UserContext);
  const [allData,setAllData] = useState();

  useEffect(()=>{

    const fetchallrentalproducts = async ()=>{

      try{

        const allproducts = await fetch("http://localhost:4000/api/v1/getRentalProductById",
          {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
          },
          body : JSON.stringify({"host_id" : userData.user.id}),
          }
        )

        const data = await allproducts.json();
        console.log(data.data);
        setAllData(data);
        
        
      }
      catch(error)
      {
        console.log(error);
      }
    }


    if (userData?.user?.id) fetchallrentalproducts();

  },[userData?.user?.id]);
  const currentRentals = allData?.data || [];

  const rentalHistory = [
    {
      id: 3,
      name: "MacBook Pro 16-inch",
      image: "/modern-laptop-workspace.png",
      host: "Mike Wilson",
      startDate: "2024-01-01",
      endDate: "2024-01-07",
      totalPrice: 420,
      status: "completed",
      rating: 5,
      location: "Chicago, IL",
    },
    {
      id: 4,
      name: "Sony A7III Camera",
      image: "/vintage-camera-still-life.png",
      host: "Emma Davis",
      startDate: "2023-12-20",
      endDate: "2023-12-25",
      totalPrice: 200,
      status: "completed",
      rating: 4,
      location: "Miami, FL",
    },
  ]

  const favoriteItems = [
    {
      id: 5,
      name: "Tesla Model 3",
      image: "/electric-car-showroom.png",
      price: 89,
      rating: 4.8,
      reviews: 124,
      location: "San Francisco, CA",
    },
    {
      id: 6,
      name: "GoPro Hero 12",
      image: "/gopro.jpg",
      price: 25,
      rating: 4.9,
      reviews: 89,
      location: "Seattle, WA",
    },
  ]

  const tabs = [
    { id: "current", label: "Current Rentals", icon: Package },
    { id: "history", label: "Rental History", icon: History },
    { id: "favorites", label: "Favorites", icon: Heart },
    { id: "messages", label: "Messages", icon: MessageCircle },
    { id: "profile", label: "Profile", icon: User },
  ]

  const renderCurrentRentals = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Current Rentals</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>2 active rentals</span>
        </div>
      </div>

      <div className="grid gap-6">
        {currentRentals.map((rental) => (
          <div key={rental._id} className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-48 h-48 rounded-lg overflow-hidden">
                <img
                  src={rental.images[0] || "/placeholder.svg"}
                  alt={rental.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{rental.name}</h3>
                    <div className="flex items-center text-gray-400 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      {rental.location}
                    </div>
                    <p className="text-gray-400">Host: {rental.host.name}</p>
                  </div>
                  {/* <div
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      rental.status === "active" ? "bg-green-500/20 text-green-400" : "bg-orange-500/20 text-orange-400"
                    }`}
                  >
                    {rental.status === "active" ? "Active" : "Upcoming"}
                  </div> */}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400">Start Date</div>
                    <div className="text-white font-medium">{rental.availability.startDate}</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400">End Date</div>
                    <div className="text-white font-medium">{rental.availability.endDate}</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400">Total Price</div>
                    <div className="text-orange-500 font-bold">${rental.price}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button className="flex items-center space-x-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>Contact Host</span>
                  </button>
                  <button className="flex items-center space-x-2 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors">
                    <Calendar className="w-4 h-4" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderRentalHistory = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Rental History</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <History className="w-4 h-4" />
          <span>{rentalHistory.length} completed rentals</span>
        </div>
      </div>

      <div className="grid gap-6">
        {rentalHistory.map((rental) => (
          <div key={rental.id} className="bg-gray-800 rounded-lg border border-gray-700 p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-48 h-48 rounded-lg overflow-hidden">
                <img
                  src={rental.image || "/placeholder.svg"}
                  alt={rental.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{rental.name}</h3>
                    <div className="flex items-center text-gray-400 mb-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      {rental.location}
                    </div>
                    <p className="text-gray-400">Host: {rental.host}</p>
                  </div>
                  <div className="px-3 py-1 rounded-full text-sm font-medium bg-green-500/20 text-green-400">
                    Completed
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="bg-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400">Duration</div>
                    <div className="text-white font-medium">
                      {rental.startDate} - {rental.endDate}
                    </div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400">Total Paid</div>
                    <div className="text-orange-500 font-bold">${rental.totalPrice}</div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3">
                    <div className="text-sm text-gray-400">Your Rating</div>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < rental.rating ? "text-yellow-400 fill-current" : "text-gray-600"}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="bg-gray-700 rounded-lg p-3">
                    <button className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors text-sm">
                      Rent Again
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderFavorites = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Favorite Items</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-400">
          <Heart className="w-4 h-4" />
          <span>{favoriteItems.length} saved items</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favoriteItems.map((item) => (
          <div
            key={item.id}
            className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <button className="absolute top-3 right-3 p-2 bg-black/20 backdrop-blur-sm rounded-full hover:bg-black/40 transition-colors">
                <Heart className="w-5 h-5 text-red-500 fill-current" />
              </button>
              <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded-full text-sm font-medium">
                ${item.price}/day
              </div>
            </div>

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

              <button className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors font-medium">
                Rent Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderMessages = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Messages</h2>
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-8 text-center">
        <MessageCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">No Messages Yet</h3>
        <p className="text-gray-400">Your conversations with hosts will appear here</p>
      </div>
    </div>
  )

  const renderProfile = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Profile Settings</h2>
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <div className="flex items-center space-x-6 mb-6">
          <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Alex Johnson</h3>
            <p className="text-gray-400">Member since January 2024</p>
            <div className="flex items-center mt-2">
              <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
              <span className="text-white font-medium">4.9</span>
              <span className="text-gray-400 ml-1">(12 reviews)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
            <input
              type="email"
              value="alex.johnson@email.com"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              readOnly
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Phone</label>
            <input
              type="tel"
              value="+1 (555) 123-4567"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-400 mb-2">Location</label>
            <input
              type="text"
              value="New York, NY"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case "current":
        return renderCurrentRentals()
      case "history":
        return renderRentalHistory()
      case "favorites":
        return renderFavorites()
      case "messages":
        return renderMessages()
      case "profile":
        return renderProfile()
      default:
        return renderCurrentRentals()
    }
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">My Dashboard</h1>
              <p className="text-gray-400 mt-1">Manage your rentals and account</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-orange-500 transition-colors">
                <Bell className="w-6 h-6" />
              </button>
              <button className="p-2 text-gray-400 hover:text-orange-500 transition-colors">
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64">
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? "bg-orange-500 text-white"
                          : "text-gray-400 hover:text-white hover:bg-gray-700"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </nav>
            </div>

            {/* Quick Stats */}
            <div className="mt-6 bg-gray-800 rounded-lg border border-gray-700 p-4">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Active Rentals</span>
                  <span className="text-orange-500 font-semibold">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Total Spent</span>
                  <span className="text-white font-semibold">$1,050</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Saved Items</span>
                  <span className="text-white font-semibold">{favoriteItems.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Member Since</span>
                  <span className="text-white font-semibold">Jan 2024</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">{renderContent()}</div>
        </div>
      </div>
    </div>
  )
}
