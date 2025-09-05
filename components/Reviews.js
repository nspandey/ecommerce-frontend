const Reviews = () => {
    const reviews = [
      { id: 1, name: "Alice", rating: 5, comment: "Great product! Highly recommend." },
      { id: 2, name: "John", rating: 4, comment: "Good value for the price." },
    ];
  
    return (
      <div className="mt-12">
        <h2 className="text-2xl font-bold">Customer Reviews</h2>
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div key={review.id} className="mt-4 p-4 border rounded-lg shadow-sm">
              <h4 className="font-semibold">{review.name}</h4>
              <p className="text-yellow-500">{"⭐".repeat(review.rating)}</p>
              <p className="text-gray-600">{review.comment}</p>
            </div>
          ))
        ) : (
          <p className="mt-4 text-gray-500">No reviews yet. Be the first to review this product!</p>
        )}
      </div>
    );
  };
  
  export default Reviews;
  