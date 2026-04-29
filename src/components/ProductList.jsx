import { useEffect, useMemo, useState } from "react";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const itemsPerPage = 4;

  // Fetch once
  useEffect(() => {
    const fetchApi = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
          throw new Error("Error fecthing products");
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchApi();
  }, []);

  //filter + sort
  const processedProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    if (sortOrder === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, searchTerm, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(processedProducts.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentProducts = processedProducts.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  // reset page when search/ sort change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortOrder]);

  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };
  const handlePrev = () => {
    setCurrentPage((prev) => prev - 1);
  };

  return (
    <div>
      <h1>Product List</h1>
      <input
        type="text"
        placeholder="Search product..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="default">Default</option>
        <option value="low">Lowest Price</option>
        <option value="high">Highest Price</option>
      </select>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      {!loading && !error && (
        <>
          {currentProducts.length === 0 ? (
            <p>No products found</p>
          ) : (
            <ul>
              {currentProducts.map((product) => (
                <li key={product.id}>
                  {product.title} - ${product.price.toFixed(2)}
                </li>
              ))}
            </ul>
          )}

          {totalPages > 0 && (
            <div>
              <button onClick={handlePrev} disabled={currentPage === 1}>
                Prev
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                onClick={handleNext}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ProductList;
