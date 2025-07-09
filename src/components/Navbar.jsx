import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react"; // Optional: install `lucide-react`

const navVariants = {
  hidden: { y: -60, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const navItems = ["about", "projects", "experience", "education", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <motion.div
      className="fixed w-full z-20 top-0 left-0 bg-[#0a0a23] text-white shadow-md border-b border-purple-800"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.h1
          className="text-2xl font-bold neon-glow"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Link to="/">
            <span className="text-purple-500">HAMNA</span> IMAN
          </Link>
        </motion.h1>

        {/* Desktop Nav */}
        <motion.ul
          className="hidden md:flex gap-6 text-lg font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {navItems.map((item) => (
            <motion.li
              key={item}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                to={`/${item}`}
                className="transition duration-300 relative group"
              >
                <span className="group-hover:text-purple-400">
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </span>
                <span className="block h-[2px] w-0 group-hover:w-full bg-purple-500 transition-all duration-300 mt-1 rounded-full"></span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        {/* Mobile Hamburger */}
        <button
          onClick={toggleMenu}
          className="md:hidden focus:outline-none text-purple-400"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="md:hidden bg-[#0a0a23] flex flex-col items-center gap-6 py-6 border-t border-purple-800"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {navItems.map((item) => (
              <li key={item}>
                <Link
                  to={`/${item}`}
                  onClick={() => setIsOpen(false)}
                  className="text-lg text-white hover:text-purple-400 transition duration-300"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Navbar;
