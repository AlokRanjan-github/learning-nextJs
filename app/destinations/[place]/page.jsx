import Image from "next/image";
import parisImg from "../../../assets/paris.jpg";
import tokyoImg from "../../../assets/tokyo.jpg";
import baliImg from "../../../assets/bali.jpg";

const PlaceCard = async ({ params }) => {
  const { place } = await params;

  const placeLower = place.toLowerCase();

  const placeData = {
    paris: {
      img: parisImg,
      desc: "Paris is known as the city of love and lights.",
    },
    tokyo: {
      img: tokyoImg,
      desc: "Tokyo blends modern life with traditional culture.",
    },
    bali: {
      img: baliImg,
      desc: "Bali is a tropical paradise with beautiful beaches.",
    },
  };

  const selectedPlace = placeData[placeLower];

  return (
    <div className="min-h-screen flex justify-center items-center bg-linear-to-br from-blue-50 to-indigo-100 px-4 w-[50%]">
      
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-xl text-center">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4 capitalize">
          {place}
        </h1>

        <div className="w-full h-75 relative mb-4">
          <Image
            src={selectedPlace.img}
            alt={place}
            fill
            className="object-cover rounded-xl"
          />
        </div>

        <p className="text-gray-600 text-lg">
          {selectedPlace.desc}
        </p>

      </div>
    </div>
  );
};

export default PlaceCard;