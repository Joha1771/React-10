import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../config/axios";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    getProduct();
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <section className="py-10">
      <div className="container px-4 mx-auto">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="aspect-w-16 aspect-h-9">
            <img
              src={`${import.meta.env.VITE_API_URL}${product.image}`}
              alt={product.name}
              className="object-cover w-full h-64"
            />
          </div>
          <div className="p-6">
            <h1 className="mb-4 text-3xl font-bold">{product.name}</h1>
            <p className="mb-4 text-gray-600">{product.description}</p>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <span className="mr-1 text-yellow-500">Rating: </span>
                <span className="text-sm text-gray-700">{product.rating}</span>
              </div>
              <span className="text-2xl font-bold text-green-600">
                ${product.price}
              </span>
            </div>
            <p className="text-sm text-gray-500">Stock: {product.stock}</p>
            <p className="text-sm text-gray-500">
              Category: {product.category}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
