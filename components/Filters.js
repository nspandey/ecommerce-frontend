import { useState } from "react";
import { motion } from "framer-motion";

const Filters = ({ products, setFilteredProducts }) => {
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleFilter = (category) => {
    setSelectedCategory(category);
    if (category === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === category));
    }
    setIsDropdownOpen(false);
  };

  return (
    <div className="relative">
      {/* Desktop Filters */}
      <div className="hidden md:flex space-x-4">
        {categories.map((category) => (
          <motion.button
            key={category}
            className={`px-4 py-2 rounded-full transition duration-300 ${
              selectedCategory === category
                ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white"
            }`}
            whileHover={{ scale: 1.1 }}
            onClick={() => handleFilter(category)}
          >
            {category}
          </motion.button>
        ))}
      </div>

      {/* Mobile Dropdown Filter */}
      <div className="md:hidden">
        <button
          className="w-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-white px-4 py-2 rounded-md flex justify-between items-center"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          {selectedCategory} ▼
        </button>
        {isDropdownOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute left-0 mt-2 w-full bg-white dark:bg-gray-800 shadow-lg rounded-md"
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`block w-full text-left px-4 py-2 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                    : "text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
                onClick={() => handleFilter(category)}
              >
                {category}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Filters;
