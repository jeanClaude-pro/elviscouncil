import { useState } from "react";

function BookingPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceType: '',
    preferredDate: '',
    preferredTime: '',
    sessionType: 'virtual',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Booking data:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#7B2C2C] mb-4">
            Book Your Session
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Begin your journey towards growth and healing. Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
              {/* Personal Information */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[#7B2C2C] mb-6 flex items-center">
                  <span className="bg-[#F4D35E] text-[#7B2C2C] p-2 rounded-lg mr-3">👤</span>
                  Personal Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F4D35E] focus:border-transparent transition-all duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F4D35E] focus:border-transparent transition-all duration-200"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F4D35E] focus:border-transparent transition-all duration-200"
                      placeholder="+254 700 000 000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service Type *
                    </label>
                    <select
                      name="serviceType"
                      required
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F4D35E] focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select a service</option>
                      <option value="individual">Individual Counselling</option>
                      <option value="couples">Couples Therapy</option>
                      <option value="family">Family Therapy</option>
                      <option value="youth">Youth Empowerment</option>
                      <option value="workshop">Workshop/Group</option>
                      <option value="motivational">Motivational Talk</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Session Details */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[#7B2C2C] mb-6 flex items-center">
                  <span className="bg-[#F4D35E] text-[#7B2C2C] p-2 rounded-lg mr-3">📅</span>
                  Session Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="preferredDate"
                      required
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F4D35E] focus:border-transparent transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Time *
                    </label>
                    <select
                      name="preferredTime"
                      required
                      value={formData.preferredTime}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F4D35E] focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Select time</option>
                      <option value="morning">Morning (8AM - 12PM)</option>
                      <option value="afternoon">Afternoon (1PM - 5PM)</option>
                      <option value="evening">Evening (6PM - 8PM)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Session Type *
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="sessionType"
                          value="virtual"
                          checked={formData.sessionType === 'virtual'}
                          onChange={handleChange}
                          className="text-[#F4D35E] focus:ring-[#F4D35E]"
                        />
                        <span className="ml-2">Virtual</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="sessionType"
                          value="in-person"
                          checked={formData.sessionType === 'in-person'}
                          onChange={handleChange}
                          className="text-[#F4D35E] focus:ring-[#F4D35E]"
                        />
                        <span className="ml-2">In-Person</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Message */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Message (Optional)
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F4D35E] focus:border-transparent transition-all duration-200"
                  placeholder="Tell us a bit about what you'd like to work on..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#7B2C2C] to-[#9B4C4C] text-white py-4 px-6 rounded-lg font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Book Your Session Now
              </button>

              {/* Privacy Note */}
              <p className="text-center text-gray-500 text-sm mt-4">
                Your information is 100% confidential and secure
              </p>
            </form>
          </div>

          {/* Right Side - Information */}
          <div className="space-y-6">
            {/* Contact Info Card */}
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-[#7B2C2C] mb-4">📞 Contact Info</h3>
              <div className="space-y-3">
                <p className="text-gray-600">
                  <strong>Email:</strong><br />
                  info@shapingdestinies.org
                </p>
                <p className="text-gray-600">
                  <strong>Phone:</strong><br />
                  +254 700 000 000
                </p>
                <p className="text-gray-600">
                  <strong>Response Time:</strong><br />
                  Within 24 hours
                </p>
              </div>
            </div>

            {/* What to Expect Card */}
            <div className="bg-[#7B2C2C] text-white rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4">✨ What to Expect</h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <span className="text-[#F4D35E] mr-2">✓</span>
                  Confirmation within 24 hours
                </li>
                <li className="flex items-center">
                  <span className="text-[#F4D35E] mr-2">✓</span>
                  Session details via email
                </li>
                <li className="flex items-center">
                  <span className="text-[#F4D35E] mr-2">✓</span>
                  Secure video link for virtual sessions
                </li>
                <li className="flex items-center">
                  <span className="text-[#F4D35E] mr-2">✓</span>
                  Location details for in-person
                </li>
              </ul>
            </div>

            {/* Emergency Card */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-red-800 mb-2">🚨 Emergency</h3>
              <p className="text-red-700 text-sm">
                If you're in crisis, please contact emergency services immediately or go to your nearest hospital.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingPage;