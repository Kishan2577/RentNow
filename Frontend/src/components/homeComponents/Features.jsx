import { Truck, Shield, Store } from "lucide-react"

const Features = () => {
  const features = [
    {
      icon: Truck,
      title: "Fast Shipping",
      description: "Quick delivery worldwide",
    },
    {
      icon: Shield,
      title: "Secured",
      description: "100% secure payments",
    },
    {
      icon: Store,
      title: "15,000 Stores",
      description: "Global marketplace",
    },
  ]

  return (
    <section className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
              <div className="backdrop-blur-xl bg-white/10 rounded-2xl border border-white/20 p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 hover:bg-white/15 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
