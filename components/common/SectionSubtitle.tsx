export default function SectionSubtitle({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return (
    <span className={`section-subtitle ${className}`}>
      {children}
    </span>
  );
}
