type SectionHeaderProps = {
  id: string;
  title: string;
  highlight: string;
  className?: string;
  highlightClassName?: string;
  multiline?: boolean;
};

export default function SectionHeader({
  id,
  title,
  highlight,
  className = "",
  highlightClassName = "text-primary",
  multiline = false,
}: SectionHeaderProps) {
  return (
    <h2 id={id} className={`text-2xl font-bold leading-[1.05] tracking-tight md:text-3xl lg:text-5xl ${className}`}>
      {title}{" "}
      <span className={`italic ${multiline ? "mt-1 block" : ""} ${highlightClassName}`}>
        {highlight}
      </span>
    </h2>
  );
}
