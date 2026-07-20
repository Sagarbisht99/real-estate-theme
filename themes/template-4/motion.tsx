"use client";

import type { ElementType, ReactNode } from "react";
import {
  RevealSlide,
  Stagger,
  StaggerItem,
  motionTheme,
} from "@/lib/motion";

export { Stagger, StaggerItem, motionTheme };

/** Template-4 signature: soft slide */
export function Reveal({
  children,
  className = "",
  delay = 0,
  from = "left",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "left" | "right";
}) {
  return (
    <RevealSlide className={className} delay={delay} from={from}>
      {children}
    </RevealSlide>
  );
}

export const FadeUp = RevealSlide;
export const WipeWrite = RevealSlide;
export const SlideFromX = RevealSlide;
export const FadeScale = RevealSlide;

function TextReveal({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  mode?: string;
  once?: boolean;
  speed?: number;
  cursor?: boolean;
  cursorClass?: string;
  onDone?: () => void;
}) {
  return (
    <RevealSlide delay={delay}>
      <Tag className={className}>{text}</Tag>
    </RevealSlide>
  );
}

export const WriteFromX = TextReveal;
export const Typewriter = TextReveal;
