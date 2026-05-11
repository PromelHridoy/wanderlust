"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "My Bookings", path: "/my-bookings" },
    { name: "Add Destination", path: "/add-destination" },
  ];

  const authLinks = [
    { name: "Profile", path: "/profile" },
    { name: "Login", path: "/login" },
    { name: "Sign Up", path: "/signup" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-black/70 border-b border-white/10">
      <nav className=" mx-auto flex items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src="/assets/Wanderlast.png"
              width={130}
              height={130}
              alt="Wanderlust Logo"
              className="object-contain"
            />
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-8 text-white font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.path}
                className="relative group transition duration-300"
              >
                {link.name}

                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Auth */}
        <div className="hidden lg:flex items-center gap-4">
          {authLinks.map((link, index) => (
            <Link
              key={link.name}
              href={link.path}
              className={`px-5 py-2 rounded-full transition-all duration-300 font-medium ${
                index === 2
                  ? "bg-cyan-500 hover:bg-cyan-400 text-black"
                  : "border border-white/20 hover:border-cyan-400 text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white"
        >
          <Menu size={30} />
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-black border-t border-white/10 px-6 py-5"
        >
          <ul className="flex flex-col gap-5 text-white font-medium">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.path}>{link.name}</Link>
              </li>
            ))}

            <div className="border-t border-white/10 pt-5 flex flex-col gap-4">
              {authLinks.map((link, index) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`px-4 py-2 rounded-lg text-center ${
                    index === 2
                      ? "bg-cyan-500 text-black"
                      : "border border-white/20"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </ul>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;