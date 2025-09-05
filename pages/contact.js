import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Header */}
      <motion.h1
        className="text-4xl font-bold text-center text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Contact Us 📩
      </motion.h1>
      <p className="text-center text-gray-600 dark:text-gray-300 mt-2">
        We’d love to hear from you!
      </p>

      {/* Contact Form */}
      <motion.form
        onSubmit={handleSubmit}
        className="mt-6 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg backdrop-blur-lg space-y-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Name Input */}
        <div className="relative">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 transition"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email Input */}
        <div className="relative">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 transition"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Message Input */}
        <div className="relative">
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 transition"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
          whileTap={{ scale: 0.95 }}
        >
          {isSubmitted ? "✅ Message Sent!" : "Send Message"}
        </motion.button>
      </motion.form>

      {/* Contact Information */}
      <motion.div
        className="mt-12 bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Customer Support</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">📞 Phone: +1 123-456-7890</p>
        <p className="text-gray-600 dark:text-gray-400">📧 Email: support@ecommerce.com</p>
        <p className="text-gray-600 dark:text-gray-400">📍 Address: 123 Main St, New York, USA</p>
      </motion.div>

      {/* Google Maps */}
      <motion.div
        className="mt-6 rounded-lg overflow-hidden shadow-lg"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345097077!2d144.95373631567766!3d-37.81627974202109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0x5045675218ce740!2sEcommerce%20Store!5e0!3m2!1sen!2sus!4v1632964681777!5m2!1sen!2sus"
          width="100%"
          height="300"
          allowFullScreen=""
          loading="lazy"
          className="rounded-lg"
        ></iframe>
      </motion.div>
    </div>
  );
};

export default Contact;
