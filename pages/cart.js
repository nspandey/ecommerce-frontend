import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { AiOutlineMinus, AiOutlinePlus, AiFillDelete } from "react-icons/ai";
import { BsFillCartXFill } from "react-icons/bs";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Laptop", price: 999, quantity: 1, image: "/images/laptop.jpg" },
    { id: 2, name: "Smartphone", price: 699, quantity: 1, image: "/images/smartphone.jpg" },
  ]);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [shippingCost, setShippingCost] = useState(15);

  const updateQuantity = (id, newQuantity) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item))
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const applyCoupon = () => {
    if (coupon === "SAVE10") {
      setDiscount(0.1);
    } else {
      setDiscount(0);
    }
  };

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const tax = (subtotal - discountAmount) * 0.05;
  const total = subtotal - discountAmount + tax + shippingCost;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center">🛒 Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center mt-6 text-gray-500">
          <BsFillCartXFill className="mx-auto text-6xl text-gray-400" />
          <p className="mt-4">Your cart is empty.</p>
          <Link href="/shop">
            <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Go to Shop
            </button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <motion.div 
                key={item.id} 
                className="flex items-center border p-4 rounded-lg shadow-sm bg-white dark:bg-gray-900"
                whileHover={{ scale: 1.02 }}
              >
                <Image src={item.image} alt={item.name} width={80} height={80} className="rounded-md" />
                <div className="ml-4 flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400">${item.price.toFixed(2)}</p>
                  <div className="flex items-center mt-2 space-x-2">
                    <button
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="p-2 bg-gray-200 rounded-md hover:bg-gray-300"
                    >
                      <AiOutlineMinus />
                    </button>
                    <span className="px-4">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 bg-gray-200 rounded-md hover:bg-gray-300"
                    >
                      <AiOutlinePlus />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="ml-4 p-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                  <AiFillDelete />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="border p-6 rounded-lg shadow-md bg-white dark:bg-gray-900">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Order Summary</h2>
            <p className="flex justify-between text-gray-700 dark:text-gray-300">
              <span>Subtotal:</span> <span>${subtotal.toFixed(2)}</span>
            </p>
            {discount > 0 && (
              <p className="flex justify-between text-green-500">
                <span>Discount:</span> <span>-${discountAmount.toFixed(2)}</span>
              </p>
            )}
            <p className="flex justify-between text-gray-700 dark:text-gray-300">
              <span>Tax (5%):</span> <span>${tax.toFixed(2)}</span>
            </p>
            <p className="flex justify-between text-gray-700 dark:text-gray-300">
              <span>Shipping:</span> <span>${shippingCost.toFixed(2)}</span>
            </p>
            <p className="flex justify-between font-semibold text-lg mt-2 text-gray-900 dark:text-white">
              <span>Total:</span> <span>${total.toFixed(2)}</span>
            </p>

            {/* Coupon Code */}
            <div className="mt-4">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter coupon code"
                className="w-full p-2 border rounded-md dark:bg-gray-800 dark:text-white"
              />
              <button 
                onClick={applyCoupon} 
                className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
              >
                Apply Coupon
              </button>
              {coupon && (
                <p className={`text-sm mt-1 ${discount > 0 ? "text-green-500" : "text-red-500"}`}>
                  {discount > 0 ? "Coupon applied! 🎉" : "Invalid coupon code."}
                </p>
              )}
            </div>

            {/* Checkout & Go to Shop Buttons */}
            <div className="flex flex-col gap-3 mt-4">
              <Link href="/checkout">
                <motion.button 
                  className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
                  whileTap={{ scale: 0.95 }}
                >
                  Proceed to Checkout
                </motion.button>
              </Link>

              <Link href="/shop">
                <motion.button 
                  className="w-full bg-gray-700 text-white py-2 rounded-md hover:bg-gray-800 transition"
                  whileTap={{ scale: 0.95 }}
                >
                  Go to Shop
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
