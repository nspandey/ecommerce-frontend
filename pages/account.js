import { useState } from "react";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

const Account = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 to-purple-500">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg max-w-sm w-full"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        {/* Social Login Buttons */}
        <div className="flex space-x-4 mt-4">
          <button className="flex-1 flex items-center justify-center bg-white text-gray-700 border p-2 rounded-md shadow-md hover:bg-gray-100">
            <FcGoogle className="mr-2" size={20} />
            Google
          </button>
          <button className="flex-1 flex items-center justify-center bg-blue-600 text-white p-2 rounded-md shadow-md hover:bg-blue-700">
            <FaFacebook className="mr-2" size={20} />
            Facebook
          </button>
        </div>

        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-gray-500">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Form Fields */}
        <form className="space-y-4">
          {!isLogin && (
            <input type="text" placeholder="Full Name" className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400" required />
          )}
          <input type="email" placeholder="Email" className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400" required />
          <input type="password" placeholder="Password" className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-400" required />

          <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-md shadow-md hover:bg-blue-700 transition">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Toggle Login/Signup */}
        <p className="text-center mt-4 text-gray-600 dark:text-gray-300">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button className="text-blue-500 font-semibold hover:underline" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Account;
