import Sidebar from '@/components/navigation/Sidebar'
import TopNavbar from '@/components/navigation/TopNavbar'
import DashboardCard from '@/components/dashboard/DashboardCard'
import PerformanceChart from '@/components/analytics/PerformanceChart'
import AIInsightPanel from '@/components/ai/AIInsightPanel'

const metrics = [
  {
    title: 'Goals Completed',
    value: '75%',
    subtitle: 'Quarterly progress improving',
  },
  {
    title: 'Feedback Score',
    value: '4.8',
    subtitle: 'Strong collaboration trends',
  },
  {
    title: 'Pending Reviews',
    value: '3',
    subtitle: 'Due this week',
  },
  {
    title: 'Promotion Readiness',
    value: 'High',
    subtitle: 'AI confidence score 82%',
  },
]

export default function HomePage() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full p-8">
        <TopNavbar />

        <div className="grid grid-cols-4 gap-6 mb-6">
          {metrics.map((metric) => (
            <DashboardCard
              key={metric.title}
              title={metric.title}
              value={metric.value}
              subtitle={metric.subtitle}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <PerformanceChart />
          </div>

          <div>
            <AIInsightPanel />
          </div>
        </div>
      </div>
    </div>
  )
}