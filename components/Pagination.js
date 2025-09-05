const Pagination = ({ totalProducts, productsPerPage, currentPage, setCurrentPage }) => {
    const totalPages = Math.ceil(totalProducts / productsPerPage);
  
    return (
      <div className="mt-6 flex justify-center space-x-2">
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={`px-4 py-2 rounded-md ${currentPage === index + 1 ? "bg-blue-600 text-white" : "bg-gray-200"}`}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    );
  };
  
  export default Pagination;
  