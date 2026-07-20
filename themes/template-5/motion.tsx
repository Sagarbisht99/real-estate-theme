"use client";

import type { ElementType, ReactNode } from "react";
import {
  RevealScale,
  Stagger,
  StaggerItem,
  motionTheme,
} from "@/lib/motion";

export { Stagger, StaggerItem, motionTheme };

/** Template-5 signature: subtle scale */
export function Reveal(props: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <RevealScale {...props} />;
}

export const FadeUp = RevealScale;
export const WipeWrite = RevealScale;
export const SlideFromX = RevealScale;
export const FadeScale = RevealScale;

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
    <RevealScale delay={delay}>
      <Tag className={className}>{text}</Tag>
    </RevealScale>
  );
}

export const WriteFromX = TextReveal;
export const Typewriter = TextReveal;
