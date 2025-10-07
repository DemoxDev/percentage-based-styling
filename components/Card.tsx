import React from "react";
import NestedComponent from "./NestedComponent";

interface CardProps {
  title?: string;
  depth?: number;
  children?: React.ReactNode;
}

export default function Card({
  title = "Main Card",
  depth = 0,
  children,
}: CardProps) {
  return (
    <div className="relative bg-white rounded-xl shadow-2xl p-6 w-[60vw] h-[40vh] flex flex-col border-2 border-gray-200 hover:shadow-3xl transition-shadow">
      <div className="mb-4 border-b pb-3">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <p className="text-sm text-gray-500 mt-1">Viewport-based sizing</p>
        <div className="flex gap-4 mt-2 text-xs font-mono text-gray-600">
          <span className="bg-gray-100 px-2 py-1 rounded">w-[60vw]</span>
          <span className="bg-gray-100 px-2 py-1 rounded">h-[40vh]</span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <NestedComponent depth={depth + 1} />
      </div>

      {children}

      <div className="mt-4 text-xs text-gray-400 text-center">
        This card uses 60% of viewport width and 40% of viewport height
      </div>
    </div>
  );
}
