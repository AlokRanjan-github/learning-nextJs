import React from "react";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6 text-black">
      
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl p-10 space-y-8">
        
        {/* Title */}
        <div className="text-center">
          <h1 className="text-4xl font-bold">
            Contact Travel Guide 🌍
          </h1>
          <p className="text-gray-600 mt-2">
            We are here to help you plan your perfect journey.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-blue-50 p-6 rounded-xl text-center">
            <h3 className="font-semibold text-lg mb-2">📍 Location</h3>
            <p className="text-gray-700">India</p>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl text-center">
            <h3 className="font-semibold text-lg mb-2">📧 Email</h3>
            <p className="text-gray-700">support@travelguide.com</p>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl text-center">
            <h3 className="font-semibold text-lg mb-2">📞 Phone</h3>
            <p className="text-gray-700">+91 98765 43210</p>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-gray-50 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-2">About Us</h2>
          <p className="text-gray-700">
            Travel Guide helps you discover the best destinations, plan trips,
            and explore the world with ease. Whether you are looking for beaches,
            cities, or adventures — we have got you covered.
          </p>
        </div>

        {/* Why Choose Us */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-center">
            Why Choose Us
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
            <div className="bg-blue-50 p-4 rounded-lg">🌴 Best Destinations</div>
            <div className="bg-blue-50 p-4 rounded-lg">💰 Affordable Trips</div>
            <div className="bg-blue-50 p-4 rounded-lg">⭐ Top Rated</div>
            <div className="bg-blue-50 p-4 rounded-lg">⚡ Easy Planning</div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm">
          © 2026 Travel Guide. All rights reserved.
        </div>

      </div>

    </div>
  );
};

export default ContactPage;