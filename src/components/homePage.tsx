import React, { useEffect } from "react";
import * as AOS from "aos";
import "aos/dist/aos.css";
import { Footer } from "./footer";
import { products } from "./products/products";
import { AboutUs } from "./aboutUs";
import Header from "./header";
import { Contact } from "./contact";
import ProductsSection from "./productsPage";

const HomePage: React.FC = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <Header />

      {/* Hero Section */}
      <section
        id="hero"
        className="h-screen relative flex justify-center items-center px-6 md:px-12 text-center"
      >
        {/* Background Image with Opacity */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://www.dripworks.com/content/green-beans-banner.jpg')",
            opacity: 0.2,
          }}
        ></div>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-green-700 opacity-70"></div>

        {/* Text Content */}
        <div className="relative max-w-3xl z-10 text-white">
          <h2
            data-aos="fade-up"
            className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg"
          >
            Growing Fresh Beans for a Healthier Future
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-lg md:text-2xl mb-8 drop-shadow-md"
          >
            We provide high-quality, fresh beans straight from our farms to your
            table — nourishing communities with every harvest.
          </p>
          <a
            href="#products"
            data-aos="fade-up"
            data-aos-delay="400"
            className="inline-block bg-white text-green-700 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-green-100 transform hover:scale-105 transition"
          >
            Explore Our Beans
          </a>
        </div>
      </section>

      {/* About Section */}
      <AboutUs />

      {/* Products Section */}
      <ProductsSection products={products} />

      {/* Why Choose Us */}
      <section id="whyus" className="py-20 bg-green-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <h3 data-aos="fade-up" className="text-3xl font-bold mb-12">
            Why Choose Us
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Sustainable Farming",
                desc: "Eco-friendly practices that protect nature.",
              },
              {
                title: "High Quality",
                desc: "Beans carefully selected for taste and nutrition.",
              },
              {
                title: "Community Support",
                desc: "Empowering local farmers and families.",
              },
            ].map((reason, i) => (
              <div
                key={i}
                data-aos="zoom-in"
                data-aos-delay={i * 200}
                className="p-8 bg-green-600 rounded-2xl shadow-lg hover:bg-green-500 transition"
              >
                <h4 className="text-xl font-semibold mb-4">{reason.title}</h4>
                <p>{reason.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
