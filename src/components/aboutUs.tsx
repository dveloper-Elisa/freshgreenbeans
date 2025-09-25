import { FaBullseye, FaEye, FaFlag } from "react-icons/fa";



export const AboutUs = () =>{
return <section id="about" className="py-20 bg-gray-50">
  <div className="container mx-auto px-6 text-center">
    {/* Heading */}
    <h3
      data-aos="fade-up"
      className="text-3xl font-bold text-green-700 mb-6"
    >
      About Us
    </h3>

    {/* Intro Paragraph */}
    <p
      data-aos="fade-up"
      data-aos-delay="200"
      className="max-w-3xl mx-auto text-lg text-gray-600 mb-12"
    >
      At <span className="font-semibold text-green-700">Fresh Beans</span>, we are committed to cultivating premium beans through sustainable farming practices. 
      We believe in empowering local farmers, promoting healthy lifestyles, and delivering quality products that bring people together.
    </p>

    {/* Mission, Vision, Goals */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-left">
      {/* Mission */}
      <div
        data-aos="fade-up"
        data-aos-delay="300"
        className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition"
      >
        <div className="flex items-center mb-4">
          <FaBullseye className="text-green-600 text-3xl mr-3" />
          <h4 className="text-xl font-semibold text-green-700">Our Mission</h4>
        </div>
        <p className="text-gray-600">
          To deliver fresh, healthy, and sustainably grown beans while improving 
          the livelihoods of local farmers and nourishing communities worldwide.
        </p>
      </div>

      {/* Vision */}
      <div
        data-aos="fade-up"
        data-aos-delay="400"
        className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition"
      >
        <div className="flex items-center mb-4">
          <FaEye className="text-green-600 text-3xl mr-3" />
          <h4 className="text-xl font-semibold text-green-700">Our Vision</h4>
        </div>
        <p className="text-gray-600">
          To be a leading provider of eco-friendly, nutritious, and premium beans, 
          recognized for innovation, sustainability, and positive social impact.
        </p>
      </div>

      {/* Goals */}
      <div
        data-aos="fade-up"
        data-aos-delay="500"
        className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-2xl transition"
      >
        <div className="flex items-center mb-4">
          <FaFlag className="text-green-600 text-3xl mr-3" />
          <h4 className="text-xl font-semibold text-green-700">Our Goals</h4>
        </div>
        <p className="text-gray-600">
          To expand sustainable farming, empower rural communities, and provide 
          premium-quality beans that inspire healthier choices for generations to come.
        </p>
      </div>
    </div>
  </div>
</section>
}