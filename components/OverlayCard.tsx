import React from "react";

interface OverlayCardProps {
  position?:
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "center";
  color?: string;
}

export default function OverlayCard({
  position = "top-right",
  color = "pink",
}: OverlayCardProps) {
  const positions = {
    "top-left": "top-[10%] left-[5%]",
    "top-right": "top-[10%] right-[5%]",
    "bottom-left": "bottom-[10%] left-[5%]",
    "bottom-right": "bottom-[10%] right-[5%]",
    center: "top-[40%] left-[35%]",
  };

  const colorClasses = {
    pink: "bg-pink-200 border-pink-400 text-pink-700",
    blue: "bg-blue-200 border-blue-400 text-blue-700",
    green: "bg-green-200 border-green-400 text-green-700",
    purple: "bg-purple-200 border-purple-400 text-purple-700",
  };

  return (
    <div
      className={`absolute ${positions[position]} w-[30vw] h-[20vh] ${
        colorClasses[color as keyof typeof colorClasses]
      } rounded-xl shadow-2xl flex flex-col items-center justify-center border-2 backdrop-blur-sm bg-opacity-95 hover:scale-105 transition-transform z-10`}
    >
      <span className="font-bold text-lg">Overlay Card</span>
      <span className="text-sm mt-2">Viewport-based overlay</span>
      <div className="flex gap-2 mt-3 text-xs font-mono">
        <span className="bg-white bg-opacity-50 px-2 py-1 rounded">
          w-[30vw]
        </span>
        <span className="bg-white bg-opacity-50 px-2 py-1 rounded">
          h-[20vh]
        </span>
      </div>
      <div className="mt-2 text-xs opacity-75">
        Positioned with {position} (percentage-based)
      </div>
    </div>
  );
}
