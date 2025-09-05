import { useState } from "react";

const OrderTracking = () => {
  const [orderId, setOrderId] = useState("");
  const [orderDetails, setOrderDetails] = useState(null);
  const [error, setError] = useState("");

  const mockOrders = {
    "12345": {
      id: "12345",
      status: "Shipped",
      estimatedDelivery: "Feb 28, 2025",
      items: [
        { id: 1, name: "Laptop", price: 999, quantity: 1 },
        { id: 2, name: "Smartphone", price: 699, quantity: 1 },
      ],
      total: 1698,
      paymentMethod: "Credit Card",
      shippingAddress: "123 Main St, New York, USA",
    },
    "67890": {
      id: "67890",
      status: "Processing",
      estimatedDelivery: "March 3, 2025",
      items: [
        { id: 3, name: "Headphones", price: 199, quantity: 1 },
      ],
      total: 199,
      paymentMethod: "PayPal",
      shippingAddress: "456 Elm St, Los Angeles, USA",
    },
  };

  const trackOrder = () => {
    if (mockOrders[orderId]) {
      setOrderDetails(mockOrders[orderId]);
      setError("");
    } else {
      setError("Order not found. Please check your Order ID.");
      setOrderDetails(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-center">Track Your Order</h1>
      
      {/* Order ID Input */}
      <div className="mt-6 flex flex-col items-center">
        <input
          type="text"
          placeholder="Enter your Order ID"
          className="w-full p-3 border rounded-md"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
        />
        <button
          onClick={trackOrder}
          className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-md"
        >
          Track Order
        </button>
      </div>

      {/* Order Details */}
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
      {orderDetails && (
        <div className="mt-8 p-6 border rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-2">Order ID: {orderDetails.id}</h2>
          <p className="text-gray-600 mb-2"><strong>Status:</strong> {orderDetails.status}</p>
          <p className="text-gray-600 mb-2"><strong>Estimated Delivery:</strong> {orderDetails.estimatedDelivery}</p>
          <p className="text-gray-600 mb-2"><strong>Shipping Address:</strong> {orderDetails.shippingAddress}</p>
          <p className="text-gray-600 mb-2"><strong>Payment Method:</strong> {orderDetails.paymentMethod}</p>

          {/* Order Items */}
          <h3 className="text-xl font-bold mt-4">Items:</h3>
          {orderDetails.items.map((item) => (
            <div key={item.id} className="flex justify-between mt-2">
              <span>{item.name} (x{item.quantity})</span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
          
          <hr className="my-3" />
          <p className="flex justify-between text-lg font-semibold">
            <span>Total:</span> <span>${orderDetails.total}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default OrderTracking;
