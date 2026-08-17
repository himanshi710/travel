import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Destinations from "./pages/Destinations";
import DomesticTours from "./pages/DomesticTours";
import InternationalTours from "./pages/InternationalTours";
import Packages from "./pages/Packages";
import PackageDetails from "./pages/PackageDetails";
import TaxiServices from "./pages/TaxiServices";
import Gallery from "./pages/Gallery";
import Offers from "./pages/Offers";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Experiences from "./pages/Experiences";
import Journal from "./pages/Journal";
import Testimonials from "./pages/Testimonials";
import FAQ from "./pages/FAQ";

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/domestic-tours" element={<DomesticTours />} />
          <Route path="/international-tours" element={<InternationalTours />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/package/:id" element={<PackageDetails />} />
          <Route path="/taxi-services" element={<TaxiServices />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQ />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;