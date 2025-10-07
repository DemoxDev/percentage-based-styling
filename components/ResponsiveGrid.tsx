import React from "react";

export default function ResponsiveGrid() {
  return (
    <div className="w-[90vw] h-[60vh] bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl shadow-xl p-[2%] relative">
      <h3 className="text-xl font-bold text-gray-800 mb-[2%]">
        Responsive Grid - Container Percentage Based
      </h3>

      <div className="grid grid-cols-4 gap-[2%] h-[80%]">
        {/* Each cell uses percentage of grid container */}
        <div className="bg-red-300 rounded-lg flex items-center justify-center text-white font-semibold shadow-md hover:scale-105 transition-transform">
          <div className="text-center text-sm">
            <div>Cell 1</div>
            <div className="text-xs mt-1">25% width</div>
          </div>
        </div>

        <div className="bg-orange-300 rounded-lg flex items-center justify-center text-white font-semibold shadow-md hover:scale-105 transition-transform col-span-2">
          <div className="text-center text-sm">
            <div>Cell 2</div>
            <div className="text-xs mt-1">50% width</div>
          </div>
        </div>

        <div className="bg-yellow-300 rounded-lg flex items-center justify-center text-white font-semibold shadow-md hover:scale-105 transition-transform">
          <div className="text-center text-sm">
            <div>Cell 3</div>
            <div className="text-xs mt-1">25% width</div>
          </div>
        </div>

        <div className="bg-green-300 rounded-lg flex items-center justify-center text-white font-semibold shadow-md hover:scale-105 transition-transform col-span-3">
          <div className="text-center text-sm">
            <div>Cell 4</div>
            <div className="text-xs mt-1">75% width</div>
          </div>
        </div>

        <div className="bg-teal-300 rounded-lg flex items-center justify-center text-white font-semibold shadow-md hover:scale-105 transition-transform">
          <div className="text-center text-sm">
            <div>Cell 5</div>
            <div className="text-xs mt-1">25% width</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[2%] right-[2%] text-xs text-gray-600 bg-white px-3 py-2 rounded shadow">
        Grid container: 90vw × 60vh
      </div>
    </div>
  );
}
