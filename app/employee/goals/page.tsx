export default function GoalsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        My Goals
      </h1>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-xl font-semibold">
                Improve Customer Satisfaction
              </h2>
              <p className="text-gray-500">
                Target CSAT = 90%
              </p>
            </div>

            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              Update
            </button>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-green-500 h-3 rounded-full w-[75%]"></div>
          </div>

          <p className="mt-3 text-sm text-gray-500">
            Progress: 75%
          </p>
        </div>
      </div>
    </div>
  )
}