import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Offers = () => {
  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-16 text-center bg-gradient-to-r from-blue-700 to-purple-600 text-white overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-blue-500 opacity-20 blur-3xl"></div>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl font-extrabold"
      >
        ⚡ Limited Time Offers
      </motion.h2>

      <p className="mt-3 text-lg">Grab the best deals before they’re gone!</p>

      {/* Countdown Timer */}
      <div className="mt-6 flex justify-center space-x-4 text-3xl font-bold">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg shadow-md"
        >
          {String(timeLeft.hours).padStart(2, "0")}h
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg shadow-md"
        >
          {String(timeLeft.minutes).padStart(2, "0")}m
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg shadow-md"
        >
          {String(timeLeft.seconds).padStart(2, "0")}s
        </motion.div>
      </div>

      {/* CTA Button */}
      <Link href="/shop">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="mt-6 px-6 py-3 bg-white text-blue-600 font-semibold text-lg rounded-md shadow-lg transition duration-300 hover:bg-yellow-400 hover:text-gray-900"
        >
          🔥 Shop Now
        </motion.button>
      </Link>
    </section>
  );
};

export default Offers;
