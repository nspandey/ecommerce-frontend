import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { question: "What payment methods do you accept?", answer: "We accept Visa, MasterCard, PayPal, and Apple Pay." },
  { question: "How can I track my order?", answer: "You can track your order using the order tracking page with your order ID." },
  { question: "What is your return policy?", answer: "You can return items within 30 days of purchase for a full refund." },
  { question: "Do you offer international shipping?", answer: "Yes, we ship to over 50 countries worldwide." },
];

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFAQs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Header */}
      <motion.h1
        className="text-4xl font-bold text-center text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Frequently Asked Questions ❓
      </motion.h1>
      <p className="text-center text-gray-600 dark:text-gray-300 mt-2">
        Find answers to common questions below.
      </p>

      {/* Search Bar */}
      <motion.div
        className="mt-6 relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <input
          type="text"
          placeholder="🔍 Search FAQs..."
          className="w-full p-3 border rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </motion.div>

      {/* FAQ List */}
      <div className="mt-6 space-y-4">
        {filteredFAQs.length > 0 ? (
          filteredFAQs.map((faq, index) => (
            <motion.div
              key={index}
              className="p-4 border rounded-md shadow-md bg-white dark:bg-gray-900 transition-all"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full text-lg font-bold text-gray-900 dark:text-white"
              >
                <span dangerouslySetInnerHTML={{
                  __html: faq.question.replace(
                    new RegExp(`(${searchTerm})`, "gi"),
                    (match) => `<span class="bg-yellow-300 dark:bg-yellow-600">${match}</span>`
                  ),
                }} />
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ⬇️
                </motion.span>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.p
                    className="mt-2 text-gray-600 dark:text-gray-300"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ))
        ) : (
          <motion.p
            className="text-center text-gray-600 dark:text-gray-400 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            No results found.
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default FAQ;
