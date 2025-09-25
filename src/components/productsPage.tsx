import React, { useState } from "react";

const ProductsSection: React.FC<{ products: any[] }> = ({ products }) => {
  const [showAll, setShowAll] = useState(false);

  const displayedProducts = showAll ? products : products.slice(0, 6);

  return (
    <section id="products" className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h3
          data-aos="fade-up"
          className="text-3xl font-bold text-green-700 mb-12"
        >
          Our Products
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          {displayedProducts.map((product, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 200}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-semibold text-green-700 mb-2">
                  {product.title}
                </h4>
                <p className="text-gray-600 text-sm">{product.description}</p>
              </div>
            </div>
          ))}
        </div>

        {products.length > 6 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="mt-8 bg-green-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-800 transition"
          >
            {showAll ? "View Less" : "View More"}
          </button>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
