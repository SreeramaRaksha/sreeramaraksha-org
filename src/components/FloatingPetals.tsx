"use client";

import { useEffect, useState } from "react";

const petals = [
  { id: 1, left: "8%", top: "14%", size: 22, rotate: 20, color: "#F5C71A" },
  { id: 2, left: "22%", top: "38%", size: 16, rotate: -35, color: "#F06E0C" },
  { id: 3, left: "38%", top: "12%", size: 20, rotate: 50, color: "#FCE8D5" },
  { id: 4, left: "58%", top: "24%", size: 18, rotate: -15, color: "#B44C0A" },
  { id: 5, left: "74%", top: "18%", size: 24, rotate: 40, color: "#F5C71A" },
  { id: 6, left: "88%", top: "42%", size: 16, rotate: -25, color: "#F06E0C" },
  { id: 7, left: "14%", top: "68%", size: 20, rotate: 65, color: "#FCE8D5" },
  { id: 8, left: "48%", top: "74%", size: 18, rotate: -45, color: "#F5C71A" },
  { id: 9, left: "80%", top: "78%", size: 22, rotate: 15, color: "#B44C0A" },
];

export default function FloatingPetals() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 32;
      const y = (e.clientY / window.innerHeight - 0.5) * 32;
      setOffset({ x, y });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((p, idx) => {
        const depth = (idx % 3) + 1;
        const tx = offset.x * (depth * 0.45);
        const ty = offset.y * (depth * 0.45);

        return (
          <svg
            key={p.id}
            width={p.size}
            height={p.size}
            viewBox="0 0 24 24"
            fill="none"
            className="absolute opacity-25 transition-transform duration-700 ease-out"
            style={{
              left: p.left,
              top: p.top,
              transform: `translate(${tx}px, ${ty}px) rotate(${p.rotate + offset.x * 0.6}deg)`,
            }}
          >
            <path
              d="M12 2C16.5 6.5 19 11.5 12 22C5 11.5 7.5 6.5 12 2Z"
              fill={p.color}
            />
          </svg>
        );
      })}
    </div>
  );
}