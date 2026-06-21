interface ChevronLeftIconProps {
  className?: string;
}

export const ChevronLeftIcon = ({ className = "w-4 h-4" }: ChevronLeftIconProps) => {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
};
