import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/shared/lib/cn";

/**
 * The prompt's pill: "primary" is filled with the field's quiet warm interior inside a cream edge,
 * "secondary" is the edge alone.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-display font-medium tracking-[0.02em] whitespace-nowrap transition-colors hover:opacity-100 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "border-[1.5px] border-ink bg-pill text-pill-ink hover:bg-pill-hover",
        secondary:
          "border-[1.5px] border-ink/50 bg-transparent text-ink hover:border-ink hover:bg-hover",
        ghost: "border-[1.5px] border-transparent text-muted hover:text-ink",
        link: "h-auto rounded-none border-0 p-0 font-sans font-normal tracking-normal text-acc-ink hover:opacity-75",
      },
      size: {
        sm: "h-[34px] px-4 text-13",
        md: "h-[38px] px-5 text-14",
        lg: "h-[42px] px-6 text-15",
        xl: "h-11 px-7 text-15",
        icon: "size-[38px]",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0 py-0" }],
    defaultVariants: { variant: "secondary", size: "md" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (a link) with button styling. */
    asChild?: boolean;
    /** Shows a spinner and disables the button while an action runs. */
    pending?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  asChild = false,
  pending = false,
  disabled,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  if (asChild) {
    return (
      <Slot.Root className={cn(buttonVariants({ variant, size }), className)} {...props}>
        {children}
      </Slot.Root>
    );
  }
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled ?? pending}
      aria-busy={pending || undefined}
      {...props}
    >
      {pending && <LoaderCircle className="animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
