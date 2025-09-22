// pages/Home.tsx
import Hero from "../components/Hero";
import Services from "../components/Services";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import BookingCTA from "../components/BookingCTA";
import Contact from "../components/Contact";
//import BookingPage from "../components/BookingPage";

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <BookingCTA />
      <Contact/>
      
    </>
  );
}

export default Home;