interface BadgeProps {
  className: string;
  text: string;
}

export default function Badge({ className, text }: BadgeProps) {
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${className}`}>
      {text}
    </span>
  );
}