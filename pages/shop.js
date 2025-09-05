import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
import SearchBar from "../components/SearchBar";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fake API Delay
    setTimeout(() => {
      const fakeProducts = [
        { id: 1, name: "Laptop", price: 999, category: "Electronics", image: "/images/laptop.jpg" },
        { id: 2, name: "Smartphone", price: 699, category: "Electronics", image: "/images/smartphone.jpg" },
        { id: 3, name: "T-Shirt", price: 29, category: "Fashion", image: "/images/t-shirt.jpg" },
        { id: 4, name: "Headphones", price: 199, category: "Accessories", image: "/images/headphones.jpg" },
        { id: 5, name: "Smartwatch", price: 249, category: "Electronics", image: "/images/smartwatch.jpg" },
        { id: 6, name: "Sneakers", price: 79, category: "Fashion", image: "/images/sneakers.jpg" },
      ];
      setProducts(fakeProducts);
      setFilteredProducts(fakeProducts);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Title with Animation */}
      <motion.h1
        className="text-3xl sm:text-4xl font-extrabold text-center text-gray-800 dark:text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🛍️ Shop the Best Deals
      </motion.h1>

      {/* Search & Filters Section */}
      <motion.div
        className="flex flex-col sm:flex-row flex-wrap justify-center sm:justify-between items-center gap-4 my-8 p-4 rounded-xl bg-white/40 dark:bg-gray-900/40 backdrop-blur-md shadow-lg w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <SearchBar products={products} setFilteredProducts={setFilteredProducts} />
        <Filters products={products} setFilteredProducts={setFilteredProducts} />
      </motion.div>

      {/* Product Grid - Fully Responsive */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {loading ? (
          Array(6)
            .fill()
            .map((_, index) => (
              <motion.div
                key={index}
                className="w-full h-80 bg-gray-300 dark:bg-gray-700 rounded-lg animate-pulse"
                whileHover={{ scale: 1.05 }}
              ></motion.div>
            ))
        ) : filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <motion.div key={product.id} whileHover={{ scale: 1.05 }}>
              <ProductCard product={product} />
            </motion.div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 dark:text-gray-400">No products found.</p>
        )}
      </motion.div>
    </div>
  );
};

export default Shop;
