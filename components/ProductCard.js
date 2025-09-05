import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

const ProductCard = ({ product }) => {
  return (
    <motion.div
      className="bg-white dark:bg-gray-900 shadow-lg rounded-xl p-4 transition-transform transform hover:scale-105 relative overflow-hidden group"
      whileHover={{ scale: 1.05 }}
    >
      {/* Product Image with Hover Effect */}
      <div className="relative w-full h-52 rounded-lg overflow-hidden">
        <Image 
          src={product.image} 
          layout="fill" 
          objectFit="cover" 
          alt={product.name} 
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Product Details */}
      <h2 className="text-lg font-bold mt-4 text-gray-800 dark:text-white">{product.name}</h2>
      <p className="text-gray-600 dark:text-gray-400 text-sm">${product.price}</p>

      {/* Add to Cart Button with Hover Glow */}
      <Link href="/cart">
      <button className="mt-4 w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-2 rounded-md shadow-md transition duration-300 transform hover:scale-105 hover:shadow-lg">
        Add to Cart
      </button>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
