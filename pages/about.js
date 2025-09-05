import Image from "next/image";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Heading */}
      <motion.h1
        className="text-4xl font-bold text-center text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Us ℹ️
      </motion.h1>
      <p className="text-center text-gray-600 dark:text-gray-300 mt-2">
        Learn more about our company and mission.
      </p>

      {/* Company Story */}
      <motion.div
        className="mt-8 p-6 bg-white dark:bg-gray-900 border rounded-lg shadow-lg backdrop-blur-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Our Story</h2>
        <p className="text-gray-700 dark:text-gray-300 mt-3 leading-relaxed">
          We started our journey in 2020 with a mission to provide the best shopping experience.  
          Our goal is to offer high-quality products at affordable prices, ensuring customer satisfaction.
        </p>
      </motion.div>

      {/* Mission Statement */}
      <motion.div
        className="mt-6 p-6 bg-white dark:bg-gray-900 border rounded-lg shadow-lg backdrop-blur-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Our Mission</h2>
        <p className="text-gray-700 dark:text-gray-300 mt-3 leading-relaxed">
          Our mission is to make online shopping convenient, affordable, and enjoyable.  
          We prioritize customer service, fast shipping, and secure transactions.
        </p>
      </motion.div>

      {/* Team Members */}
      <motion.div
        className="mt-6 p-6 bg-white dark:bg-gray-900 border rounded-lg shadow-lg backdrop-blur-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white text-center">Meet Our Team</h2>
        
        <div className="flex justify-center space-x-8 mt-6">
          {/* Team Member Card */}
          {[
            { name: "John Doe", role: "Founder & CEO", image: "/images/team1.jpg" },
            { name: "Jane Smith", role: "Co-Founder & CTO", image: "/images/team2.jpg" }
          ].map((member, index) => (
            <motion.div
              key={index}
              className="text-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md transform transition hover:scale-105"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative w-28 h-28 mx-auto">
                <Image
                  src={member.image}
                  alt={member.name}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-full border-4 border-blue-500"
                />
              </div>
              <p className="mt-3 text-lg font-semibold text-gray-900 dark:text-white">{member.name}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default About;
