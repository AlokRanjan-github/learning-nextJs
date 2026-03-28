"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Destinations = () => {
  const destination = ["Paris", "Tokyo", "Bali"];
  const router = useRouter();
  return (
    <div className="flex flex-col justify-center items-center font-bold text-2xl h-full gap-4 ">
      <div className="m-5">Choose your destination</div>
      <div>
        {destination.map((d, index) => (
          <div
            key={index}
            className="flex justify-center items-center rounded-2xl w-50 h-25 bg-white m-2 text-black hover:opacity-[0.75] transition-all cursor-pointer"
            onClick={() => router.push(`/destinations/${d.toLowerCase()}`)}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
