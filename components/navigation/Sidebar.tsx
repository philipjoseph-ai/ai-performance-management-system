'use client'

import Link from 'next/link'
import {
  LayoutDashboard,
  Goal,
  MessageSquare,
  ClipboardCheck,
  Users,
  Brain,
  Settings,
} from 'lucide-react'

const menu = [
  {
    label: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    label: 'Goals',
    href: '/employee/goals',
    icon: Goal,
  },
  {
    label: 'Feedback',
    href: '/employee/feedback',
    icon: MessageSquare,
  },
  {
    label: 'Reviews',
    href: '/manager/reviews',
    icon: ClipboardCheck,
  },
  {
    label: 'Calibration',
    href: '/manager/calibration',
    icon: Users,
  },
  {
    label: 'AI Insights',
    href: '/hr/analytics',
    icon: Brain,
  },
  {
    label: 'Admin',
    href: '/admin',
    icon: Settings,
  },
]

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white fixed left-0 top-0 p-5">
      <h1 className="text-2xl font-bold mb-10">
        AI Performance
      </h1>

      <div className="space-y-3">
        {menu.map((item) => {
          const Icon = item.icon

          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition"
            >
              <Icon size={18} />
              {item.label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}