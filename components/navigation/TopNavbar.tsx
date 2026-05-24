import { Bell, Search } from 'lucide-react'

export default function TopNavbar() {
  return (
    <div className="bg-white shadow-sm p-4 flex justify-between items-center rounded-xl mb-6">
      <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-lg w-96">
        <Search size={18} />
        <input
          placeholder="Search"
          className="bg-transparent outline-none w-full"
        />
      </div>

      <div className="flex items-center gap-4">
        <Bell />

        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-blue-500"></div>
          <div>
            <p className="font-medium">Joseph Philip</p>
            <p className="text-sm text-gray-500">Manager</p>
          </div>
        </div>
      </div>
    </div>
  )
}