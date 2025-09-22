import { Routes, Route } from "react-router-dom"; // Remove BrowserRouter import
import Navbar from "./components/Navbar";
//import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
//import BookingCTA from "./components/BookingCTA";
import Contact from "./components/Contact";
import BookingPage from "./components/BookingPage";
import Home from "./pages/Home";


function App() {
  return (
    // Remove <Router> wrapper since it's already in main.tsx
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/book" element={<BookingPage />} />
      </Routes>
    </div>
  );
}

export default App;