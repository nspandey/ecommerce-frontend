import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative w-full h-[600px] flex items-center justify-center bg-[url('/hero-bg.jpg')] bg-cover bg-center">
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-center bg-white/10 backdrop-blur-md p-8 rounded-lg shadow-lg"
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-5xl font-extrabold text-white drop-shadow-lg"
        >
          Welcome to MyShop
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="text-lg text-gray-200 mt-2"
        >
          Find the best products at unbeatable prices!
        </motion.p>

        <Link href="/shop">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="mt-5 px-6 py-3 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-md shadow-md transition"
          >
            Shop Now 🚀
          </motion.button>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
