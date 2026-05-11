"use client";

import { Button, Card } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";

import { FiExternalLink } from "react-icons/fi";
import { LuMapPin } from "react-icons/lu";
import { FaRegCalendar } from "react-icons/fa6";

const DestinationCard = ({ destination }) => {
  const {
    _id,
    imageUrl,
    price,
    destinationName,
    duration,
    country,
  } = destination;

  return (
    <motion.div whileHover={{ y: -8 }}>
      <Card className="overflow-hidden bg-zinc-900 border border-zinc-800 shadow-xl">

        {/* Image */}
        <div className="relative">
          <Image
            src={imageUrl}
            alt={destinationName}
            width={500}
            height={350}
            className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
          />

          <div className="absolute top-3 right-3 bg-cyan-500 text-white px-3 py-1 rounded-full">
            ${price}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">

          <div className="flex items-center gap-2 text-zinc-400 text-sm">
            <LuMapPin className="text-cyan-500" />
            <span>{country}</span>
          </div>

          <h2 className="text-2xl font-bold text-white">
            {destinationName}
          </h2>

          <div className="flex items-center gap-2 text-zinc-400">
            <FaRegCalendar className="text-cyan-500" />
            <span>{duration}</span>
          </div>

          <Link href={`/destinations/${_id}`}>
            <Button className="w-full bg-cyan-500 text-white">
              <FiExternalLink />
              Book Now
            </Button>
          </Link>

        </div>
      </Card>
    </motion.div>
  );
};

export default DestinationCard;