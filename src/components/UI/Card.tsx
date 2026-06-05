"use client";

import { memo } from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = memo(function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 ${className}`}
    >
      {children}
    </div>
  );
});

export default Card;
