import { FaEnvelope, FaPhone, FaWhatsapp, FaLeaf } from "react-icons/fa";

export const Footer = () => {
    return <footer className="bg-green-800 text-white mt-16">
  <div className="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-8 text-center md:text-left">
    
    {/* Company Logo / Name */}
    <div className="flex flex-col items-center md:items-start">
      <div className="flex items-center gap-2 mb-4">
        <FaLeaf className="text-3xl text-green-300" />
        <h2 className="text-2xl font-bold">Green Gold Farms Ltd</h2>
      </div>
      <p className="text-gray-200 max-w-xs">
        “Growing health, nourishing lives – one bean at a time.”  
      </p>
    </div>

    {/* Contact Info */}
    <div>
      <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
      <ul className="space-y-2 text-gray-200">
        <li className="flex items-center gap-2 justify-center md:justify-start">
          <FaEnvelope className="text-green-300" />
          <a href="mailto:dufitumukizadavid@gmail.com" className="hover:text-green-100">
            dufitumukizadavid@gmail.com
          </a>
        </li>
        <li className="flex items-center gap-2 justify-center md:justify-start">
          <FaPhone className="text-green-300" />
          <a href="tel:+250788743834" className="hover:text-green-100">
            +250 788 743 834
          </a>
        </li>
        <li className="flex items-center gap-2 justify-center md:justify-start">
          <FaWhatsapp className="text-green-300" />
          <a
            href="https://wa.me/250788743834"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-100"
          >
            WhatsApp: +250 788 743 834
          </a>
        </li>
      </ul>
    </div>

    {/* Motivational Section */}
    <div className="flex flex-col justify-center items-center md:items-start">
      <h3 className="text-lg font-semibold mb-4">Our Vision</h3>
      <p className="text-gray-200 max-w-sm">
        Together, we cultivate sustainability, empower communities,  
        and deliver fresh, organic beans that inspire a healthier tomorrow.  
      </p>
    </div>
  </div>

  {/* Bottom Line */}
  <div className="border-t border-green-600 mt-8 text-center py-4 text-gray-300 text-sm">
    &copy; {new Date().getFullYear()} Green Gold Farms Ltd. All rights reserved.
  </div>
</footer>
}