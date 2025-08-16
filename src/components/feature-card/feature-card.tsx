import { LucideIcon } from "lucide-react"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  desc: string
}

export const FeatureCard = ({ icon: Icon, title, desc }: FeatureCardProps) => {
  return (
    <div className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
      <Icon className="w-8 h-8 text-blue-600 mb-3" />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-gray-600 mt-1">{desc}</p>
    </div>
  )
}
