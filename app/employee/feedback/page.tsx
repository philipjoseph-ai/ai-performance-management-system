export default function FeedbackPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Continuous Feedback
      </h1>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Employee Name
          </label>

          <input
            className="w-full border rounded-lg p-3"
            placeholder="Enter employee name"
          />
        </div>

        <div className="mb-5">
          <label className="block mb-2 font-medium">
            Feedback
          </label>

          <textarea
            rows={6}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl">
          Submit Feedback
        </button>
      </div>
    </div>
  )
}