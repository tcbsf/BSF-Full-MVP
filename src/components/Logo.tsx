import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M12 2L2 7V13.5C2 17.64 6.24 21.5 12 22C17.76 21.5 22 17.64 22 13.5V7L12 2Z"
          fill="currentColor"
        />
        <path
          d="M12 17V15M12 12H10.5C9.67 12 9 11.33 9 10.5C9 9.67 9.67 9 10.5 9H12M12 12H13.5C14.33 12 15 11.33 15 10.5C15 9.67 14.33 9 13.5 9H12M12 12V7M12 12V15M12 15H10M12 15H14"
          stroke="hsl(var(--primary-foreground))"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-headline text-xl font-bold text-foreground">
        Tax MVP
      </span>
    </div>
  );
};

export default Logo;
