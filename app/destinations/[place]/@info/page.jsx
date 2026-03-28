import React from "react";

const Page = () => {
  return (
    <div className="w-[50%] h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 to-indigo-100">
      
      <div className="w-[90%] h-[70vh] bg-white rounded-3xl shadow-2xl p-6 flex flex-col justify-between">
        
        {/* Top Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Plan Your Trip ✈️
          </h2>
          <p className="text-gray-600 mb-6">
            Discover the best experiences, hotels, and packages curated for you.
          </p>

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Best Time</p>
              <p className="font-semibold text-black">April - October</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Avg Budget</p>
              <p className="font-semibold text-black">$800 - $1500</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Rating</p>
              <p className="font-semibold text-black">⭐ 4.7 / 5</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-gray-500">Duration</p>
              <p className="font-semibold text-black">5-7 Days</p>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-6">
  <h3 className="font-semibold text-lg mb-3">Top Highlights</h3>

  <ul className="grid grid-cols-2 gap-3 text-gray-600 text-sm">
    <li className="bg-blue-50 p-3 rounded-lg text-center">
      🌴 Beautiful Beaches
    </li>

    <li className="bg-blue-50 p-3 rounded-lg text-center">
      🏯 Cultural Temples
    </li>

    <li className="bg-blue-50 p-3 rounded-lg text-center">
      🍜 Local Cuisine
    </li>

    <li className="bg-blue-50 p-3 rounded-lg text-center">
      🏄 Adventure Activities
    </li>
  </ul>
</div>
        </div>

        {/* Bottom Section */}
        <div className="mt-6 space-y-3">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg transition">
            Book Now
          </button>

          <button className="w-full border border-blue-600 text-blue-600 hover:bg-blue-50 py-3 rounded-xl text-lg transition">
            Explore Hotels
          </button>
        </div>

      </div>

    </div>
  );
};

export default Page;