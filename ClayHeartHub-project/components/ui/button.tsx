import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Adapted from the shadcn-compatible Button in the 21st.dev handoff: pill, DM Sans 600, clay/ink/ivory variants. */
const buttonVariants = cva(
  "group/btn inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-semibold transition-[background-color,color,border-color,transform] duration-300 ease-cine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] motion-reduce:active:scale-100",
  { variants: {
      variant: {
        default: "bg-clay text-ink hover:bg-clay-hover",
        ink: "bg-ink text-ivory hover:bg-ink-700",
        outline: "border border-white/30 bg-transparent text-ivory hover:bg-white/10",
        outlineDark: "border border-ink/25 bg-transparent text-ink hover:bg-ink hover:text-ivory",
      },
      size: { default: "h-12 px-7 text-[0.95rem]", sm: "h-10 px-5 text-sm", lg: "h-14 px-9 text-base" },
    },
    defaultVariants: { variant: "default", size: "default" } },
);
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = "Button";
export { Button, buttonVariants };
