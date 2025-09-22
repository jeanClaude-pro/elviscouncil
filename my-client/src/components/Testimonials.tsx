function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "Paul helped us communicate again. We left each session with practical steps. Highly recommend.",
      author: "A & J",
      service: "Couples Therapy",
      avatar: "👫",
      gradient: "from-purple-100 to-pink-100"
    },
    {
      id: 2,
      quote: "The sessions were safe and empowering. I learned tools I still use every day.",
      author: "M.W.",
      service: "Individual Counselling",
      avatar: "🙋‍♀️",
      gradient: "from-blue-100 to-cyan-100"
    },
    {
      id: 3,
      quote: "Paul's guidance helped our teenager build confidence and purpose. Truly transformative.",
      author: "The K Family",
      service: "Youth Empowerment",
      avatar: "👨‍👩‍👧‍👦",
      gradient: "from-green-100 to-emerald-100"
    }
  ];

  return (
    <section className="bg-gradient-to-br from-gray-50 to-gray-100 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#7B2C2C] mb-4">
            What Clients Say
          </h2>
          <div className="w-24 h-1 bg-[#F4D35E] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real stories of growth, healing, and transformation from those who've walked the journey
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="group relative"
            >
              {/* Main Card */}
              <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2 h-full flex flex-col relative overflow-hidden`}>
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#F4D35E] to-[#7B2C2C] rounded-bl-2xl opacity-10"></div>
                
                {/* Quote Icon */}
                <div className="text-4xl text-[#7B2C2C] opacity-20 mb-4">"</div>
                
                {/* Quote Text */}
                <p className="text-gray-700 text-lg leading-relaxed mb-6 flex-grow">
                  {testimonial.quote}
                </p>
                
                {/* Author Info */}
                <div className="flex items-center space-x-4 pt-4 border-t border-gray-100">
                  <div className="text-3xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-[#7B2C2C] font-medium">{testimonial.service}</p>
                  </div>
                </div>
                
                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#F4D35E] transition-all duration-300 pointer-events-none"></div>
              </div>
              
              {/* Floating Decorative Element */}
              <div className={`absolute -z-10 w-32 h-32 rounded-full bg-gradient-to-r ${testimonial.gradient} opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-300 -top-8 -right-8`}></div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-[#7B2C2C]">200+</div>
              <p className="text-gray-600">Clients Helped</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#7B2C2C]">98%</div>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#7B2C2C]">5+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Ready to begin your journey?</p>
          <a
            href="/book"
            className="inline-block bg-[#7B2C2C] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#6a2525] transition-colors duration-300 shadow-lg hover:shadow-xl"
          >
            Start Your Transformation
          </a>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;