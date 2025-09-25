import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence} from "framer-motion";
import { useNavigate } from "react-router-dom";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate()

  return (
    <header className="fixed w-full bg-white shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <h1 onClick={()=> {navigate("/")}} className="text-2xl font-bold text-green-700 tracking-tighter">
          Green Gold Farms Ltd
        </h1>

        {/* Desktop Nav */}
        <nav className="space-x-6 hidden md:flex">
          <a href="#about" className="hover:text-green-600">
            About
          </a>
          <a href="#products" className="hover:text-green-600">
            Products
          </a>
          <a href="#whyus" className="hover:text-green-600">
            Why Us
          </a>
          <a href="#contact" className="hover:text-green-600">
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-green-700 text-2xl focus:outline-none"
          onClick={() => setMenuOpen(true)}
        >
          <FaBars />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 bg-green-700 text-white flex flex-col items-center justify-center space-y-8 text-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 text-3xl"
              onClick={() => setMenuOpen(false)}
            >
              <FaTimes />
            </button>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              About
            </a>
            <a
              href="#products"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Products
            </a>
            <a
              href="#whyus"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Why Us
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-300"
            >
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
