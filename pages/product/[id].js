import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AiFillStar, AiOutlineStar, AiOutlineHeart, AiFillHeart, AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";

const ProductDetails = () => {
  const router = useRouter();
  const { id } = router.query;
  const [product, setProduct] = useState(null);
  const [wishlist, setWishlist] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    // Simulated product data (Replace with API call later)
    const fakeProducts = [
      { 
        id: "1", 
        name: "Laptop", 
        price: 999, 
        description: "High-performance laptop", 
        stock: 5, 
        images: ["/images/product1.jpg", "/images/small-product2.jpg", "/images/small-product3.jpg"], 
        rating: 4.5 
      },
      { 
        id: "2", 
        name: "Smartphone", 
        price: 699, 
        description: "Latest smartphone with amazing features", 
        stock: 10, 
        images: ["/images/product2.jpg", "/images/small-product2-1.jpg", "/images/small-product2-2.jpg"], 
        rating: 4.2 
      },
      { 
        id: "3", 
        name: "T-Shirt", 
        price: 29, 
        description: "Comfortable cotton t-shirt", 
        stock: 20, 
        images: ["/product3.jpg"], 
        rating: 4.8 
      },
    ];

    const selectedProduct = fakeProducts.find((p) => p.id === id);
    setProduct(selectedProduct);
    if (selectedProduct) setSelectedImage(selectedProduct.images[0]);
  }, [id]);

  if (!product) return <p className="text-center py-12">Loading product details...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Image Gallery */}
      <div className="flex flex-col items-center">
        <motion.div 
          className="w-full max-w-lg bg-white dark:bg-gray-900 p-4 rounded-lg shadow-md"
          whileHover={{ scale: 1.02 }}
        >
          <Image src={selectedImage} alt={product.name} width={500} height={500} className="rounded-lg" />
        </motion.div>
        {/* Thumbnails */}
        <div className="flex mt-4 space-x-2">
          {product.images.map((img, index) => (
            <Image 
              key={index} 
              src={img} 
              alt="Thumbnail" 
              width={80} 
              height={80} 
              className={`cursor-pointer rounded-md border-2 ${
                selectedImage === img ? "border-blue-600" : "border-gray-300"
              }`}
              onClick={() => setSelectedImage(img)}
            />
          ))}
        </div>
      </div>

      {/* Product Details */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{product.name}</h1>
        <div className="flex items-center mt-2">
          <span className="text-xl font-semibold text-gray-700 dark:text-gray-300">${product.price}</span>
          <div className="ml-4 flex">
            {[...Array(5)].map((_, i) => (
              i < Math.floor(product.rating) ? (
                <AiFillStar key={i} className="text-yellow-500 text-lg" />
              ) : (
                <AiOutlineStar key={i} className="text-gray-400 text-lg" />
              )
            ))}
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mt-4">{product.description}</p>
        <p className={`mt-4 font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
          {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
        </p>

        {/* Quantity Selector with Increment & Decrement */}
        <div className="flex items-center mt-4">
          <label className="mr-2 font-medium">Quantity:</label>
          <div className="flex items-center border rounded-md">
            <button
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              className="p-2 bg-gray-200 hover:bg-gray-300 rounded-l-md"
            >
              <AiOutlineMinus />
            </button>
            <span className="px-4 py-2">{quantity}</span>
            <button
              onClick={() => setQuantity((prev) => Math.min(product.stock, prev + 1))}
              className="p-2 bg-gray-200 hover:bg-gray-300 rounded-r-md"
            >
              <AiOutlinePlus />
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex space-x-4">
          <motion.button 
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            whileTap={{ scale: 0.95 }}
          >
            Add to Cart
          </motion.button>
          <motion.button 
            className={`px-6 py-2 rounded-md flex items-center ${
              wishlist ? "bg-red-500 text-white" : "bg-gray-300 text-black"
            }`}
            onClick={() => setWishlist(!wishlist)}
            whileTap={{ scale: 0.95 }}
          >
            {wishlist ? <AiFillHeart className="mr-2 text-lg" /> : <AiOutlineHeart className="mr-2 text-lg" />}
            {wishlist ? "Wishlisted" : "Add to Wishlist"}
          </motion.button>
        </div>

        {/* Social Sharing */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold">Share this product:</h3>
          <div className="flex space-x-3 mt-2">
            <Link href={`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-md flex items-center">
                <FaFacebookF className="mr-2" /> Facebook
              </button>
            </Link>
            <Link href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`} target="_blank">
              <button className="px-4 py-2 bg-blue-400 text-white rounded-md flex items-center">
                <FaTwitter className="mr-2" /> Twitter
              </button>
            </Link>
            <Link href={`https://api.whatsapp.com/send?text=${encodeURIComponent(window.location.href)}`} target="_blank">
              <button className="px-4 py-2 bg-green-500 text-white rounded-md flex items-center">
                <FaWhatsapp className="mr-2" /> WhatsApp
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
