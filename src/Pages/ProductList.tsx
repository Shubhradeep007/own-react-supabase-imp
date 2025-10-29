import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/utils/Redux";
import { productListThunk } from "../hooks/Redux-toolkit/Product/productSlice";


const ProductList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { products, loading, error } = useAppSelector(
    (state) => state.products
  );
  const [imageError, setImageError] = useState<{ [key: string]: boolean }>(
    {}
  );

  useEffect(() => {
    // Fetch products when component mounts
    const fetchProducts = async () => {
      try {
        await dispatch(productListThunk()).unwrap();
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };

    fetchProducts();
  }, [dispatch]);

  const formatDate = (d?: string | null): string => {
    if (!d) return "";
    try {
      return new Date(d).toLocaleDateString();
    } catch (err) {
      return "";
    }
  };

  const placeholder =
    "https://via.placeholder.com/400x300.png?text=No+Image";

  const handleImageError = (productId: string) => {
    setImageError((prev) => ({
      ...prev,
      [productId]: true,
    }));
  };

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Products</h2>
        <p className="text-sm text-gray-500">
          {products.length} item{products.length !== 1 ? "s" : ""}
        </p>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin" />
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-700 p-3 rounded mb-6">{error}</div>
      )}

      {!loading && products.length === 0 && (
        <div className="text-center text-gray-500 py-12">
          No products found.
        </div>
      )}

      <section className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product: Product) => {
          const productId = product.id || `${product.name}-${Date.now()}`;
          return (
            <article
              key={productId}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="h-48 bg-gray-100 overflow-hidden">
                <img
                  src={
                    imageError[productId]
                      ? placeholder
                      : product.image || placeholder
                  }
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={() => handleImageError(productId)}
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-medium text-gray-800">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600 line-clamp-3">
                  {product.desc || "No description provided."}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-indigo-600 font-semibold">
                    ${product.price}
                  </span>
                  <span className="text-xs text-gray-400">
                    {formatDate(product.created_at)}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
};

export default ProductList;