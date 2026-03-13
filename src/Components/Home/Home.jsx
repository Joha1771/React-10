import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../config/axios";

const Home = () => {
  const [AllProducts, setAllProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const res = await api.get("/products");
        setAllProducts(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };
    getProducts();
  }, []);
  return (
    <section className="py-10">
      <div className="container px-4 mx-auto">
        <h1 className="mb-8 text-3xl font-bold text-center">Our Products</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {AllProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="overflow-hidden transition-shadow duration-300 bg-white rounded-lg shadow-lg hover:shadow-xl block"
            >
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src={`${import.meta.env.VITE_API_URL}${product.image}`}
                  alt={product.name}
                  className="object-cover w-full h-48"
                />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">{product.name}</h3>
                <p className="mb-4 text-gray-600">{product.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="mr-1 text-yellow-500">Rating: </span>
                    <span className="text-sm text-gray-700">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-green-600">
                    ${product.price}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Stock: {product.stock}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
