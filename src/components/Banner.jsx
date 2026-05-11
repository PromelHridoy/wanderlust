"use client";

import { Separator } from "@heroui/react";
import { motion } from "framer-motion";
import {
  MapPin,
  CalendarDays,
  Wallet,
  Users,
  Search,
} from "lucide-react";

const Banner = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: "url('/assets/banner.png')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Glow Effect */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center justify-center">
        
        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-white max-w-4xl"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 mb-4 text-sm">
            Explore The World
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Discover Your <br />
            <span className="text-cyan-400">Next Adventure</span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-300 leading-relaxed mb-10">
            Explore breathtaking destinations and create unforgettable
            memories with our curated travel experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="uppercase bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 px-8 py-4 rounded-full font-semibold text-black shadow-lg shadow-cyan-500/30"
            >
              Explore Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="uppercase px-8 py-4 rounded-full border border-white/20 backdrop-blur-md bg-white/10 hover:bg-white/20 transition-all duration-300"
            >
              View Destinations
            </motion.button>
          </div>
        </motion.div>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-16 w-full"
        >
          <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-6 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-5 text-white">
              
              {/* Location */}
              <div className="flex items-center gap-4">
                <MapPin className="text-cyan-400" size={26} />
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-sm text-gray-300">
                    Address, City or Zip
                  </p>
                </div>
              </div>

              <Separator
                orientation="vertical"
                className="hidden md:block h-12 bg-white/20"
              />

              {/* Date */}
              <div className="flex items-center gap-4">
                <CalendarDays className="text-cyan-400" size={26} />
                <div>
                  <h3 className="font-semibold">Date / Duration</h3>
                  <p className="text-sm text-gray-300">
                    Anytime / 3 Days
                  </p>
                </div>
              </div>

              <Separator
                orientation="vertical"
                className="hidden md:block h-12 bg-white/20"
              />

              {/* Budget */}
              <div className="flex items-center gap-4">
                <Wallet className="text-cyan-400" size={26} />
                <div>
                  <h3 className="font-semibold">Budget</h3>
                  <p className="text-sm text-gray-300">$0 - $3000</p>
                </div>
              </div>

              <Separator
                orientation="vertical"
                className="hidden md:block h-12 bg-white/20"
              />

              {/* People */}
              <div className="flex items-center gap-4">
                <Users className="text-cyan-400" size={26} />
                <div>
                  <h3 className="font-semibold">People</h3>
                  <p className="text-sm text-gray-300">5 - 10</p>
                </div>
              </div>

              {/* Search Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 rounded-2xl px-6 py-4 flex items-center justify-center gap-2 font-semibold text-black shadow-lg shadow-cyan-500/30"
              >
                <Search size={20} />
                Search
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;