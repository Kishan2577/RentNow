"use client"

import { Star, ThumbsUp } from "lucide-react"

const mockReviews = [
  {
    id: 1,
    user: "Sarah M.",
    avatar: "/user1.jpg",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Amazing camera quality! Perfect for my wedding photography. The host was very responsive and the equipment was in excellent condition.",
    helpful: 12,
  },
  {
    id: 2,
    user: "Mike R.",
    avatar: "/user2.jpg",
    rating: 5,
    date: "1 month ago",
    comment:
      "Great experience renting this camera kit. Everything was as described and the pickup process was smooth. Highly recommend!",
    helpful: 8,
  },
  {
    id: 3,
    user: "Jennifer L.",
    avatar: "/user3.jpg",
    rating: 4,
    date: "2 months ago",
    comment:
      "Good camera setup, though the battery life could be better. Overall satisfied with the rental experience.",
    helpful: 5,
  },
]

export default function ReviewsSection({ rating, reviewCount }) {
  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="flex items-center space-x-6 p-6 bg-gray-800 rounded-lg">
        <div className="text-center">
          <div className="text-4xl font-bold text-white mb-1">{rating}</div>
          <div className="flex items-center justify-center mb-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-600"}`}
              />
            ))}
          </div>
          <div className="text-sm text-gray-400">{reviewCount} reviews</div>
        </div>

        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((stars) => (
            <div key={stars} className="flex items-center space-x-3">
              <span className="text-sm text-gray-400 w-8">{stars}</span>
              <div className="flex-1 bg-gray-700 rounded-full h-2">
                <div
                  className="bg-orange-500 h-2 rounded-full"
                  style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : 5}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-400 w-8">{stars === 5 ? 87 : stars === 4 ? 25 : 12}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Reviews */}
      <div className="space-y-6">
        {mockReviews.map((review) => (
          <div key={review.id} className="border-b border-gray-700 pb-6">
            <div className="flex items-start space-x-4">
              <img
                src={review.avatar || "/placeholder.svg?height=40&width=40"}
                alt={review.user}
                className="w-10 h-10 rounded-full bg-gray-700"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="font-medium text-white">{review.user}</h4>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-600"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-400">{review.date}</span>
                </div>
                <p className="text-gray-300 mb-3 leading-relaxed">{review.comment}</p>
                <button className="flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors">
                  <ThumbsUp className="w-4 h-4" />
                  <span>Helpful ({review.helpful})</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <button className="w-full py-3 px-4 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition-colors">
        Show all {reviewCount} reviews
      </button>
    </div>
  )
}
