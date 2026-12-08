import type { ReactNode } from "react";

type Props = {
  flipped: boolean;
  front: ReactNode;
  back: ReactNode;
  frontClassName?: string;
  className?: string;
};

/** A two-sided card. The hidden side is inert, so its links can't be tabbed to. */
export function FlipCard({ flipped, front, back, frontClassName = "", className = "" }: Props) {
  return (
    <div className={`flip ${flipped ? "is-flipped" : ""} ${className}`}>
      <div className="flip-inner">
        <div className={`face ${frontClassName}`} inert={flipped} aria-hidden={flipped}>
          {front}
        </div>
        <div className="face face-back" inert={!flipped} aria-hidden={!flipped}>
          {back}
        </div>
      </div>
    </div>
  );
}
