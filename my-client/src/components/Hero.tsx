import logo from "../assets/worklogo.png";
import backgroundImage from "../assets/hero-background.jpg"; // Add your image path

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-16 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt="Background"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-[#7B2C2C] bg-opacity-70 mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-white">
          <span className="block">Individuals & Families</span>
          <span className="text-[#F4D35E]">Shaping Their Destinies</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-8">
          Personal and family counselling, motivational talks, and youth
          empowerment led by Paul Wangari
        </p>

        {/* Description */}
        <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">
          Delivered with empathy, confidentiality, and practical tools for growth.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="/book"
            className="bg-[#F4D35E] text-black px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-colors text-lg"
          >
            Book a Session
          </a>
          <a
            href="/services"
            className="border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors text-lg"
          >
            Explore Services
          </a>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-[#8B3A3A] bg-opacity-90 backdrop-blur-sm p-6 rounded-lg border border-white border-opacity-20">
            <div className="text-3xl mb-2">🔒</div>
            <h3 className="font-semibold text-lg mb-2 text-white">Confidential</h3>
            <p className="text-gray-300">Private and secure sessions</p>
          </div>
          
          <div className="bg-[#8B3A3A] bg-opacity-90 backdrop-blur-sm p-6 rounded-lg border border-white border-opacity-20">
            <div className="text-3xl mb-2">💛</div>
            <h3 className="font-semibold text-lg mb-2 text-white">Compassionate</h3>
            <p className="text-gray-300">Empathetic and understanding approach</p>
          </div>
          
          <div className="bg-[#8B3A3A] bg-opacity-90 backdrop-blur-sm p-6 rounded-lg border border-white border-opacity-20">
            <div className="text-3xl mb-2">📘</div>
            <h3 className="font-semibold text-lg mb-2 text-white">Evidence-informed</h3>
            <p className="text-gray-300">Research-based methods and tools</p>
          </div>
        </div>

        {/* Profile Section */}
        <div className="mt-16 flex flex-col items-center">
          <div className="bg-[#8B3A3A] bg-opacity-90 backdrop-blur-sm rounded-full p-4 mb-4 border border-white border-opacity-20">
            <img
              src={logo}
              alt="Paul Wangari"
              className="w-24 h-24 rounded-full object-cover"
            />
          </div>
          <p className="text-xl font-semibold text-white">Paul Wangari</p>
          <p className="text-gray-300">Counsellor & Motivational Speaker</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;