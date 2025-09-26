import { Star, MessageCircle, Shield, Clock } from "lucide-react"

export default function HostInfo({ host }) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-semibold text-white mb-4">Meet your host</h3>

      <div className="flex items-center space-x-4 mb-4">
        <img
          src={host.avatar || "/placeholder.svg?height=60&width=60"}
          alt={host.name}
          className="w-15 h-15 rounded-full bg-gray-700"
        />
        <div>
          <h4 className="font-semibold text-white">{host.name}</h4>
          <div className="flex items-center space-x-1 text-sm">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-white">{host.rating}</span>
            <span className="text-gray-400">({host.reviews} reviews)</span>
          </div>
          <p className="text-sm text-gray-400">Host since {host.joinedDate}</p>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center text-sm text-gray-300">
          <Clock className="w-4 h-4 mr-3 text-orange-500" />
          <span>Responds {host.responseTime}</span>
        </div>
        <div className="flex items-center text-sm text-gray-300">
          <Shield className="w-4 h-4 mr-3 text-orange-500" />
          <span>Identity verified</span>
        </div>
      </div>

      <button className="w-full flex items-center justify-center space-x-2 py-3 px-4 border border-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
        <MessageCircle className="w-5 h-5" />
        <span>Contact Host</span>
      </button>
    </div>
  )
}
