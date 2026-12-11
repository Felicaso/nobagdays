import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  pencil: (
    <>
      <rect x="18" y="4" width="12" height="6" rx="1.5" />
      <path d="M18 10v24h12V10M24 10v24M18 34l6 10 6-10" />
      <path d="M22 40.5l2 3.5 2-3.5z" fill="currentColor" />
    </>
  ),
  star: <path d="M24 5l5.5 13 13.5 1-10 9 3 14-12-7.5L12 42l3-14-10-9 13.5-1z" />,
  heart: <path d="M24 40C10 30 6 22 10 15c4-6 11-5 14 1 3-6 10-7 14-1 4 7 0 15-14 25z" />,
  cloud: <path d="M14 34c-7 0-8-9-2-10 0-8 10-10 14-4 6-4 14 1 11 8 6 1 5 6-1 6z" />,
  flower: (
    <>
      <circle cx="24" cy="12" r="6" />
      <circle cx="35" cy="20" r="6" />
      <circle cx="31" cy="33" r="6" />
      <circle cx="17" cy="33" r="6" />
      <circle cx="13" cy="20" r="6" />
      <circle cx="24" cy="24" r="3.5" fill="currentColor" />
    </>
  ),
  squiggle: <path d="M4 24q6-12 12 0t12 0 12 0" strokeWidth="3.5" />,
  sparkle: <path d="M24 6q2 16 18 18-16 2-18 18-2-16-18-18 16-2 18-18z" />,
  ruler: (
    <>
      <rect x="4" y="16" width="40" height="16" rx="2" />
      <path d="M10 16v6M16 16v9M22 16v6M28 16v9M34 16v6M40 16v9" />
    </>
  ),
  bulb: (
    <>
      <path d="M24 6c-9 0-13 7-10 14 2 4 4 5 4 10h12c0-5 2-6 4-10 3-7-1-14-10-14z" />
      <path d="M19 35h10M21 40h6" />
    </>
  ),
  book: (
    <>
      <rect x="10" y="6" width="28" height="36" rx="3" />
      <path d="M17 6v36M23 16h10M23 23h10" />
    </>
  ),
};

const items = [
  ["d1", "pencil"],
  ["d2", "star"],
  ["d3", "cloud"],
  ["d4", "heart"],
  ["d5", "ruler"],
  ["d6", "flower"],
  ["d7", "squiggle"],
  ["d8", "sparkle"],
  ["d9", "bulb"],
  ["d10", "book"],
];

export default function Doodles() {
  return (
    <>
      {items.map(([cls, name]) => (
        <svg
          key={cls}
          className={`doodle ${cls}`}
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {shapes[name]}
        </svg>
      ))}
    </>
  );
}