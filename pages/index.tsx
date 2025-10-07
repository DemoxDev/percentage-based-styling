import Card from "@/components/Card";
import OverlayCard from "@/components/OverlayCard";
import ResponsiveGrid from "@/components/ResponsiveGrid";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 py-10">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Percentage-Based Styling with Tailwind CSS
          </h1>
          <p className="text-xl text-gray-600">
            Demonstrating viewport (vw/vh) and container-based (%) sizing
          </p>
        </div>

        {/* Main Demo Section - Overlayed Cards */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Overlayed Cards Demo
          </h2>
          <div className="relative w-full min-h-[60vh] flex items-center justify-center">
            {/* Main Card with nested percentage-based components */}
            <Card title="Main Card (60vw × 40vh)" depth={0} />

            {/* Overlay Cards positioned with percentages */}
            <OverlayCard position="top-right" color="pink" />
            <OverlayCard position="bottom-left" color="blue" />
          </div>
        </div>

        {/* Secondary Demo - Multiple Cards */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Multiple Cards with Different Sizes
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center justify-items-center">
            <div className="relative w-full h-[50vh] flex items-center justify-center">
              <div className="relative bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl shadow-xl p-4 w-[45vw] h-[35vh] flex flex-col">
                <h3 className="text-lg font-bold text-purple-800 mb-2">
                  Card A
                </h3>
                <p className="text-sm text-purple-600 mb-3">45vw × 35vh</p>
                <div className="flex-1 bg-purple-200 rounded-lg flex items-center justify-center">
                  <div className="w-[60%] h-[60%] bg-white rounded shadow-lg flex items-center justify-center">
                    <span className="text-sm font-semibold text-purple-700">
                      60% × 60%
                    </span>
                  </div>
                </div>
              </div>
              <OverlayCard position="center" color="green" />
            </div>

            <div className="relative w-full h-[50vh] flex items-center justify-center">
              <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-xl p-4 w-[40vw] h-[30vh] flex flex-col">
                <h3 className="text-lg font-bold text-blue-800 mb-2">Card B</h3>
                <p className="text-sm text-blue-600 mb-3">40vw × 30vh</p>
                <div className="flex-1 bg-blue-200 rounded-lg flex items-center justify-center">
                  <div className="w-[50%] h-[70%] bg-white rounded shadow-lg flex items-center justify-center">
                    <span className="text-sm font-semibold text-blue-700">
                      50% × 70%
                    </span>
                  </div>
                </div>
              </div>
              <OverlayCard position="top-left" color="purple" />
            </div>
          </div>
        </div>

        {/* Responsive Grid Demo */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Responsive Grid with Percentage Spacing
          </h2>
          <div className="flex justify-center">
            <ResponsiveGrid />
          </div>
        </div>

        {/* Info Section */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Understanding Percentage-Based Styling
          </h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-bold text-lg mb-2">
                Viewport Units (vw/vh):
              </h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>
                  <code className="bg-gray-100 px-2 py-1 rounded">
                    w-[60vw]
                  </code>{" "}
                  = 60% of viewport width
                </li>
                <li>
                  <code className="bg-gray-100 px-2 py-1 rounded">
                    h-[40vh]
                  </code>{" "}
                  = 40% of viewport height
                </li>
                <li>Always relative to the browser window size</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">
                Container-Based Percentages:
              </h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>
                  <code className="bg-gray-100 px-2 py-1 rounded">w-[70%]</code>{" "}
                  = 70% of parent container width
                </li>
                <li>
                  <code className="bg-gray-100 px-2 py-1 rounded">h-[60%]</code>{" "}
                  = 60% of parent container height
                </li>
                <li>Relative to the immediate parent element</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">
                Positioning with Percentages:
              </h3>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>
                  <code className="bg-gray-100 px-2 py-1 rounded">
                    top-[10%]
                  </code>{" "}
                  = 10% from top of positioned parent
                </li>
                <li>
                  <code className="bg-gray-100 px-2 py-1 rounded">
                    left-[5%]
                  </code>{" "}
                  = 5% from left of positioned parent
                </li>
                <li>Used for absolute/relative positioning</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
