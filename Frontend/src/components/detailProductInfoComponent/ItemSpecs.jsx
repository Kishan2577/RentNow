export default function ItemSpecs({ specifications }) {
  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-white mb-4">Specifications</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(specifications).map(([key, value]) => (
          <div key={key} className="flex justify-between py-3 border-b border-gray-700">
            <span className="text-gray-400 font-medium">{key}</span>
            <span className="text-white">{value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
