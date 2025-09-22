function BookingCTA() {
  return (
    <section className="bg-gradient-to-br from-[#7B2C2C] to-[#8B3A3A] py-20 px-6 text-white">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to take the next step?
          </h2>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto">
            Book a confidential session with Paul. In-person and virtual options are available.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="/contact"
            className="bg-white text-[#7B2C2C] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg"
          >
            Contact
          </a>
          <a
            href="/book"
            className="bg-[#F4D35E] text-[#7B2C2C] px-8 py-4 rounded-lg font-semibold hover:bg-yellow-400 transition-colors text-lg"
          >
            Open Booking
          </a>
        </div>

        {/* Calendar Widget Placeholder */}
        <div className="bg-white/10 rounded-2xl p-8 border-2 border-white/20 max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold mb-2">Schedule Your Session</h3>
            <p className="text-gray-200">Choose a convenient time below</p>
          </div>
          
          {/* Calendar Placeholder */}
          <div className="bg-white/5 rounded-lg p-12 border-2 border-dashed border-white/30">
            <div className="text-center">
              <div className="text-5xl mb-4">📅</div>
              <p className="text-gray-200 text-lg">Booking Calendar Widget</p>
              <p className="text-gray-300 mt-2">
                Calendly • Google Calendar • Acuity
              </p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-200 text-sm">
            All sessions are confidential and tailored to your needs
          </p>
        </div>
      </div>
    </section>
  );
}

export default BookingCTA;