'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  {
    name: 'Outstanding',
    employees: 12,
  },
  {
    name: 'Exceeds',
    employees: 45,
  },
  {
    name: 'Meets',
    employees: 120,
  },
  {
    name: 'Needs Improvement',
    employees: 15,
  },
]

export default function PerformanceChart() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm h-[400px]">
      <h2 className="text-xl font-semibold mb-5">
        Performance Distribution
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="employees" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}