"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-black text-gray-300 overflow-hidden">
      
      {/* Glow Effects */}
      <div className="absolute top-0 left-0  bg-cyan-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full"></div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 py-20">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Brand */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Image
                src="/assets/Wanderlast.png"
                width={180}
                height={180}
                alt="Wanderlust Logo"
                className="mb-6"
              />

              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Explore the World <br />
                with Wanderlust
              </h2>

              <p className="mt-6 text-gray-400 max-w-xl leading-relaxed">
                Your gateway to extraordinary travel experiences around the
                world. Discover breathtaking destinations, unforgettable
                adventures, and luxury travel moments.
              </p>
            </motion.div>
          </div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8"
          >
            <h3 className="text-2xl font-semibold text-white mb-4">
              Join Our Newsletter
            </h3>

            <p className="text-gray-400 mb-6">
              Subscribe for exclusive travel deals, destination inspiration,
              and premium offers.
            </p>

            <div className="flex items-center bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-5 py-4 outline-none text-white placeholder:text-gray-500"
              />

              <button className="bg-cyan-500 hover:bg-cyan-400 transition-all duration-300 px-6 py-4 text-black">
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/10 pt-16">
          
          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {[
                ["Home", "/"],
                ["Destinations", "/destinations"],
                ["My Bookings", "/my-bookings"],
                ["Profile", "/profile"],
              ].map(([name, path]) => (
                <li key={name}>
                  <Link
                    href={path}
                    className="hover:text-cyan-400 transition-all duration-300"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Support
            </h3>

            <ul className="space-y-4">
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Help Center
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Terms of Service
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Privacy Policy
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                FAQs
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Popular Destinations
            </h3>

            <ul className="space-y-4">
              <li className="hover:text-cyan-400 cursor-pointer transition">
                Maldives
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Switzerland
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Bali
              </li>

              <li className="hover:text-cyan-400 cursor-pointer transition">
                Paris
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Contact Us
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li>📞 +880 1234-567890</li>
              <li>✉️ info@wanderlust.com</li>
              <li>📍 Dhaka, Bangladesh</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          
          <p className="text-sm text-gray-500">
            © 2026 Wanderlust. All rights reserved.
          </p>

          {/* Social Icons */}
         <div className="flex items-center gap-5">
  {[
    {
      icon: <FaFacebookF size={18} />,
      link: "https://facebook.com",
    },
    {
      icon: <FaInstagram size={18} />,
      link: "https://instagram.com",
    },
    {
      icon: <FaTwitter size={18} />,
      link: "https://twitter.com",
    },
    {
      icon: <FaLinkedinIn size={18} />,
      link: "https://linkedin.com",
    },
  ].map((item, index) => (
    <motion.a
      key={index}
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.15, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className="group relative w-12 h-12 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center overflow-hidden cursor-pointer transition-all duration-300"
    >
      <span className="absolute inset-0 bg-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full blur-md"></span>

      <span className="relative z-10 text-white group-hover:text-black transition-all duration-300">
        {item.icon}
      </span>
    </motion.a>
  ))}
</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;