import DestinationCard from "@/components/DestinationCard";
import { div } from "framer-motion/client";

const DestinationPage = async () => {
  const res = await fetch("http://localhost:5000/destination");

  const destinations = await res.json();

  return (
    <div className="bg-gray-800">
        <div className=" container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">
        All Destinations
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {destinations.map((destination) => (
          <DestinationCard
            key={destination._id}
            destination={destination}
          />
        ))}
      </div>
    </div>
    </div>
  );
};

export default DestinationPage;