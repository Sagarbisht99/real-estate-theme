"use client";

import type { ElementType, ReactNode } from "react";
import {
  RevealUp,
  Stagger,
  StaggerItem,
  motionTheme,
} from "@/lib/motion";

export { Stagger, StaggerItem, motionTheme };

export function Reveal(props: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <RevealUp {...props} />;
}

export const FadeUp = RevealUp;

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
    <RevealUp delay={delay}>
      <Tag className={className}>{text}</Tag>
    </RevealUp>
  );
}

export const WriteFromX = TextReveal;
export const Typewriter = TextReveal;
