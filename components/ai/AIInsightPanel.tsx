export default function AIInsightPanel() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">
        AI Talent Insights
      </h2>

      <div className="space-y-4">
        <div className="bg-white/10 p-4 rounded-xl">
          <p className="font-semibold">
            Promotion Recommendation
          </p>
          <p className="text-sm mt-2">
            5 employees show strong leadership potential.
          </p>
        </div>

        <div className="bg-white/10 p-4 rounded-xl">
          <p className="font-semibold">
            Performance Risk
          </p>
          <p className="text-sm mt-2">
            2 employees require additional coaching.
          </p>
        </div>
      </div>
    </div>
  )
}