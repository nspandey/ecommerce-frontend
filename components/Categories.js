import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const categories = [
  { id: 1, name: "Electronics", image: "/images/category1.jpg" },
  { id: 2, name: "Fashion", image: "/images/category2.jpg" },
  { id: 3, name: "Home & Kitchen", image: "/images/category3.jpg" },
  { id: 4, name: "Beauty", image: "/images/category4.jpg" },
  { id: 5, name: "Toys & Games", image: "/images/category5.jpg" },
];

const Categories = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title Animation */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl font-extrabold text-center text-gray-900 dark:text-white"
        >
          Shop by Category 🛍️
        </motion.h2>

        {/* Swiper Carousel */}
        <Swiper
          spaceBetween={15}
          slidesPerView={1} // Default for mobile
          breakpoints={{
            480: { slidesPerView: 2 }, // Small screens
            768: { slidesPerView: 3 }, // Tablets
            1024: { slidesPerView: 4 }, // Desktops
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mt-10"
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <Link href={`/shop?category=${category.name}`}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg overflow-hidden cursor-pointer transition hover:shadow-xl"
                >
                  {/* Category Image */}
                  <motion.img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-40 sm:h-48 md:h-56 object-cover rounded-md transition-transform duration-300"
                    whileHover={{ scale: 1.1 }}
                  />

                  {/* Overlay Effect */}
                  <div className="absolute inset-0 bg-black bg-opacity-20 rounded-md transition duration-300 hover:bg-opacity-40"></div>

                  {/* Category Name */}
                  <h3 className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-lg font-semibold text-white bg-black bg-opacity-50 px-4 py-2 rounded-md">
                    {category.name}
                  </h3>
                </motion.div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Categories;
