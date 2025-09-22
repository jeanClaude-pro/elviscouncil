function About() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Main Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-[#7B2C2C] mb-4">About Paul Wangari</h2>
          <p className="text-lg text-gray-700">
            Counselling Psychologist, Motivational Speaker, and Author.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div>
            <p className="text-lg text-gray-700 mb-8">
              Paul blends professional training with a warm, practical approach that meets 
              clients where they are and equips them to move forward with confidence.
            </p>

            {/* Features List */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <span className="text-[#F4D35E] mr-3 mt-1">•</span>
                <span className="text-gray-700">Confidential, client-centred therapy</span>
              </div>
              <div className="flex items-start">
                <span className="text-[#F4D35E] mr-3 mt-1">•</span>
                <span className="text-gray-700">Evidence-informed tools and resources</span>
              </div>
              <div className="flex items-start">
                <span className="text-[#F4D35E] mr-3 mt-1">•</span>
                <span className="text-gray-700">Flexible sessions: in-person or virtual</span>
              </div>
            </div>

            {/* Quote */}
            <div className="bg-[#F8F5F0] p-6 rounded-lg border-l-4 border-[#F4D35E]">
              <p className="text-lg italic text-gray-700 mb-4">
                "Our work is to help you discover resilience, restore relationships, and chart a hopeful path."
              </p>
              <p className="font-semibold text-[#7B2C2C]">— Shaping Destinies</p>
            </div>
          </div>

          {/* Right Side - Image/Placeholder */}
          <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="w-32 h-32 bg-[#7B2C2C] rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-4xl">PW</span>
              </div>
              <p className="text-gray-600">Paul Wangari</p>
              <p className="text-sm text-gray-500">Counselling Psychologist</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;