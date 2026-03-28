import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 text-black flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <div className="text-center max-w-3xl">
        <h1 className="text-5xl font-extrabold mb-4">🌏 Travel Guide</h1>

        <p className="text-lg text-gray-700 mb-6">
          Discover the best destinations, plan your trips, and explore the world
          like never before.
        </p>

        <div className="flex gap-4 justify-center">
          <Link href={"/destinations"}>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-blue-700 transition">
              Explore Destinations
            </button>
          </Link>

          <Link href={"/contact"}>
            <button className="bg-white text-blue-600 px-6 py-3 rounded-xl shadow-md border hover:bg-gray-100 transition">
              Contact Us
            </button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-5xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h2 className="text-xl font-semibold mb-2">✈️ Easy Planning</h2>
          <p className="text-gray-600">
            Plan your trips effortlessly with our smart tools.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h2 className="text-xl font-semibold mb-2">🌍 Top Destinations</h2>
          <p className="text-gray-600">
            Discover trending and must-visit places around the world.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h2 className="text-xl font-semibold mb-2">📞 24/7 Support</h2>
          <p className="text-gray-600">
            We are here to help you anytime during your journey.
          </p>
        </div>
      </div>
    </div>
  );
}
