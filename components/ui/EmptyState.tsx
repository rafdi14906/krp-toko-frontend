import { FiInfo } from "react-icons/fi";

interface EmptyStateProps {
  title: string;
  description: string;
}

export default function EmptyState({ title, description } : EmptyStateProps) {
  return (
    <div className="bg-gray-800 rounded-lg p-8 text-center">
      <FiInfo className="mx-auto text-4xl text-gray-500 mb-4" />
      <h3 className="text-xl font-medium mb-2">{title}</h3>
      <p className="text-gray-400">
        {description}
      </p>
    </div>
  )
}