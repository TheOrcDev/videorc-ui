"use client";

import type { ComponentProps, CSSProperties } from "react";

import { cn } from "@/lib/utils";

const LEADING = 1.45;

export type PrompterProps = Omit<ComponentProps<"div">, "children"> & {
  /** Plain text; every line is a paragraph. */
  text: string;
  /** How far the text moved up, in px. The screen owns the clock. */
  offset?: number;
  textSize?: number;
};

/**
 * A script that moves up past a fixed reading line, read-only. What was read
 * is dim. The desktop app plays Notes with the GPUI twin; this is its React
 * flavour.
 */
export const Prompter = ({
  text,
  offset = 0,
  textSize = 32,
  className,
  style,
  ...props
}: PrompterProps) => (
  <div
    className={cn(
      "relative size-full overflow-hidden text-(length:--prompter-size) leading-(--prompter-line)",
      className
    )}
    data-slot="prompter"
    style={
      {
        "--prompter-line": `${textSize * LEADING}px`,
        "--prompter-offset": `${-Math.max(0, offset)}px`,
        "--prompter-size": `${textSize}px`,
        ...style,
      } as CSSProperties
    }
    {...props}
  >
    <div
      className="text-foreground absolute inset-x-7 top-[30%] translate-y-(--prompter-offset) whitespace-pre-wrap"
      dir="auto"
    >
      {text}
    </div>
    <div
      aria-hidden
      className="bg-background/60 pointer-events-none absolute inset-x-0 top-0 h-[30%]"
    />
    {["left-[7px]", "right-[7px] -scale-x-100"].map((side) => (
      <svg
        aria-hidden
        className={cn(
          "text-muted-foreground pointer-events-none absolute top-[30%] size-3.5 translate-y-[calc((var(--prompter-line)-100%)/2)]",
          side
        )}
        fill="currentColor"
        key={side}
        viewBox="0 0 14 14"
      >
        <path d="M3 1.5v11L12 7z" />
      </svg>
    ))}
  </div>
);
