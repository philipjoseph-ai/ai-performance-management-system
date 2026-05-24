interface Props {
  title: string
  value: string
  subtitle: string
}

export default function DashboardCard({
  title,
  value,
  subtitle,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h3 className="text-gray-500 text-sm mb-2">
        {title}
      </h3>

      <p className="text-3xl font-bold mb-2">
        {value}
      </p>

      <p className="text-sm text-green-600">
        {subtitle}
      </p>
    </div>
  )
}