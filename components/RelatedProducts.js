import Link from "next/link";
import { motion } from "framer-motion";
import { AiOutlineShoppingCart, AiOutlineEye } from "react-icons/ai";

const RelatedProducts = ({ currentProductId }) => {
  const relatedProducts = [
    { id: "1", name: "Laptop", price: 999, image: "/product1.jpg" },
    { id: "2", name: "Smartphone", price: 699, image: "/product2.jpg" },
    { id: "3", name: "T-Shirt", price: 29, image: "/product3.jpg" },
  ].filter((p) => p.id !== currentProductId);

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">✨ Related Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {relatedProducts.map((product) => (
          <motion.div
            key={product.id}
            className="p-4 border rounded-lg shadow-md bg-white dark:bg-gray-900 transition transform hover:shadow-lg hover:scale-105 dark:hover:shadow-gray-800"
            whileHover={{ scale: 1.05 }}
          >
            <div className="overflow-hidden rounded-md">
              <motion.img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover rounded-md hover:opacity-80 transition"
                whileHover={{ scale: 1.1 }}
              />
            </div>
            <h3 className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">{product.name}</h3>
            <p className="text-gray-500 dark:text-gray-300">${product.price}</p>

            <div className="flex justify-between items-center mt-3">
              <Link href={`/product/${product.id}`}>
                <motion.button
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                  whileTap={{ scale: 0.95 }}
                >
                  <AiOutlineEye />
                  <span>View Details</span>
                </motion.button>
              </Link>
              <motion.button
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
                whileTap={{ scale: 0.95 }}
              >
                <AiOutlineShoppingCart />
                <span>Add to Cart</span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
