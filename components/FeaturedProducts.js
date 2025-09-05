import Link from "next/link";
import { motion } from "framer-motion";

const products = [
  { id: 1, name: "Product A", price: "$99", image: "images/product1.jpg" },
  { id: 2, name: "Product B", price: "$149", image: "images/product2.jpg" },
  { id: 3, name: "Product C", price: "$199", image: "images/product3.jpg" },
];

const FeaturedProducts = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl font-extrabold text-center text-gray-900 dark:text-white"
        >
          Featured Products ✨
        </motion.h2>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg transition-all hover:shadow-xl"
            >
              {/* Product Image */}
              <motion.img
                src={product.image}
                alt={product.name}
                className="w-full h-60 object-cover rounded-md"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />

              {/* Product Details */}
              <h3 className="mt-4 text-xl font-semibold text-gray-900 dark:text-white">
                {product.name}
              </h3>
              <p className="text-gray-500 dark:text-gray-400">{product.price}</p>

              {/* View Details Button */}
              <Link href={`/product/${product.id}`}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-md shadow-md transition"
                >
                  View Details 🚀
                </motion.button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
