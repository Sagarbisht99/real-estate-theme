"use client";

import type { ElementType, ReactNode } from "react";
import {
  RevealBlur,
  Stagger,
  StaggerItem,
  motionTheme,
} from "@/lib/motion";

export { Stagger, StaggerItem, motionTheme };

/** Template-2 signature: soft blur reveal */
export function Reveal(props: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <RevealBlur {...props} />;
}

export const FadeUp = RevealBlur;
export const WipeWrite = RevealBlur;
export const SlideFromX = RevealBlur;
export const FadeScale = RevealBlur;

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
    <RevealBlur delay={delay}>
      <Tag className={className}>{text}</Tag>
    </RevealBlur>
  );
}

export const WriteFromX = TextReveal;
export const Typewriter = TextReveal;
