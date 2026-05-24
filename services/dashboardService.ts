import { dashboardMetrics } from '@/mock-data/dashboard'

export async function getDashboardMetrics() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(dashboardMetrics)
    }, 500)
  })
}