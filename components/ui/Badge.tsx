type BadgeVariant = "success" | "danger" | "info" | "neutral";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  danger: "bg-red-50 text-red-700 border-red-200",
  info: "bg-pink-50 text-pink-700 border-pink-200",
  neutral: "bg-gray-50 text-gray-600 border-gray-200",
};

export default function Badge({ variant = "neutral", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full border ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
