
export default function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-[clamp(20rem,90vw,1366px)] max-w-full ${className ?? ""}`}>
      {children}
    </div>
  );
}
