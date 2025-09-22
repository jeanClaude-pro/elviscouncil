interface Service {
  title: string;
  description: string;
  hasButton?: boolean;
}

function Services() {
  const services: Service[] = [
    {
      title: "Individual Counselling",
      description: "Confidential 1:1 sessions focusing on clarity, coping tools, and growth.",
      hasButton: true
    },
    {
      title: "Youth Empowerment",
      description: "Mentorship, life skills, and purpose-driven guidance for young people."
    },
    {
      title: "Couples & Family Therapy",
      description: "Improve communication, resolve conflict, and rebuild trust together.",
      hasButton: true
    },
    {
      title: "Motivational Talks",
      description: "Inspiring, practical keynotes for schools, churches, and organizations."
    },
    {
      title: "Workshops & Groups",
      description: "Focused group sessions on stress, grief, parenting, and more.",
      hasButton: true
    },
    {
      title: "Faith-informed Support",
      description: "Where desired, integrate spiritual perspectives with professional care.",
      hasButton: true
    }
  ];

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-[#7B2C2C] mb-4">Services</h2>
        <p className="text-lg text-gray-700">
          Clear, outcome-oriented support tailored to your needs.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service: Service, index: number) => (
          <div 
            key={index} 
            className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
          >
            <h3 className="text-xl font-semibold text-[#7B2C2C] mb-3">
              {service.title}
            </h3>
            <p className="text-gray-600 mb-4 flex-grow">
              {service.description}
            </p>
            {service.hasButton && (
              <a
                href="/book"
                className="inline-block bg-[#7B2C2C] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#6a2525] transition-colors duration-300 self-start"
              >
                Book a session →
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href="/book"
          className="inline-block bg-[#F4D35E] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#e6c44d] transition-colors duration-300"
        >
          Book Now
        </a>
      </div>
    </section>
  );
}

export default Services;