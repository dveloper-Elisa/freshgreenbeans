import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";

export const Contact = ()=>{
return <section id="contact" className="py-20 bg-gray-50">
  <div className="container mx-auto px-6">
    <h3
      data-aos="fade-up"
      className="text-3xl font-bold text-green-700 text-center mb-12"
    >
      Get in Touch
    </h3>

    <div className="flex flex-col md:flex-row gap-12">
      {/* Left Side: Contact Info */}
      <div
        data-aos="fade-right"
        className="flex-1 bg-white shadow-lg rounded-2xl p-8 space-y-6"
      >
        <h4 className="text-2xl font-semibold text-green-700 mb-4">Contact Info</h4>
        <p className="text-gray-600">
          Have questions or want to place an order? Reach out to us through any of the following:
        </p>

        <div className="flex items-center space-x-4 text-gray-700">
          <FaEnvelope className="text-green-700 w-6 h-6" />
          <span>dufitumukizadavid@gmail.com</span>
        </div>
        <div className="flex items-center space-x-4 text-gray-700">
          <FaPhone className="text-green-700 w-6 h-6" />
          <span>+250 788 743 834</span>
        </div>
        <div className="flex items-center space-x-4 text-gray-700">
          <FaWhatsapp className="text-green-700 w-6 h-6" />
          <span>+250 788 743 834</span>
        </div>

        <p className="text-gray-500 mt-4 italic">
          "Growing fresh beans for a healthier tomorrow."
        </p>
      </div>

      {/* Right Side: Contact Form */}
      <div
        data-aos="fade-left"
        className="flex-1 bg-white shadow-lg rounded-2xl p-8 space-y-4"
      >
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-green-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-green-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full border border-green-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          ></textarea>
          <button
            type="submit"
            className="bg-green-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-800 transition w-full"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  </div>
</section>
}
