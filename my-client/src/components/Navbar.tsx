import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/worklogo.png";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 left-0 w-full bg-[#C49A6C] shadow-md px-4 sm:px-6 py-4 flex flex-wrap justify-between items-center z-50">
      {/* Left Logo/Name */}
      <div className="flex items-center space-x-2 flex-shrink-0">
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-yellow text-white rounded-full flex items-center justify-center font-bold">
          <img
            src={logo}
            alt="Paul's Logo"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div className="hidden sm:block">
          <h1 className="font-bold text-sm sm:text-lg text-white whitespace-nowrap">
            Shaping Destinies Consultancy
          </h1>
          <p className="text-xs sm:text-sm text-gray-200 whitespace-nowrap">
            Counselling • Motivational Speaking • Youth Empowerment
          </p>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button 
        className="sm:hidden text-white text-2xl p-2"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMenuOpen ? "✕" : "☰"}
      </button>

      {/* Right Menu */}
      <div className={`${
        isMenuOpen ? 'flex' : 'hidden'
      } sm:flex flex-col sm:flex-row items-center w-full sm:w-auto mt-4 sm:mt-0 space-y-3 sm:space-y-0 sm:space-x-4 lg:space-x-6`}>
        
        <Link 
          to="/services" 
          className="text-white hover:text-[#F4D35E] transition-colors text-lg sm:text-base text-center w-full sm:w-auto"
          onClick={() => setIsMenuOpen(false)}
        >
          Services
        </Link>
        <Link 
          to="/about" 
          className="text-white hover:text-[#F4D35E] transition-colors text-lg sm:text-base text-center w-full sm:w-auto"
          onClick={() => setIsMenuOpen(false)}
        >
          About
        </Link>
        <Link 
          to="/testimonials" 
          className="text-white hover:text-[#F4D35E] transition-colors text-lg sm:text-base text-center w-full sm:w-auto"
          onClick={() => setIsMenuOpen(false)}
        >
          Testimonials
        </Link>
        <Link 
          to="/contact" 
          className="text-white hover:text-[#F4D35E] transition-colors text-lg sm:text-base text-center w-full sm:w-auto"
          onClick={() => setIsMenuOpen(false)}
        >
          Contact
        </Link>
        <Link
          to="/book"
          className="bg-[#7B2C2C] text-white px-4 py-2 rounded-full hover:bg-[#6a2525] transition-colors text-lg sm:text-base text-center w-full sm:w-auto whitespace-nowrap"
          onClick={() => setIsMenuOpen(false)}
        >
          Book a Session
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;