import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
}

const sizeMap = {
  sm: "h-4 w-4 border-2",
  md: "h-8 w-8 border-2",
  lg: "h-12 w-12 border-3",
};

export function LoadingSpinner({
  className,
  size = "md",
  label,
}: LoadingSpinnerProps) {
  return (
    <div
      aria-label={label ?? "Loading"}
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        className,
      )}
    >
      <div
        className={cn(
          "animate-spin rounded-full border-primary border-t-transparent",
          sizeMap[size],
        )}
      />
      {label && (
        <p className="text-sm text-muted-foreground font-body">{label}</p>
      )}
    </div>
  );
}

export function PageLoader({ label }: { label?: string }) {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-2">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-8 w-8 text-primary"
            aria-hidden="true"
          >
            <path
              d="M12 2C7 2 4 6 4 10c0 3 1.5 5 3 6.5L12 22l5-5.5C18.5 15 20 13 20 10c0-4-3-8-8-8z"
              fill="currentColor"
              opacity="0.3"
            />
            <path
              d="M9 10c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3z"
              fill="currentColor"
            />
          </svg>
          <span className="font-display text-xl font-semibold text-foreground">
            FarmWise
          </span>
        </div>
        <LoadingSpinner size="lg" label={label} />
      </div>
    </div>
  );
}
