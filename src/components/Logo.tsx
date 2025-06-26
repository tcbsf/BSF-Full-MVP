import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2" y="2" width="28" height="28" rx="4" stroke="hsl(var(--accent))" strokeWidth="2.5"/>
        <text x="5.5" y="23" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="hsl(var(--accent))">B</text>
        <text x="12.5" y="23" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="hsl(var(--primary))">S</text>
        <text x="19.5" y="23" fontFamily="sans-serif" fontSize="14" fontWeight="bold" fill="hsl(var(--accent))">F</text>
      </svg>
      <div className="flex flex-col justify-center">
        <span className="font-headline text-lg font-bold leading-tight text-accent">
          Box<span className="text-primary">Score</span>
        </span>
        <span className="-mt-1 text-xs font-bold text-accent tracking-[0.15em]">
          FINANCIAL
        </span>
      </div>
    </div>
  );
};

export default Logo;
