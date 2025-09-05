import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { FiSun, FiMoon, FiShoppingCart, FiUser, FiHeart } from "react-icons/fi";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-opacity-80 backdrop-blur-lg bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/">
          <motion.span
            whileHover={{ scale: 1.1 }}
            className="text-2xl font-extrabold text-gray-900 dark:text-white cursor-pointer"
          >
            MyShop
          </motion.span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {["Shop", "About", "Contact"].map((item, index) => (
            <motion.div key={index} whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 200 }}>
              <Link href={`/${item.toLowerCase()}`} className="text-gray-700 dark:text-gray-300 hover:text-blue-500 transition">
                {item}
              </Link>
            </motion.div>
          ))}
          <Link href="/faq" className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition">
            FAQ
          </Link>
        </div>

        {/* Icons & Authentication */}
        <div className="flex items-center space-x-4">
          {/* Dark Mode Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-blue-500 transition"
          >
            {mounted && theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
          </motion.button>

          {/* Wishlist Icon */}
          <Link href="/wishlist">
            <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer">
              <FiHeart className="text-gray-700 dark:text-gray-300 hover:text-pink-500" size={22} />
            </motion.div>
          </Link>

          {/* User Account Icon */}
          <Link href="/account">
            <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer">
              <FiUser className="text-gray-700 dark:text-gray-300 hover:text-blue-500" size={22} />
            </motion.div>
          </Link>

          {/* Cart Icon */}
          <Link href="/cart">
            <motion.div whileHover={{ scale: 1.1 }} className="cursor-pointer">
              <FiShoppingCart className="text-gray-700 dark:text-gray-300 hover:text-blue-500" size={22} />
            </motion.div>
          </Link>

          {/* Mobile Menu Button */}
          <motion.button whileHover={{ scale: 1.1 }} onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2">
            {menuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white dark:bg-gray-900 shadow-md py-4 space-y-4"
          >
            {["Shop", "About", "Contact", "FAQ"].map((item, index) => (
              <motion.div key={index} whileHover={{ x: 10 }} transition={{ type: "spring", stiffness: 200 }}>
                <Link href={`/${item.toLowerCase()}`} className="block px-6 py-2 text-gray-700 dark:text-gray-300">
                  {item}
                </Link>
              </motion.div>
            ))}
            <motion.div whileHover={{ x: 10 }}>
              <Link href="/account" className="block px-6 py-2 text-gray-700 dark:text-gray-300">
                Account
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
