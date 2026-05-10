export function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background Circle */}
      <circle cx="50" cy="50" r="48" fill="#16a34a" />
      
      {/* Waste Bin */}
      <path
        d="M35 40 L65 40 L62 75 C62 77 60 79 58 79 L42 79 C40 79 38 77 38 75 Z"
        fill="white"
        opacity="0.9"
      />
      
      {/* Bin Lid */}
      <rect x="32" y="35" width="36" height="6" rx="2" fill="white" />
      
      {/* Recycling Arrows */}
      <path
        d="M50 25 L55 30 L52 30 L52 35 L48 35 L48 30 L45 30 Z"
        fill="#84cc16"
      />
      
      {/* Smart indicator dots */}
      <circle cx="45" cy="55" r="2.5" fill="#84cc16" />
      <circle cx="50" cy="60" r="2.5" fill="#84cc16" />
      <circle cx="55" cy="55" r="2.5" fill="#84cc16" />
      
      {/* Border */}
      <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="2" fill="none" opacity="0.3" />
    </svg>
  );
}
