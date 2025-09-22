function Contact() {
  return (
    <section className="bg-gradient-to-br from-gray-900 to-[#7B2C2C] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-[#F4D35E] bg-clip-text text-transparent">
            Shaping Destinies Consultancy
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Confidential, compassionate counselling and motivational speaking
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email Card */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-[#F4D35E] transition-all duration-300 hover:transform hover:scale-105 min-w-0">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#F4D35E] text-[#7B2C2C] p-3 rounded-2xl flex-shrink-0">
                    <span className="text-2xl">✉️</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-200 mb-2">Email</h3>
                    <a 
                      href="mailto:info@shapingdestinies.org" 
                      className="text-white hover:text-[#F4D35E] transition-colors text-lg break-all whitespace-normal word-wrap break-words"
                    >
                      info@shapingdestinies.org
                    </a>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:border-[#F4D35E] transition-all duration-300 hover:transform hover:scale-105 min-w-0">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#F4D35E] text-[#7B2C2C] p-3 rounded-2xl flex-shrink-0">
                    <span className="text-2xl">📞</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-gray-200 mb-2">Phone</h3>
                    <a 
                      href="tel:+254700000000" 
                      className="text-white hover:text-[#F4D35E] transition-colors text-lg break-all whitespace-normal"
                    >
                      +254 700 000 000
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Location & Hours */}
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-6 text-[#F4D35E]">📍 Location & Hours</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold">Nairobi Office</h4>
                  <p className="text-gray-300">Available for in-person sessions</p>
                </div>
                <div>
                  <h4 className="font-semibold">Virtual Sessions</h4>
                  <p className="text-gray-300">Available worldwide via secure video</p>
                </div>
                <div>
                  <h4 className="font-semibold">Flexible Scheduling</h4>
                  <p className="text-gray-300">Weekdays & Weekends available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Quick Links */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-8 text-[#F4D35E]">Quick Links</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Services */}
              <a 
                href="/services" 
                className="group flex items-center space-x-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
              >
                <div className="bg-[#F4D35E] text-[#7B2C2C] p-2 rounded-lg group-hover:scale-110 transition-transform flex-shrink-0">
                  <span className="text-xl">💼</span>
                </div>
                <span className="font-semibold group-hover:text-[#F4D35E] transition-colors whitespace-nowrap">Services</span>
              </a>

              {/* Testimonials */}
              <a 
                href="/testimonials" 
                className="group flex items-center space-x-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
              >
                <div className="bg-[#F4D35E] text-[#7B2C2C] p-2 rounded-lg group-hover:scale-110 transition-transform flex-shrink-0">
                  <span className="text-xl">⭐</span>
                </div>
                <span className="font-semibold group-hover:text-[#F4D35E] transition-colors whitespace-nowrap">Testimonials</span>
              </a>

              {/* Book a Session */}
              <a 
                href="/book" 
                className="group flex items-center space-x-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
              >
                <div className="bg-[#F4D35E] text-[#7B2C2C] p-2 rounded-lg group-hover:scale-110 transition-transform flex-shrink-0">
                  <span className="text-xl">📅</span>
                </div>
                <span className="font-semibold group-hover:text-[#F4D35E] transition-colors whitespace-nowrap">Book a Session</span>
              </a>

              {/* Privacy & Confidentiality */}
              <a 
                href="/privacy" 
                className="group flex items-center space-x-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 min-w-0"
              >
                <div className="bg-[#F4D35E] text-[#7B2C2C] p-2 rounded-lg group-hover:scale-110 transition-transform flex-shrink-0">
                  <span className="text-xl">🔒</span>
                </div>
                <span className="font-semibold group-hover:text-[#F4D35E] transition-colors break-words whitespace-normal">
                  Privacy & Confidentiality
                </span>
              </a>
            </div>

            {/* Emergency Notice */}
            <div className="mt-8 p-4 bg-red-500/20 border border-red-400/30 rounded-xl">
              <p className="text-sm text-center">
                <span className="font-semibold">For emergencies:</span> Please contact local emergency services immediately
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 pt-8 border-t border-white/20">
          <p className="text-gray-300 mb-6">Ready to begin your journey?</p>
          <a
            href="/book"
            className="inline-block bg-gradient-to-r from-[#F4D35E] to-yellow-400 text-[#7B2C2C] px-8 py-4 rounded-full font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-lg"
          >
            Start Your Transformation Today
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;