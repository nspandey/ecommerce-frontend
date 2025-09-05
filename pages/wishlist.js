import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AiOutlineShoppingCart, AiOutlineDelete } from "react-icons/ai";

const initialWishlist = [
  { id: 1, name: "Wireless Earbuds", price: 49.99, image: "/images/earbuds.jpg" },
  { id: 2, name: "Gaming Mouse", price: 29.99, image: "/images/mouse.jpg" },
];

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(initialWishlist);

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center text-gray-900 dark:text-white">❤️ Your Wishlist</h1>

      {wishlist.length === 0 ? (
        <p className="text-center mt-6 text-gray-600 dark:text-gray-300">Your wishlist is empty.</p>
      ) : (
        <div className="mt-6 space-y-4">
          {wishlist.map((item) => (
            <motion.div
              key={item.id}
              className="p-4 border rounded-lg shadow-md flex items-center justify-between bg-white dark:bg-gray-900 transition transform hover:shadow-lg hover:scale-105 dark:hover:shadow-gray-800"
              whileHover={{ scale: 1.03 }}
            >
              <div className="flex items-center space-x-4">
                <motion.img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-md hover:opacity-80 transition"
                  whileHover={{ scale: 1.1 }}
                />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{item.name}</p>
                  <p className="text-gray-600 dark:text-gray-400">${item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="space-x-2 flex">
                <motion.button
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                  whileTap={{ scale: 0.95 }}
                >
                  <AiOutlineShoppingCart />
                  <Link href="/cart">
                  <span>Move to Cart</span>
                  </Link>
                </motion.button>
                <motion.button
                  onClick={() => removeFromWishlist(item.id)}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                  whileTap={{ scale: 0.95 }}
                >
                  <AiOutlineDelete />
                  <span>Remove</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <div className="text-center mt-8">
        <Link href="/shop">
          <motion.button
            className="px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-900 transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Continue Shopping
          </motion.button>
        </Link>
      </div>
    </div>
  );
};

export default Wishlist;
