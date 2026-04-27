import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all px-6 py-3 text-base disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-md hover:bg-primary/90",
  ghost: "text-primary hover:bg-black/[0.04]",
};

function joinClasses(...parts: Array<string | undefined | false>) {
  return parts.filter(Boolean).join(" ");
}

type AnchorProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: ReactNode;
};

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: undefined;
  variant?: Variant;
  children: ReactNode;
};

export type ButtonComponentProps = AnchorProps | ButtonProps;

export function Button(props: ButtonComponentProps) {
  const { variant = "primary", className, children, ...rest } = props;
  const classes = joinClasses(base, variants[variant], className);

  if ("href" in props && props.href !== undefined) {
    const { href, external, ...anchorRest } = rest as AnchorProps;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorRest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonProps)}>
      {children}
    </button>
  );
}
