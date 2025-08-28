import { cn } from "@/lib/utils";

interface MobileContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function MobileContainer({ children, className }: MobileContainerProps) {
  return (
    <div className={cn("mobile-container bg-gradient-to-br from-background to-secondary", className)}>
      {children}
    </div>
  );
}
