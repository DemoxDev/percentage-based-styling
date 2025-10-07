import React from "react";

interface NestedComponentProps {
  depth?: number;
}

export default function NestedComponent({ depth = 1 }: NestedComponentProps) {
  const colors = [
    "bg-blue-200",
    "bg-purple-200",
    "bg-green-200",
    "bg-yellow-200",
  ];

  const textColors = [
    "text-blue-700",
    "text-purple-700",
    "text-green-700",
    "text-yellow-700",
  ];

  return (
    <div
      className={`${
        colors[depth % colors.length]
      } h-[60%] w-[80%] flex items-center justify-center rounded-lg p-4 shadow-md transition-all hover:scale-105`}
    >
      <div className="bg-white h-[70%] w-[70%] flex flex-col items-center justify-center rounded shadow-lg p-2">
        <span
          className={`${
            textColors[depth % textColors.length]
          } font-bold text-sm text-center`}
        >
          Nested Level {depth}
        </span>
        <span className="text-xs text-gray-600 mt-2 text-center">
          70% of parent height & width
        </span>
        <div className="mt-2 text-xs text-gray-500 text-center">
          <div>Container-based sizing</div>
          <div className="font-mono text-[10px]">h-[70%] w-[70%]</div>
        </div>
      </div>
    </div>
  );
}
