import { FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";
import { motion } from "framer-motion";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 text-gray-700 dark:text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Logo & About */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">MyShop</h2>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              Your one-stop shop for the best products at unbeatable prices.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Links</h3>
            <ul className="mt-3 space-y-2">
              {["Shop", "About Us", "Contact", "Cart"].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 200 }}>
                  <Link href={`/${item.toLowerCase().replace(" ", "")}`} className="hover:text-blue-500 transition">
                    {item}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social Links */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Stay Updated</h3>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              Subscribe to our newsletter for the latest deals and updates.
            </p>
            <form className="mt-4 flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-2 rounded-l-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-4 bg-blue-600 text-white rounded-r-md"
              >
                Subscribe
              </motion.button>
            </form>

            {/* Social Media Icons */}
            <div className="flex justify-center md:justify-start space-x-4 mt-4">
              {[FiFacebook, FiInstagram, FiTwitter].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  href="#"
                  className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md hover:bg-blue-500 dark:hover:bg-blue-600 text-gray-800 dark:text-white transition"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm mt-8 border-t pt-4 border-gray-300 dark:border-gray-700">
          © {new Date().getFullYear()} MyShop. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
