import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepperProps {
  steps: string[];
  currentStep: number; // 0-indexed
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <ol className="mb-6 flex items-center gap-2">
      {steps.map((label, index) => {
        const isComplete = index < currentStep;
        const isActive = index === currentStep;
        return (
          <li key={label} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300",
                isComplete && "bg-brand-teal text-brand-navy",
                isActive && "scale-110 bg-brand-blue text-white shadow-[0_0_0_4px_rgb(0_136_206/0.15)]",
                !isComplete && !isActive && "bg-muted text-muted-foreground"
              )}
            >
              {isComplete ? <Check className="h-4 w-4" /> : index + 1}
            </div>
            <span
              className={cn(
                "hidden whitespace-nowrap text-xs font-medium transition-colors sm:inline",
                isActive ? "font-semibold text-brand-navy" : "text-muted-foreground"
              )}
            >
              {label}
            </span>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "h-0.5 flex-1 rounded-full transition-colors duration-300",
                  isComplete ? "bg-brand-teal" : "bg-muted"
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
