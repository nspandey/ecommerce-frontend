import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  { id: 1, name: "Alice", review: "Great quality products and fast delivery!", avatar: "/images/avatar1.jpg", rating: 5 },
  { id: 2, name: "John", review: "Amazing customer service and easy shopping experience.", avatar: "/images/avatar1.jpg", rating: 4.5 },
];

const Testimonials = () => {
  const [animatedText, setAnimatedText] = useState("");

  useEffect(() => {
    let index = 0;
    const fullText = testimonials[0].review;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setAnimatedText((prev) => prev + fullText[index]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white">⭐ What Our Customers Say</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="relative p-6 border rounded-lg shadow-md bg-white dark:bg-gray-800 hover:shadow-xl transition transform hover:scale-105"
              whileHover={{ scale: 1.05 }}
            >
              <FaQuoteLeft className="absolute top-3 left-3 text-gray-300 text-3xl" />

              {/* User Avatar & Rating */}
              <div className="flex items-center space-x-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                  <div className="flex text-yellow-400">
                    {Array.from({ length: Math.floor(testimonial.rating) }, (_, i) => (
                      <FaStar key={i} />
                    ))}
                    {testimonial.rating % 1 !== 0 && <FaStar className="opacity-50" />}
                  </div>
                </div>
              </div>

              {/* Animated Review Text */}
              <p className="mt-4 text-gray-600 dark:text-gray-300 italic transition">{index === 0 ? animatedText : testimonial.review}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
