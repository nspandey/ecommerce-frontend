import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AiOutlineCreditCard, AiOutlineHome } from "react-icons/ai";
import { FaPaypal } from "react-icons/fa"; // ✅ Correct PayPal icon

import { BsFillCartCheckFill } from "react-icons/bs";

const Checkout = () => {
  const [billingInfo, setBillingInfo] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    country: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("credit_card");

  const [cartItems] = useState([
    { id: 1, name: "Laptop", price: 999, quantity: 1 },
    { id: 2, name: "Smartphone", price: 699, quantity: 1 },
  ]);

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  const handleOrder = () => {
    alert("🎉 Order Placed Successfully!");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center">🛒 Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        {/* Billing Information */}
        <div className="border p-6 rounded-lg shadow-md bg-white dark:bg-gray-900">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Billing Information</h2>

          {["name", "email", "address", "city", "zip", "country"].map((field, index) => (
            <motion.input
              key={index}
              type={field === "email" ? "email" : "text"}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              className="w-full p-2 border rounded-md mb-3 dark:bg-gray-800 dark:text-white"
              value={billingInfo[field]}
              onChange={(e) => setBillingInfo({ ...billingInfo, [field]: e.target.value })}
              whileFocus={{ scale: 1.02 }}
            />
          ))}
        </div>

        {/* Order Summary & Payment */}
        <div className="border p-6 rounded-lg shadow-md bg-white dark:bg-gray-900">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between mb-2 text-gray-700 dark:text-gray-300">
              <span>{item.name} (x{item.quantity})</span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
          <hr className="my-2 border-gray-300 dark:border-gray-700" />
          <p className="flex justify-between text-gray-700 dark:text-gray-300">
            <span>Subtotal:</span> <span>${subtotal.toFixed(2)}</span>
          </p>
          <p className="flex justify-between text-gray-700 dark:text-gray-300">
            <span>Tax (5%):</span> <span>${tax.toFixed(2)}</span>
          </p>
          <p className="flex justify-between font-semibold text-lg mt-2 text-gray-900 dark:text-white">
            <span>Total:</span> <span>${total.toFixed(2)}</span>
          </p>

          {/* Payment Methods */}
          <h2 className="text-xl font-bold mt-4 text-gray-900 dark:text-white">Payment Method</h2>
          <div className="mt-2">
            {[
              { id: "credit_card", label: "Credit/Debit Card", icon: <AiOutlineCreditCard className="text-xl" /> },
              { id: "paypal", label: "PayPal", icon: <FaPaypal className="text-xl text-blue-500" /> },

              { id: "cod", label: "Cash on Delivery", icon: <AiOutlineHome className="text-xl" /> },
            ].map((method) => (
              <label
                key={method.id}
                className={`flex items-center cursor-pointer p-2 rounded-md ${
                  paymentMethod === method.id ? "bg-blue-100 dark:bg-blue-800" : "bg-gray-100 dark:bg-gray-800"
                } hover:bg-blue-200 dark:hover:bg-blue-700 transition mt-2`}
                onClick={() => setPaymentMethod(method.id)}
              >
                <input type="radio" value={method.id} checked={paymentMethod === method.id} className="hidden" />
                <div className="flex items-center space-x-3">
                  <span className="text-blue-600 dark:text-blue-300">{method.icon}</span>
                  <span className="text-gray-900 dark:text-white">{method.label}</span>
                </div>
              </label>
            ))}
          </div>

          {/* Place Order Button */}
          <motion.button
            onClick={handleOrder}
            className="w-full mt-4 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition flex items-center justify-center"
            whileTap={{ scale: 0.95 }}
          >
            <BsFillCartCheckFill className="mr-2" /> Place Order
          </motion.button>

          {/* Back to Cart */}
          <Link href="/cart">
            <motion.button
              className="w-full mt-2 bg-gray-400 text-white py-2 rounded-md hover:bg-gray-500 transition"
              whileHover={{ scale: 1.02 }}
            >
              Back to Cart
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
